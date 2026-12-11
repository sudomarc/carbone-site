"use client";

import { useRef, useEffect, useState, useCallback, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei/web";
import { LineGeometry, LineMaterial, Line2 } from "three-stdlib";
// Need LineMaterial type for runtime checks
import { LineMaterial as ThreeLineMaterial } from "three-stdlib";
import type { CrystalGeometryData } from "./geometry";
import type { CrystalMaterials } from "./materials";
import type { AnimationState, AnimationConfig } from "./animation";
import { DEFAULT_ANIMATION_CONFIG } from "./animation";
import type { InteractionState, InteractionCallbacks, LayerId } from "./interaction";
import { getCrystalGeometry, disposeCrystalGeometry } from "./geometry";
import { createCrystalMaterials, disposeCrystalMaterials, updateMaterialTime } from "./materials";
import { createInitialAnimationState, updateAnimationState, computeRotationQuaternion, computeLayerPositions, computeFacetHighlight } from "./animation";
import { createInteractionState, updatePointerVelocity } from "./interaction";

// Layer configuration
const LAYER_CONFIG = [
  { id: "conception", label: "Conception", number: "01", description: { title: "Comprendre avant de construire.", detail: "Nous clarifions les usages, les priorités et le périmètre avant de dessiner une solution adaptée au projet." } },
  { id: "ingenierie", label: "Ingénierie", number: "02", description: { title: "Construire avec méthode.", detail: "Nous développons des sites, des applications et des plateformes métier avec une architecture cohérente et maintenable." } },
  { id: "evolution", label: "Évolution", number: "03", description: { title: "Prévoir la suite dès le départ.", detail: "Nous pensons chaque solution pour qu'elle puisse s'adapter aux nouveaux besoins et aux usages qui changent." } },
] as const;

interface CrystalProps {
  onLayerChange: (layer: LayerId | null, index: number | null, detail: { title: string; detail: string }) => void;
  reducedMotion: boolean;
  selectedLayerIndex: number;
}

function CrystalScene({ onLayerChange, reducedMotion, selectedLayerIndex }: CrystalProps) {
  const { camera, gl, size } = useThree();
  
  // Refs for geometries and materials (created once)
  const geometryRef = useRef<CrystalGeometryData | null>(null);
  const materialsRef = useRef<CrystalMaterials | null>(null);
  const animationStateRef = useRef<AnimationState>(createInitialAnimationState());
  const interactionStateRef = useRef<InteractionState>(createInteractionState());
  const configRef = useRef<AnimationConfig>(DEFAULT_ANIMATION_CONFIG);
  const raycasterRef = useRef(new THREE.Raycaster());
  const canvasRectRef = useRef<DOMRect | null>(null);
  const facetMeshesRef = useRef<THREE.Mesh[]>([]);
  const layerMeshesRef = useRef<THREE.Mesh[]>([]);
  const crystalGroupRef = useRef<THREE.Group>(new THREE.Group());
  const layerGroupsRef = useRef<THREE.Group[]>([]);
  const carbonNetworkRef = useRef<THREE.Group>(new THREE.Group());
  const edgesMeshRef = useRef<Line2 | null>(null);
  const glowSpritesRef = useRef<THREE.Sprite[]>([]);
  
  // State for React UI
  const [hoveredFacet, setHoveredFacet] = useState<number | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<LayerId | null>("ingenierie");
  const [focusedLayer, setFocusedLayer] = useState<number>(1);

  // Initialize geometry and materials
  useEffect(() => {
    geometryRef.current = getCrystalGeometry();
    materialsRef.current = createCrystalMaterials();
    
    return () => {
      if (geometryRef.current) {
        disposeCrystalGeometry();
        geometryRef.current = null;
      }
      if (materialsRef.current) {
        disposeCrystalMaterials(materialsRef.current);
        materialsRef.current = null;
      }
    };
  }, []);

  // Keep the selected layer synchronized with the external controls.
  useEffect(() => {
    interactionStateRef.current.selectedLayerIndex = selectedLayerIndex;
    animationStateRef.current.selectedLayerIndex = selectedLayerIndex;
    animationStateRef.current.targetLayerSeparation = 0.35;
    animationStateRef.current.selectionProgress = 0;
  }, [selectedLayerIndex]);

  // Initialize scene objects only after geometry and materials exist.
  useEffect(() => {
    if (!geometryRef.current || !materialsRef.current) return;
    
    const geometry = geometryRef.current;
    const materials = materialsRef.current;
    const group = crystalGroupRef.current;
    
    // Clear existing
    group.clear();
    
    // 1. Crystal facets as individual meshes for raycasting
    geometry.facets.forEach((facetGeom, index) => {
      const mesh = new THREE.Mesh(facetGeom, materials.crystalFacet.clone());
      mesh.userData = { facetIndex: index, type: "facet" };
      group.add(mesh);
      facetMeshesRef.current.push(mesh);
      
      // Glow sprite for each facet
      const glow = new THREE.Sprite(materials.glow.clone());
      glow.scale.set(0.8, 0.8, 0.8);
      glow.position.set(0, 0, 0);
      glow.visible = false;
      mesh.add(glow);
      glowSpritesRef.current.push(glow);
    });
    
    // 2. Crystal edges
    const edgeGeometry = new LineGeometry();
    edgeGeometry.setPositions(geometry.edges.getAttribute("position").array as Float32Array);
    edgeGeometry.setColors(geometry.edges.getAttribute("color").array as Float32Array);
    
    const edgeMaterial = new LineMaterial({
      color: 0xb8e56a,
      linewidth: 1.4,
      dashed: false,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      resolution: new THREE.Vector2(size.width, size.height),
    });
    
    const edges = new Line2(edgeGeometry, edgeMaterial);
    edges.computeLineDistances();
    group.add(edges);
    edgesMeshRef.current = edges;
    
    // 3. Inner layers as separate groups for selection
    geometry.innerLayers.forEach((layerGeom, layerIndex) => {
      const layerGroup = new THREE.Group();
      const mesh = new THREE.Mesh(layerGeom, materials.innerLayer[layerIndex]);
      mesh.userData = { layerIndex, type: "layer" };
      layerGroup.add(mesh);
      layerGroup.userData = { layerIndex, type: "layerGroup" };
      group.add(layerGroup);
      layerGroupsRef.current.push(layerGroup);
      layerMeshesRef.current.push(mesh);
    });
    
    // 4. Carbon network
    const carbonGroup = carbonNetworkRef.current;
    
    // Carbon nodes (points)
    const nodeMaterial = materials.carbonNode;
    const nodes = new THREE.Points(geometry.carbonNetwork.nodes, nodeMaterial);
    nodes.userData = { type: "carbonNodes" };
    carbonGroup.add(nodes);
    
    // Carbon edges (lines)
    const edgeGeom = new LineGeometry();
    const positions = geometry.carbonNetwork.edges.getAttribute("position").array as Float32Array;
    const indices = geometry.carbonNetwork.edges.getIndex()?.array;
    if (indices) {
      const linePositions: number[] = [];
      for (let i = 0; i < indices.length; i += 2) {
        const a = indices[i];
        const b = indices[i + 1];
        linePositions.push(
          positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2],
          positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]
        );
      }
      edgeGeom.setPositions(new Float32Array(linePositions));
    }
    
    const carbonEdgeMaterial = new LineMaterial({
      color: 0xb8e56a,
      linewidth: 1,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      resolution: new THREE.Vector2(size.width, size.height),
    });
    
    const carbonEdges = new Line2(edgeGeom, carbonEdgeMaterial);
    carbonEdges.computeLineDistances();
    carbonEdges.userData = { type: "carbonEdges" };
    carbonGroup.add(carbonEdges);
    
    group.add(carbonGroup);
    
    // React Three Fiber owns the group; only its crystal meshes are managed here.
    
    // Set initial rotation
    const quat = computeRotationQuaternion(animationStateRef.current);
    group.quaternion.copy(quat);
    
    return () => {
      // Cleanup only resources created by this scene effect. Shared geometries
      // and base materials are owned by the first effect below.
      facetMeshesRef.current.forEach((m, i) => {
        (m.material as THREE.Material).dispose();
        if (glowSpritesRef.current[i]) {
          glowSpritesRef.current[i].material.dispose();
        }
      });
      facetMeshesRef.current = [];
      glowSpritesRef.current = [];
      
      layerMeshesRef.current = [];
      layerGroupsRef.current.forEach((g) => g.clear());
      layerGroupsRef.current = [];

      const carbonEdges = carbonGroup.children.find(
        (child) => child.userData.type === "carbonEdges",
      ) as Line2 | undefined;
      if (carbonEdges) {
        carbonEdges.geometry.dispose();
        const material = carbonEdges.material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else material.dispose();
      }
      carbonGroup.clear();
      
      if (edgesMeshRef.current) {
        edgesMeshRef.current.geometry.dispose();
        (edgesMeshRef.current.material as THREE.Material).dispose();
        edgesMeshRef.current = null;
      }
      
      group.clear();
    };
  }, []);

  // Animation loop
  useFrame((state, delta) => {
    if (!geometryRef.current || !materialsRef.current) return;
    
    const elapsed = state.clock.getElapsedTime();
    const animationState = animationStateRef.current;
    const interactionState = interactionStateRef.current;
    const config = configRef.current;
    const group = crystalGroupRef.current;
    
    // Update canvas rect for raycasting
    if (gl.domElement) {
      canvasRectRef.current = gl.domElement.getBoundingClientRect();
    }
    
    // Update pointer velocity (inertia)
    updatePointerVelocity(interactionState, config.rotationDamping);
    
    // Update animation state
    updateAnimationState(
      animationState,
      config,
      delta,
      elapsed,
      reducedMotion,
      interactionState.pointerVelocity
    );
    
    // Apply rotation to crystal group
    const targetQuat = computeRotationQuaternion(animationState);
    group.quaternion.slerp(targetQuat, 0.1);
    
    // Update layer positions (separation animation)
    const layerPositions = computeLayerPositions(
      geometryRef.current.layerBounds,
      animationState.layerSeparation,
      animationState.selectedLayerIndex,
      animationState.selectionProgress
    );
    
    layerGroupsRef.current.forEach((layerGroup, index) => {
      const targetPos = layerPositions[index];
      layerGroup.position.lerp(targetPos, 0.15);
    });
    
    // Update carbon network position (follows layers with slight offset)
    carbonNetworkRef.current.position.y = layerPositions[1]?.y ?? 0;
    
    // Update facet highlights
    facetMeshesRef.current.forEach((mesh, index) => {
      const highlight = computeFacetHighlight(
        index,
        facetMeshesRef.current.length,
        animationState,
        interactionState.hoveredFacetIndex === index ? new THREE.Vector2(0, 0) : null,
        camera,
        mesh
      );
      
      const glow = glowSpritesRef.current[index];
      if (glow) {
        if (highlight > 0.1) {
          glow.visible = true;
          glow.material.opacity = highlight * 0.6;
          glow.scale.setScalar(0.8 + highlight * 0.4);
        } else {
          glow.visible = false;
        }
      }
      
      // Update material based on hover/selection
      const material = mesh.material as THREE.MeshPhysicalMaterial;
      const isSelectedLayer = animationState.selectedLayerIndex !== null && 
        getLayerFromFacet(index) === animationState.selectedLayerIndex;
      
      if (isSelectedLayer && animationState.selectionProgress > 0) {
        material.emissiveIntensity = 0.3 * animationState.selectionProgress;
        material.opacity = 0.85 + 0.15 * animationState.selectionProgress;
      } else if (interactionState.hoveredFacetIndex === index) {
        material.emissiveIntensity = 0.2;
        material.opacity = 0.95;
      } else {
        material.emissiveIntensity = 0;
        material.opacity = 1;
      }
    });
    
    // Update layer meshes visibility/opacity based on selection
    layerMeshesRef.current.forEach((mesh, index) => {
      const material = mesh.material as THREE.MeshPhysicalMaterial;
      const isSelected = animationState.selectedLayerIndex === index;
      
      if (isSelected) {
        material.opacity = 0.5 + 0.3 * animationState.selectionProgress;
        material.emissiveIntensity = 0.15 * animationState.selectionProgress;
      } else {
        material.opacity = 0.25 + 0.1 * (1 - animationState.selectionProgress);
        material.emissiveIntensity = 0;
      }
    });
    
    // Animate carbon network
    const carbonNodes = carbonNetworkRef.current.children.find(c => c.userData.type === "carbonNodes") as THREE.Points;
    const carbonEdges = carbonNetworkRef.current.children.find(c => c.userData.type === "carbonEdges") as Line2;
    
    if (carbonNodes && carbonNodes.material instanceof THREE.ShaderMaterial) {
      carbonNodes.material.uniforms.uTime.value = elapsed;
      carbonNodes.material.uniforms.uPulsePhase.value = elapsed * 0.5;
      carbonNodes.rotation.y += delta * 0.02;
    }
    
    if (carbonEdges && carbonEdges.material instanceof THREE.ShaderMaterial) {
      carbonEdges.material.uniforms.uTime.value = elapsed;
    } else if (carbonEdges && carbonEdges.material instanceof ThreeLineMaterial) {
      // LineMaterial doesn't have time uniform, but we can animate opacity
      (carbonEdges.material as ThreeLineMaterial).opacity = 0.35 + 0.1 * Math.sin(elapsed * 1.5);
    }
    
    // Update edge material resolution
    if (edgesMeshRef.current && edgesMeshRef.current.material instanceof ThreeLineMaterial) {
      edgesMeshRef.current.material.resolution.set(size.width, size.height);
    }
    if (carbonEdges && carbonEdges.material instanceof ThreeLineMaterial) {
      carbonEdges.material.resolution.set(size.width, size.height);
    }
    
    // Update material time uniforms
    updateMaterialTime(materialsRef.current, elapsed, reducedMotion);
    
    // Sync interaction state to React state
    if (interactionState.hoveredFacetIndex !== hoveredFacet) {
      setHoveredFacet(interactionState.hoveredFacetIndex);
    }
    if (interactionState.selectedLayerIndex !== (selectedLayer ? LAYER_CONFIG.findIndex(l => l.id === selectedLayer) : null)) {
      const newLayer = interactionState.selectedLayerIndex !== null ? LAYER_CONFIG[interactionState.selectedLayerIndex].id : null;
      if (newLayer !== selectedLayer) {
        setSelectedLayer(newLayer);
      }
    }
    if (interactionState.focusIndex !== focusedLayer) {
      setFocusedLayer(interactionState.focusIndex);
    }
  });

  // Interaction handlers
  const callbacks: InteractionCallbacks = useMemo(() => ({
    onLayerSelect: (layerId, layerIndex) => {
      if (layerId && layerIndex !== null) {
        const detail = LAYER_CONFIG[layerIndex].description;
        onLayerChange(layerId, layerIndex, detail);
      } else {
        onLayerChange(null, null, { title: "", detail: "" });
      }
    },
    onFacetHover: (facetIndex) => {
      interactionStateRef.current.hoveredFacetIndex = facetIndex;
    },
    onDragStart: () => {
      interactionStateRef.current.isDragging = true;
    },
    onDragEnd: () => {
      interactionStateRef.current.isDragging = false;
    },
  }), [onLayerChange]);

  const handlePointerDown = useCallback((event: React.PointerEvent) => {
    if (!geometryRef.current) return;
    import("./interaction").then(({ handlePointerDown: hpd }) => {
      hpd(event, interactionStateRef.current, callbacks, raycasterRef.current, camera, facetMeshesRef.current, layerMeshesRef.current, crystalGroupRef.current);
    });
  }, [camera, callbacks]);

  const handlePointerMove = useCallback((event: React.PointerEvent) => {
    if (!geometryRef.current) return;
    import("./interaction").then(({ handlePointerMove: hpm }) => {
      hpm(event, interactionStateRef.current, callbacks, raycasterRef.current, camera, facetMeshesRef.current, layerMeshesRef.current, crystalGroupRef.current, canvasRectRef.current);
    });
  }, [camera, callbacks]);

  const handlePointerUp = useCallback((event: React.PointerEvent) => {
    if (!geometryRef.current) return;
    import("./interaction").then(({ handlePointerUp: hpu }) => {
      hpu(event, interactionStateRef.current, callbacks, raycasterRef.current, camera, facetMeshesRef.current, layerMeshesRef.current, canvasRectRef.current);
    });
  }, [camera, callbacks]);

  const handlePointerLeave = useCallback(() => {
    import("./interaction").then(({ handlePointerLeave: hpl }) => {
      hpl(interactionStateRef.current, callbacks);
    });
  }, [callbacks]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    import("./interaction").then(({ handleKeyDown: hkd }) => {
      hkd(event as unknown as KeyboardEvent, interactionStateRef.current, callbacks, animationStateRef.current, configRef.current);
    });
  }, [callbacks]);

  return (
    <group>
      <group ref={crystalGroupRef} />
      <Html
        wrapperClass="crystal-canvas-wrapper"
        prepend
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        style={{ 
          position: "absolute", 
          inset: 0, 
          cursor: "grab",
          touchAction: "none",
          outline: "none",
        }}
        fullscreen
      >
        <div className="crystal-a11y-label" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
          Modèle 3D interactif du cristal CARBONE. Faites glisser pour faire pivoter. Utilisez les flèches du clavier pour naviguer entre les trois strates : Conception, Ingénierie, Évolution.
        </div>
      </Html>
    </group>
  );
}

