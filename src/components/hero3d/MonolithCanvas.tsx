"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

export interface MonolithRotation {
  x: number;
  y: number;
}

interface MonolithModelProps {
  reducedMotion: boolean;
  keyboardRotation: MonolithRotation;
}

interface CameraControlsProps {
  reducedMotion: boolean;
  resetVersion: number;
  onManipulation: () => void;
}

interface FacetDefinition {
  points: Array<[number, number]>;
  color: string;
  opacity: number;
}

const FACETS: FacetDefinition[] = [
  { points: [[0.15, 1.02], [-0.82, 0.58], [-0.51, 0.28]], color: "#303b35", opacity: 0.6 },
  { points: [[0.15, 1.02], [-0.51, 0.28], [0.18, 0.65]], color: "#202b25", opacity: 0.72 },
  { points: [[-0.82, 0.58], [-0.94, -0.46], [-0.51, -0.12]], color: "#26322c", opacity: 0.48 },
  { points: [[-0.94, -0.46], [-0.02, -1.01], [-0.51, -0.12]], color: "#111a16", opacity: 0.72 },
  { points: [[-0.02, -1.01], [0.25, -0.47], [-0.51, -0.12]], color: "#303a34", opacity: 0.48 },
  { points: [[-0.02, -1.01], [0.82, -0.55], [0.25, -0.47]], color: "#1c2621", opacity: 0.75 },
  { points: [[0.82, -0.55], [0.80, -0.15], [0.25, -0.47]], color: "#354039", opacity: 0.4 },
];

function createPolygon(points: Array<[number, number]>) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], index) => {
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return shape;
}

function createMonolithGeometry() {
  // The open, uneven hexagonal silhouette borrows the logo's geometry,
  // but its proportions and cut planes form an independent sculpture.
  const silhouette = new THREE.Shape();
  silhouette.moveTo(0.62, 0.68);
  silhouette.lineTo(0.15, 1.02);
  silhouette.lineTo(-0.82, 0.58);
  silhouette.lineTo(-0.94, -0.46);
  silhouette.lineTo(-0.02, -1.01);
  silhouette.lineTo(0.82, -0.55);
  silhouette.lineTo(0.8, -0.15);
  silhouette.lineTo(0.25, -0.47);
  silhouette.lineTo(-0.51, -0.12);
  silhouette.lineTo(-0.51, 0.28);
  silhouette.lineTo(0.18, 0.65);
  silhouette.closePath();

  const depth = 0.42;
  const bevel = 0.065;
  const body = new THREE.ExtrudeGeometry(silhouette, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: 0.07,
    curveSegments: 1,
  });
  body.translate(0, 0, -depth / 2);
  body.computeVertexNormals();

  const edge = new THREE.EdgesGeometry(body, 24);
  const facets = FACETS.map((facet) => new THREE.ShapeGeometry(createPolygon(facet.points)));
  const facetDepth = depth / 2 + 0.07 + 0.008;

  const signatureCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, 0.82, facetDepth),
    new THREE.Vector3(0.39, 0.76, facetDepth + 0.002),
    new THREE.Vector3(0.56, 0.7, facetDepth),
  ]);
  const signature = new THREE.TubeGeometry(signatureCurve, 18, 0.027, 7, false);

  const coreCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.3, 0.15, 0.36),
    new THREE.Vector3(-0.08, 0.04, 0.38),
    new THREE.Vector3(-0.19, -0.13, 0.36),
    new THREE.Vector3(-0.3, 0.15, 0.36),
  ]);
  const coreNetwork = new THREE.TubeGeometry(coreCurve, 24, 0.006, 5, false);

  return { body, edge, facets, signature, coreNetwork };
}

