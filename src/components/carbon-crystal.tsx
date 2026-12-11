"use client";

import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

export type CarbonCrystalMode = "conception" | "ingenierie" | "evolution";

type Vec3 = { x: number; y: number; z: number };
type ProjectedPoint = { x: number; y: number; depth: number };
type CrystalFace = { id: string; indices: number[] };
type CarbonNetwork = {
  atoms: Vec3[];
  bonds: Array<[number, number]>;
};

const crystalVertices: Vec3[] = [
  { x: 0, y: 1.78, z: 0 },
  ...Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 6 - Math.PI / 6;
    return { x: Math.cos(angle) * 0.98, y: 0.72, z: Math.sin(angle) * 0.98 };
  }),
  ...Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 6;
    return { x: Math.cos(angle) * 0.9, y: -0.72, z: Math.sin(angle) * 0.9 };
  }),
  { x: 0, y: -1.78, z: 0 },
];

const crystalFaces: CrystalFace[] = [
  ...Array.from({ length: 6 }, (_, index) => ({
    id: "crown-" + index,
    indices: [0, 1 + index, 1 + ((index + 1) % 6)],
  })),
  ...Array.from({ length: 6 }, (_, index) => ({
    id: "belt-" + index,
    indices: [
      1 + index,
      1 + ((index + 1) % 6),
      7 + ((index + 1) % 6),
      7 + index,
    ],
  })),
  ...Array.from({ length: 6 }, (_, index) => ({
    id: "base-" + index,
    indices: [13, 7 + ((index + 1) % 6), 7 + index],
  })),
];

function createCarbonNetwork(): CarbonNetwork {
  const atoms: Vec3[] = [];
  const bonds: Array<[number, number]> = [];
  const layerHeights = [0.54, 0, -0.54];

  layerHeights.forEach((height, layerIndex) => {
    const offset = layerIndex % 2 === 0 ? 0 : Math.PI / 6;
    const inner: number[] = [];
    const outer: number[] = [];

    for (let index = 0; index < 6; index += 1) {
      const angle = (Math.PI * 2 * index) / 6 + offset;
      inner.push(atoms.length);
      atoms.push({
        x: Math.cos(angle) * 0.3,
        y: height,
        z: Math.sin(angle) * 0.3,
      });
    }

    for (let index = 0; index < 12; index += 1) {
      const angle = (Math.PI * 2 * index) / 12 + offset;
      outer.push(atoms.length);
      atoms.push({
        x: Math.cos(angle) * 0.61,
        y: height,
        z: Math.sin(angle) * 0.61,
      });
    }

    for (let index = 0; index < 6; index += 1) {
      bonds.push([inner[index], inner[(index + 1) % 6]]);
      bonds.push([inner[index], outer[(index * 2) % 12]]);
      bonds.push([inner[index], outer[(index * 2 + 1) % 12]]);
    }

    for (let index = 0; index < 12; index += 1) {
      bonds.push([outer[index], outer[(index + 1) % 12]]);
    }
  });

  return { atoms, bonds };
}

const carbonNetwork = createCarbonNetwork();
const facePalette = ["#536256", "#29362d", "#778579", "#1b251e", "#405044"];
const initialRotation = { x: -0.24, y: 0.62 };

function rotatePoint(point: Vec3, rotation: { x: number; y: number }): Vec3 {
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);
  const rotatedX = point.x * cosY + point.z * sinY;
  const rotatedZ = -point.x * sinY + point.z * cosY;

  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);

  return {
    x: rotatedX,
    y: point.y * cosX - rotatedZ * sinX,
    z: point.y * sinX + rotatedZ * cosX,
  };
}

function projectPoint(point: Vec3): ProjectedPoint {
  const perspective = 4.7 / (4.7 - point.z);
  const scale = 148 * perspective;

  return {
    x: 340 + point.x * scale,
    y: 278 - point.y * scale,
    depth: point.z,
  };
}