function getLayerFromFacet(facetIndex: number): number {
  if (facetIndex < 8) return 0;
  if (facetIndex < 18) return 1;
  return 2;
}

interface CrystalCanvasProps {
  onLayerChange: (layer: LayerId | null, index: number | null, detail: { title: string; detail: string }) => void;
  reducedMotion: boolean;
  selectedLayerIndex: number;
}

export function CrystalCanvas({ onLayerChange, reducedMotion, selectedLayerIndex }: CrystalCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 35 }}
      gl={{ 
        antialias: true, 
        alpha: true, 
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%", display: "block" }}
      shadows={false}
    >
      <color attach="background" args={["#111714"]} />
      <fog attach="fog" args={["#111714", 3, 15]} />
      
      {/* Lighting */}
      <ambientLight intensity={0.6} color="#2a3a2f" />
      <directionalLight position={[-2, 4, 3]} intensity={1.2} color="#e8f5d8" />
      <directionalLight position={[2, -2, -2]} intensity={0.5} color="#b8e56a" />
      <pointLight position={[0, 3, 2]} intensity={0.8} color="#b8e56a" decay={2} distance={10} />
      <pointLight position={[0, -2, -2]} intensity={0.4} color="#3a4a3f" decay={2} distance={8} />
      
      <CrystalScene
        onLayerChange={onLayerChange}
        reducedMotion={reducedMotion}
        selectedLayerIndex={selectedLayerIndex}
      />
    </Canvas>
  );
}

export default CrystalCanvas;