function MonolithModel({ reducedMotion, keyboardRotation }: MonolithModelProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const signatureMaterial = useRef<THREE.MeshStandardMaterial>(null);

  const geometries = useMemo(() => createMonolithGeometry(), []);

  useFrame((state, delta) => {
    if (!group.current) return;

    const elapsed = state.clock.getElapsedTime();
    const idle = reducedMotion ? 0 : 1;
    const pointerX = state.pointer.x * 0.035 * idle;
    const pointerY = state.pointer.y * 0.025 * idle;

    const targetRotationX = -0.12 + keyboardRotation.x + pointerY + Math.sin(elapsed * 0.31) * 0.018 * idle;
    const targetRotationY = -0.28 + keyboardRotation.y + pointerX + Math.sin(elapsed * 0.24) * 0.065 * idle;
    const targetRotationZ = -0.035 + Math.sin(elapsed * 0.27) * 0.012 * idle;

    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetRotationX, 3.5, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetRotationY, 3.5, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, targetRotationZ, 3.5, delta);
    group.current.position.y = reducedMotion ? 0 : Math.sin(elapsed * 0.72) * 0.055;

    if (core.current && !reducedMotion) {
      core.current.rotation.y += delta * 0.16;
      core.current.rotation.x = 0.12 + Math.sin(elapsed * 0.55) * 0.035;
      core.current.position.y = 0.035 + Math.sin(elapsed * 0.82) * 0.018;
    }

    const smoothValue = (current: number, target: number) =>
      reducedMotion ? target : THREE.MathUtils.damp(current, target, 5, delta);

    if (signatureMaterial.current) {
      const idleGlow = reducedMotion ? 0 : Math.sin(elapsed * 1.05) * 0.08;
      signatureMaterial.current.emissiveIntensity = smoothValue(
        signatureMaterial.current.emissiveIntensity,
        0.3 + idleGlow
      );
    }

  });

  return (
    <group ref={group} scale={1.02}>
      <mesh geometry={geometries.body} castShadow receiveShadow>
        <meshPhysicalMaterial
          attach="material-0"
          color="#101613"
          emissive="#637967"
          emissiveIntensity={0}
          metalness={0.62}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.12}
          flatShading
        />
        <meshPhysicalMaterial
          attach="material-1"
          color="#35413a"
          emissive="#637967"
          emissiveIntensity={0}
          metalness={0.72}
          roughness={0.28}
          clearcoat={0.82}
          clearcoatRoughness={0.18}
          flatShading
        />
      </mesh>

      <group position-z={0.302}>
        {geometries.facets.map((geometry, index) => (
          <mesh key={index} geometry={geometry}>
            <meshStandardMaterial
              color={FACETS[index].color}
              metalness={0.56}
              roughness={0.26}
              transparent
              opacity={FACETS[index].opacity}
              polygonOffset
              polygonOffsetFactor={-1}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      <lineSegments geometry={geometries.edge}>
        <lineBasicMaterial color="#a5b2a9" transparent opacity={0.19} depthWrite={false} />
      </lineSegments>

      <mesh geometry={geometries.signature}>
        <meshStandardMaterial
          ref={signatureMaterial}
          color="#b8e56a"
          emissive="#91d83a"
          emissiveIntensity={0.3}
          metalness={0.28}
          roughness={0.24}
          toneMapped={false}
        />
      </mesh>

      <group position={[-0.16, 0.055, 0.17]}>
        <mesh
          ref={core}
          scale={[0.72, 1.12, 0.7]}
          rotation={[0.14, 0.3, -0.18]}
        >
          <icosahedronGeometry args={[0.235, 0]} />
          <meshPhysicalMaterial
            color="#344039"
            emissive="#9fcc74"
            emissiveIntensity={0.06}
            metalness={0.48}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            flatShading
          />
        </mesh>

        <mesh position={[-0.14, 0.1, 0.2]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial color="#b8e56a" emissive="#8ecf45" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0.09, -0.015, 0.2]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshStandardMaterial color="#aab5aa" metalness={0.65} roughness={0.28} />
        </mesh>
        <group>
          <mesh position={[-0.025, -0.18, 0.2]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#819184" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh geometry={geometries.coreNetwork}>
            <meshStandardMaterial
              color="#829a83"
              emissive="#425c42"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function CameraControls({
  reducedMotion,
  resetVersion,
  onManipulation,
}: CameraControlsProps) {
  const controls = useRef<OrbitControlsImpl | null>(null);
  const startAngles = useRef<{ azimuth: number; polar: number } | null>(null);

  useEffect(() => {
    if (resetVersion > 0) controls.current?.reset();
  }, [resetVersion]);

  const handleStart = useCallback(() => {
    const current = controls.current;
    if (!current) return;

    startAngles.current = {
      azimuth: current.getAzimuthalAngle(),
      polar: current.getPolarAngle(),
    };
  }, []);

  const handleEnd = useCallback(() => {
    const start = startAngles.current;
    const current = controls.current;
    startAngles.current = null;
    if (!start || !current) return;

    const azimuthChange = current.getAzimuthalAngle() - start.azimuth;
    const azimuthDelta = Math.atan2(Math.sin(azimuthChange), Math.cos(azimuthChange));
    const polarDelta = current.getPolarAngle() - start.polar;

    if (Math.hypot(azimuthDelta, polarDelta) > 0.035) {
      onManipulation();
    }
  }, [onManipulation]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableZoom={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      rotateSpeed={0.52}
      minPolarAngle={1.12}
      maxPolarAngle={2.02}
      onStart={handleStart}
      onEnd={handleEnd}
    />
  );
}

interface MonolithCanvasProps extends MonolithModelProps {
  resetVersion: number;
  onManipulation: () => void;
}

export function MonolithCanvas({
  reducedMotion,
  keyboardRotation,
  resetVersion,
  onManipulation,
}: MonolithCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.65], fov: 36 }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={
        <svg className="mineral-monolith-fallback" viewBox="0 0 520 520" aria-hidden="true">
          <path
            d="M382 104 261 43 95 129 81 303 246 413 417 326 418 251 277 326 164 264 165 161 276 109 382 168Z"
            fill="#111714"
            stroke="#586a5d"
            strokeWidth="8"
            strokeLinejoin="bevel"
          />
          <path d="m295 123 83 43 0 32-83-43Z" fill="#b8e56a" />
          <path d="m249 185 30-29 31 35-28 47Z" fill="#303b33" stroke="#7b8c7e" strokeWidth="4" />
        </svg>
      }
    >
      <ambientLight intensity={1.05} color="#d9e2d9" />
      <directionalLight position={[-3.5, 4.5, 4]} intensity={2.6} color="#f2fff2" />
      <directionalLight position={[3, -2.5, -3]} intensity={1.4} color="#849887" />
      <pointLight position={[1.7, 1.2, 1.8]} intensity={4.2} color="#b8e56a" distance={4.2} />
      <pointLight position={[-2.4, -1.3, 1.5]} intensity={2.1} color="#8fa99a" distance={4.5} />

      <MonolithModel reducedMotion={reducedMotion} keyboardRotation={keyboardRotation} />
      <CameraControls
        reducedMotion={reducedMotion}
        resetVersion={resetVersion}
        onManipulation={onManipulation}
      />
    </Canvas>
  );
}