function faceLighting(points: Vec3[], projectedPoints: ProjectedPoint[]) {
  const [first, second, third] = points;

  const edgeA = {
    x: second.x - first.x,
    y: second.y - first.y,
    z: second.z - first.z,
  };
  const edgeB = {
    x: third.x - first.x,
    y: third.y - first.y,
    z: third.z - first.z,
  };
  const normal = {
    x: edgeA.y * edgeB.z - edgeA.z * edgeB.y,
    y: edgeA.z * edgeB.x - edgeA.x * edgeB.z,
    z: edgeA.x * edgeB.y - edgeA.y * edgeB.x,
  };
  const normalLength = Math.hypot(normal.x, normal.y, normal.z) || 1;
  const light = { x: -0.42, y: 0.76, z: 0.85 };
  const brightness =
    Math.abs(
      (normal.x * light.x + normal.y * light.y + normal.z * light.z) /
        normalLength,
    );

  return {
    fillOpacity: 0.3 + brightness * 0.3,
    strokeOpacity: 0.2 + brightness * 0.36,
    depth:
      projectedPoints.reduce((total, point) => total + point.depth, 0) /
      projectedPoints.length,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CarbonCrystal({ mode, onModeChange }: { mode: CarbonCrystalMode; onModeChange: (mode: CarbonCrystalMode) => void }) {
  const [rotation, setRotation] = useState(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef<{
    pointerId: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  const scene = useMemo(() => {
    const vertices = crystalVertices.map((point) =>
      projectPoint(rotatePoint(point, rotation)),
    );

    const faces = crystalFaces
      .map((face, index) => {
        const points = face.indices.map((vertexIndex) => vertices[vertexIndex]);
        const rotatedPoints = face.indices.map((vertexIndex) =>
          rotatePoint(crystalVertices[vertexIndex], rotation),
        );
        const lighting = faceLighting(rotatedPoints, points);

        return {
          ...face,
          points: points
            .map((point) => point.x.toFixed(1) + "," + point.y.toFixed(1))
            .join(" "),
          fill: facePalette[index % facePalette.length],
          fillOpacity: lighting.fillOpacity,
          strokeOpacity: lighting.strokeOpacity,
          depth: lighting.depth,
        };
      })
      .sort((a, b) => a.depth - b.depth);

    const transformedAtoms = carbonNetwork.atoms.map((point) =>
      projectPoint(rotatePoint(point, rotation)),
    );

    const bonds = carbonNetwork.bonds
      .map(([start, end], index) => {
        const first = transformedAtoms[start];
        const second = transformedAtoms[end];

        return {
          id: "bond-" + index,
          x1: first.x,
          y1: first.y,
          x2: second.x,
          y2: second.y,
          depth: (first.depth + second.depth) / 2,
          opacity: 0.24 + (Math.max(first.depth, second.depth) + 0.8) * 0.22,
        };
      })
      .sort((a, b) => a.depth - b.depth);

    const atoms = transformedAtoms
      .map((point, index) => ({
        id: "atom-" + index,
        x: point.x,
        y: point.y,
        depth: point.depth,
        radius: 2.15 + (point.depth + 0.7) * 0.8,
        opacity: 0.48 + (point.depth + 0.8) * 0.3,
      }))
      .sort((a, b) => a.depth - b.depth);

    return { faces, bonds, atoms };
  }, [rotation]);

  const rotateBy = (x: number, y: number) => {
    setRotation((current) => ({
      x: clamp(current.x + x, -1.42, 1.42),
      y: current.y + y,
    }));
  };

  const resetRotation = () => setRotation(initialRotation);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("button")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragState.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.lastX;
    const deltaY = event.clientY - drag.lastY;

    dragState.current = {
      ...drag,
      lastX: event.clientX,
      lastY: event.clientY,
    };

    rotateBy(deltaY * 0.008, deltaX * 0.008);
  };

  const endPointerInteraction = (event: PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId !== event.pointerId) return;

    dragState.current = null;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return;

    const step = 0.14;
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        rotateBy(0, -step);
        break;
      case "ArrowRight":
        event.preventDefault();
        rotateBy(0, step);
        break;
      case "ArrowUp":
        event.preventDefault();
        rotateBy(-step, 0);
        break;
      case "ArrowDown":
        event.preventDefault();
        rotateBy(step, 0);
        break;
      case "Home":
        event.preventDefault();
        resetRotation();
        break;
    }
  };

  return (
    <div
      className={
        isDragging
          ? "carbon-crystal is-dragging"
          : "carbon-crystal"
      }
      data-mode={mode}
      role="group"
      aria-label="Modèle 3D du réseau carboné. Faites-le glisser pour le faire tourner, ou utilisez les flèches du clavier."
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointerInteraction}
      onPointerCancel={endPointerInteraction}
      onKeyDown={handleKeyDown}
    >
      <div className="carbon-crystal__layers" role="group" aria-label="Choisir une strate du cristal">
        {([
          ["conception", "Conception", "01"],
          ["ingenierie", "Ingénierie", "02"],
          ["evolution", "Évolution", "03"],
        ] as const).map(([layer, label, number]) => (
          <button
            key={layer}
            type="button"
            className={mode === layer ? "carbon-crystal__layer is-active" : "carbon-crystal__layer"}
            aria-pressed={mode === layer}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => onModeChange(layer)}
          >
            <span>{number}</span>{label}
          </button>
        ))}
      </div>
      <svg
        className="carbon-crystal__svg"
        viewBox="0 0 680 560"
        role="img"
        aria-labelledby="carbon-crystal-title carbon-crystal-description"
      >
        <title id="carbon-crystal-title">Structure cristalline CARBONE en trois dimensions</title>
        <desc id="carbon-crystal-description">
          Un volume minéral facetté contenant trois couches d&apos;un réseau d&apos;atomes de carbone. Le modèle peut être orienté librement.
        </desc>
        <defs>
          <radialGradient id="carbon-crystal-shadow">
            <stop offset="0" stopColor="#020503" stopOpacity=".58" />
            <stop offset="1" stopColor="#020503" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="carbon-crystal-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9efb0" />
            <stop offset=".55" stopColor="#b8e56a" />
            <stop offset="1" stopColor="#789b4b" />
          </linearGradient>
        </defs>

        <ellipse
          cx="340"
          cy="493"
          rx="176"
          ry="23"
          fill="url(#carbon-crystal-shadow)"
        />

        <g className="carbon-crystal__mesh">
          {scene.faces.map((face) => (
            <polygon
              key={face.id}
              className="carbon-crystal__face"
              points={face.points}
              fill={face.fill}
              fillOpacity={face.fillOpacity}
              stroke="#c7d3c5"
              strokeOpacity={face.strokeOpacity}
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          ))}
        </g>

        <g className="carbon-crystal__network">
          {scene.bonds.map((bond) => (
            <line
              key={bond.id}
              className="carbon-crystal__bond"
              x1={bond.x1}
              y1={bond.y1}
              x2={bond.x2}
              y2={bond.y2}
              stroke="url(#carbon-crystal-edge)"
              strokeWidth="1.35"
              strokeOpacity={clamp(bond.opacity, 0.2, 0.68)}
              strokeLinecap="round"
            />
          ))}
          {scene.atoms.map((atom) => (
            <circle
              key={atom.id}
              className="carbon-crystal__atom"
              cx={atom.x}
              cy={atom.y}
              r={atom.radius}
              fill="#c8ee8b"
              fillOpacity={clamp(atom.opacity, 0.42, 0.9)}
              stroke="#eff8dd"
              strokeOpacity=".52"
              strokeWidth=".65"
            />
          ))}
        </g>

        <g className="carbon-crystal__guides" fill="none" stroke="#afbdad">
          <path d="M340 28v22M340 510v20M104 278h22M554 278h22" strokeOpacity=".4" strokeDasharray="2 6" />
          <path d="M108 110h74l28 24M498 80h72l22 22M478 453h76l26 25" strokeOpacity=".44" strokeWidth=".8" />
          <circle cx="210" cy="134" r="2.6" fill="#b8e56a" stroke="none" />
          <circle cx="592" cy="102" r="2.6" fill="#b8e56a" stroke="none" />
          <circle cx="580" cy="478" r="2.6" fill="#b8e56a" stroke="none" />
        </g>

        <g className="carbon-crystal__annotations" fill="#c5d0c2">
          <text x="106" y="98">C / RÉSEAU</text>
          <text x="500" y="68">STRUCTURE 3D</text>
          <text x="478" y="444">3 COUCHES</text>
          <text x="340" y="545" textAnchor="middle">CARBONE / OBJET 001</text>
        </g>
      </svg>

      <div className="carbon-crystal__tools" aria-label="Commandes de rotation">
        <button
          className="carbon-crystal__tool"
          type="button"
          aria-label="Tourner le modèle vers la gauche"
          onClick={() => rotateBy(0, -0.32)}
        >
          ↶
        </button>
        <button
          className="carbon-crystal__tool carbon-crystal__tool--reset"
          type="button"
          onClick={resetRotation}
        >
          Recentrer
        </button>
        <button
          className="carbon-crystal__tool"
          type="button"
          aria-label="Tourner le modèle vers la droite"
          onClick={() => rotateBy(0, 0.32)}
        >
          ↷
        </button>
      </div>
    </div>
  );
}
