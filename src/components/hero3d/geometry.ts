"use client";

import * as THREE from "three";

/**
 * Crystal geometry generation for CARBONE crystalline structure.
 * Creates an asymmetric but balanced faceted crystal with internal layers
 * and carbon network.
 */

export interface CrystalGeometryData {
  crystal: THREE.BufferGeometry;
  facets: THREE.BufferGeometry[];
  edges: THREE.BufferGeometry;
  innerLayers: THREE.BufferGeometry[];
  carbonNetwork: { nodes: THREE.BufferGeometry; edges: THREE.BufferGeometry };
  layerBounds: Array<{ minY: number; maxY: number; name: string; id: string }>;
}

const LAYER_COLORS = {
  conception: new THREE.Color("#2a3a2f"),      // Deep mineral - upper layer
  ingenierie: new THREE.Color("#1e2d23"),      // Basalt - middle layer
  evolution: new THREE.Color("#3a4a3f"),       // Rock - lower layer
};

const LAYER_ACCENT_COLORS = {
  conception: new THREE.Color("#b8e56a"),      // Mineral green
  ingenierie: new THREE.Color("#a8d55a"),      // Slightly different green
  evolution: new THREE.Color("#c8f57a"),       // Brighter green
};

const CRYSTAL_BASE_COLOR = new THREE.Color("#18211b");  // Basalte
const CRYSTAL_FACET_COLORS = [
  new THREE.Color("#1a251c"),
  new THREE.Color("#223026"),
  new THREE.Color("#172019"),
  new THREE.Color("#2d3d30"),
  new THREE.Color("#141d16"),
  new THREE.Color("#303b33"),
];

const EDGE_COLOR = new THREE.Color("#b8e56a");
const CARBON_NODE_COLOR = new THREE.Color("#b8e56a");
const CARBON_EDGE_COLOR = new THREE.Color("#8ec55a");

/**
 * Generates an asymmetric faceted crystal geometry.
 * Based on a distorted hexagonal bipyramid with irregular facets.
 */
function generateCrystalVertices(): THREE.Vector3[] {
  const vertices: THREE.Vector3[] = [];

  // Top apex - slightly offset for asymmetry
  vertices.push(new THREE.Vector3(0.08, 2.1, -0.05));

  // Upper ring (6 vertices) - irregular radius and height
  const upperRing = [
    { r: 1.15, y: 0.85, angleOffset: -Math.PI / 6 },
    { r: 1.08, y: 0.78, angleOffset: -Math.PI / 6 + 0.15 },
    { r: 1.22, y: 0.82, angleOffset: -Math.PI / 6 - 0.08 },
    { r: 1.1, y: 0.9, angleOffset: -Math.PI / 6 + 0.05 },
    { r: 1.18, y: 0.75, angleOffset: -Math.PI / 6 - 0.12 },
    { r: 1.05, y: 0.88, angleOffset: -Math.PI / 6 + 0.1 },
  ];

  upperRing.forEach(({ r, y, angleOffset }, i) => {
    const angle = (Math.PI * 2 * i) / 6 + angleOffset;
    vertices.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  });

  // Middle ring (8 vertices) - wider, more irregular
  const middleRing = [
    { r: 1.35, y: 0.15, angleOffset: 0 },
    { r: 1.28, y: 0.22, angleOffset: 0.12 },
    { r: 1.42, y: 0.08, angleOffset: -0.08 },
    { r: 1.3, y: 0.18, angleOffset: 0.05 },
    { r: 1.38, y: 0.1, angleOffset: -0.1 },
    { r: 1.25, y: 0.25, angleOffset: 0.15 },
    { r: 1.4, y: 0.05, angleOffset: -0.05 },
    { r: 1.32, y: 0.2, angleOffset: 0.08 },
  ];

  middleRing.forEach(({ r, y, angleOffset }, i) => {
    const angle = (Math.PI * 2 * i) / 8 + angleOffset;
    vertices.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  });

  // Lower ring (6 vertices)
  const lowerRing = [
    { r: 1.05, y: -0.7, angleOffset: Math.PI / 6 },
    { r: 1.12, y: -0.78, angleOffset: Math.PI / 6 - 0.1 },
    { r: 0.98, y: -0.65, angleOffset: Math.PI / 6 + 0.12 },
    { r: 1.1, y: -0.72, angleOffset: Math.PI / 6 - 0.05 },
    { r: 1.02, y: -0.8, angleOffset: Math.PI / 6 + 0.08 },
    { r: 1.08, y: -0.68, angleOffset: Math.PI / 6 - 0.08 },
  ];

  lowerRing.forEach(({ r, y, angleOffset }, i) => {
    const angle = (Math.PI * 2 * i) / 6 + angleOffset;
    vertices.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  });

  // Bottom apex
  vertices.push(new THREE.Vector3(-0.06, -2.0, 0.04));

  return vertices;
}

/**
 * Defines crystal facets as triangle indices.
 * Creates 24 facets for a complex faceted appearance.
 */
function generateCrystalFacets(): number[][] {
  const facets: number[][] = [];
  // Vertex indices: 0=top, 1-6=upper, 7-14=middle, 15-20=lower, 21=bottom

  // Upper pyramid facets (6 triangles from top to upper ring)
  for (let i = 0; i < 6; i++) {
    const next = (i + 1) % 6;
    facets.push([0, 1 + i, 1 + next]);
  }

  // Upper-middle transition facets (12 quads split into triangles)
  for (let i = 0; i < 6; i++) {
    const next = (i + 1) % 6;
    const midStart = 7;
    // Each upper vertex connects to 2 middle vertices (approximate)
    const m1 = midStart + Math.floor(i * 8 / 6);
    const m2 = midStart + Math.floor((i + 1) * 8 / 6) % 8;
    facets.push([1 + i, 1 + next, m2]);
    facets.push([1 + i, m2, m1]);
  }

  // Middle belt facets (complex faceting)
  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    const lowerStart = 15;
    const l1 = lowerStart + Math.floor(i * 6 / 8);
    const l2 = lowerStart + Math.floor((i + 1) * 6 / 8) % 6;
    facets.push([7 + i, 7 + next, l2]);
    facets.push([7 + i, l2, l1]);
  }

  // Lower pyramid facets (6 triangles from lower ring to bottom)
  for (let i = 0; i < 6; i++) {
    const next = (i + 1) % 6;
    facets.push([21, 15 + next, 15 + i]);
  }

  // Additional cross-facets for complexity
  facets.push([0, 1, 7]);
  facets.push([0, 7, 8]);
  facets.push([0, 8, 2]);
  facets.push([0, 3, 9]);
  facets.push([0, 9, 10]);
  facets.push([0, 10, 4]);
  facets.push([0, 5, 11]);
  facets.push([0, 11, 12]);
  facets.push([0, 12, 6]);

  return facets;
}

/**
 * Generates internal layer geometries representing the three studio dimensions.
 */
function generateInnerLayers(vertices: THREE.Vector3[]): THREE.BufferGeometry[] {
  const layers: THREE.BufferGeometry[] = [];
  const layerDefs = [
    { name: "conception", yMin: 0.3, yMax: 1.4, id: "conception" },
    { name: "ingenierie", yMin: -0.6, yMax: 0.4, id: "ingenierie" },
    { name: "evolution", yMin: -1.5, yMax: -0.5, id: "evolution" },
  ];

  layerDefs.forEach((layerDef, layerIndex) => {
    const geometry = new THREE.BufferGeometry();
    const layerVertices: number[] = [];
    const layerIndices: number[] = [];
    const layerColors: number[] = [];
    const baseColor = LAYER_COLORS[layerDef.id as keyof typeof LAYER_COLORS];
    const accentColor = LAYER_ACCENT_COLORS[layerDef.id as keyof typeof LAYER_ACCENT_COLORS];

    // Create a faceted internal volume for each layer
    const rings = 4;
    const segments = 12;

    for (let r = 0; r <= rings; r++) {
      const t = r / rings;
      const y = THREE.MathUtils.lerp(layerDef.yMin, layerDef.yMax, t);
      const radius = THREE.MathUtils.lerp(0.15, 0.55, 1 - Math.abs(t - 0.5) * 2);
      
      // Add variation per layer
      const variation = layerIndex * 0.17 + r * 0.03;

      for (let s = 0; s < segments; s++) {
        const angle = (Math.PI * 2 * s) / segments + variation;
        const vx = Math.cos(angle) * radius * (0.9 + Math.sin(angle * 3 + layerIndex) * 0.1);
        const vz = Math.sin(angle) * radius * (0.9 + Math.cos(angle * 2 + layerIndex) * 0.1);
        
        layerVertices.push(vx, y, vz);
        
        // Color gradient within layer
        const colorT = s / segments;
        const color = baseColor.clone().lerp(accentColor, 0.15 + Math.sin(colorT * Math.PI * 2) * 0.1);
        layerColors.push(color.r, color.g, color.b);
      }
    }

    // Generate indices for triangles
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segments; s++) {
        const nextS = (s + 1) % segments;
        const current = r * segments + s;
        const next = r * segments + nextS;
        const currentAbove = (r + 1) * segments + s;
        const nextAbove = (r + 1) * segments + nextS;

        // Two triangles per quad
        layerIndices.push(current, next, currentAbove);
        layerIndices.push(next, nextAbove, currentAbove);
      }
    }

    // Cap top and bottom
    const topCenter = layerVertices.length / 3;
    layerVertices.push(0, layerDef.yMax, 0);
    layerColors.push(baseColor.r, baseColor.g, baseColor.b);
    
    const bottomCenter = layerVertices.length / 3;
    layerVertices.push(0, layerDef.yMin, 0);
    layerColors.push(baseColor.r * 0.7, baseColor.g * 0.7, baseColor.b * 0.7);

    for (let s = 0; s < segments; s++) {
      const nextS = (s + 1) % segments;
      // Top cap
      layerIndices.push(topCenter, (rings) * segments + nextS, (rings) * segments + s);
      // Bottom cap
      layerIndices.push(bottomCenter, s, nextS);
    }

    geometry.setAttribute("position", new THREE.Float32BufferAttribute(layerVertices, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(layerColors, 3));
    geometry.setIndex(layerIndices);
    geometry.computeVertexNormals();

    layers.push(geometry);
  });

  return layers;
}

/**
 * Generates carbon network (nodes and edges) inside the crystal.
 * Three distinct layers with hexagonal/lattice structure.
 */
function generateCarbonNetwork(): { nodes: THREE.BufferGeometry; edges: THREE.BufferGeometry } {
  const nodePositions: number[] = [];
  const nodeColors: number[] = [];
  const nodeSizes: number[] = [];
  const edgeIndices: number[] = [];
  const edgeColors: number[] = [];

  const layerHeights = [0.6, 0, -0.6];
  const layerNames = ["conception", "ingenierie", "evolution"] as const;

  let nodeIndex = 0;
  const layerNodeIndices: number[][] = [];

  layerHeights.forEach((height, layerIdx) => {
    const layerNodes: number[] = [];
    const isMiddle = layerIdx === 1;
    const ringCount = isMiddle ? 3 : 2;
    const nodesPerRing = isMiddle ? 10 : 8;

    for (let ring = 0; ring < ringCount; ring++) {
      const ringRadius = 0.18 + ring * 0.22;
      const nodesInRing = nodesPerRing + ring * 2;
      const offset = (layerIdx + ring) % 2 === 0 ? 0 : Math.PI / nodesInRing;

      for (let i = 0; i < nodesInRing; i++) {
        const angle = (Math.PI * 2 * i) / nodesInRing + offset;
        const variation = Math.sin(angle * 5 + layerIdx) * 0.03;
        const x = Math.cos(angle) * (ringRadius + variation);
        const z = Math.sin(angle) * (ringRadius + variation);
        const y = height + (Math.random() - 0.5) * 0.08;

        nodePositions.push(x, y, z);
        
        // Color varies by layer
        const baseHue = layerIdx === 0 ? 0.35 : layerIdx === 1 ? 0.38 : 0.42;
        const saturation = 0.6 + Math.random() * 0.3;
        const lightness = 0.55 + Math.random() * 0.25;
        const color = new THREE.Color().setHSL(baseHue, saturation, lightness);
        nodeColors.push(color.r, color.g, color.b);
        
        nodeSizes.push(0.025 + Math.random() * 0.015);
        
        layerNodes.push(nodeIndex++);
      }
    }
    layerNodeIndices.push(layerNodes);
  });

  // Create edges within each layer
  layerNodeIndices.forEach((layerNodes, layerIdx) => {
    // Connect nearby nodes in the same layer
    for (let i = 0; i < layerNodes.length; i++) {
      for (let j = i + 1; j < layerNodes.length; j++) {
        const idx1 = layerNodes[i];
        const idx2 = layerNodes[j];
        
        // Only connect if reasonably close (approximate)
        const x1 = nodePositions[idx1 * 3];
        const y1 = nodePositions[idx1 * 3 + 1];
        const z1 = nodePositions[idx1 * 3 + 2];
        const x2 = nodePositions[idx2 * 3];
        const y2 = nodePositions[idx2 * 3 + 1];
        const z2 = nodePositions[idx2 * 3 + 2];
        
        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
        
        if (dist < 0.35) {
          edgeIndices.push(idx1, idx2);
          
          // Edge color varies by layer
          const intensity = 0.4 + Math.random() * 0.4;
          const color = CARBON_EDGE_COLOR.clone().multiplyScalar(intensity);
          edgeColors.push(color.r, color.g, color.b, intensity);
          edgeColors.push(color.r, color.g, color.b, intensity);
        }
      }
    }
  });

  // Connect adjacent layers (vertical bonds)
  for (let layerIdx = 0; layerIdx < layerNodeIndices.length - 1; layerIdx++) {
    const lowerNodes = layerNodeIndices[layerIdx];
    const upperNodes = layerNodeIndices[layerIdx + 1];
    
    lowerNodes.forEach((lowerIdx) => {
      // Connect to 2-3 nearest upper nodes
      const lx = nodePositions[lowerIdx * 3];
      const lz = nodePositions[lowerIdx * 3 + 2];
      
      const distances = upperNodes.map((upperIdx) => ({
        idx: upperIdx,
        dist: Math.sqrt(
          (lx - nodePositions[upperIdx * 3]) ** 2 +
          (lz - nodePositions[upperIdx * 3 + 2]) ** 2
        ),
      }));
      
      distances.sort((a, b) => a.dist - b.dist);
      
      for (let k = 0; k < Math.min(3, distances.length); k++) {
        if (distances[k].dist < 0.4) {
          edgeIndices.push(lowerIdx, distances[k].idx);
          const color = CARBON_EDGE_COLOR.clone().multiplyScalar(0.6);
          edgeColors.push(color.r, color.g, color.b, 0.6);
          edgeColors.push(color.r, color.g, color.b, 0.6);
        }
      }
    });
  }

  const nodesGeometry = new THREE.BufferGeometry();
  nodesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
  nodesGeometry.setAttribute("color", new THREE.Float32BufferAttribute(nodeColors, 3));
  nodesGeometry.setAttribute("size", new THREE.Float32BufferAttribute(nodeSizes, 1));

  const edgesGeometry = new THREE.BufferGeometry();
  edgesGeometry.setIndex(edgeIndices);
  edgesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
  edgesGeometry.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 4));

  return { nodes: nodesGeometry, edges: edgesGeometry };
}

/**
 * Generates edge geometry for the crystal outline.
 */
function generateCrystalEdges(facets: number[][], vertices: THREE.Vector3[]): THREE.BufferGeometry {
  const edgeSet = new Set<string>();
  const edgePositions: number[] = [];
  const edgeColors: number[] = [];

  facets.forEach((facet) => {
    for (let i = 0; i < facet.length; i++) {
      const a = facet[i];
      const b = facet[(i + 1) % facet.length];
      const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        const va = vertices[a];
        const vb = vertices[b];
        edgePositions.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
        const color = EDGE_COLOR;
        edgeColors.push(color.r, color.g, color.b, 0.6);
        edgeColors.push(color.r, color.g, color.b, 0.6);
      }
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(edgePositions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 4));
  
  return geometry;
}

/**
 * Main export: generates all crystal geometry data.
 */
export function createCrystalGeometry(): CrystalGeometryData {
  const vertices = generateCrystalVertices();
  const facets = generateCrystalFacets();
  const innerLayers = generateInnerLayers(vertices);
  const carbonNetwork = generateCarbonNetwork();
  const edges = generateCrystalEdges(facets, vertices);

  // Create main crystal geometry from facets
  const crystalGeometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const facetIndices: number[] = [];

  facets.forEach((facet, facetIndex) => {
    const faceColor = CRYSTAL_FACET_COLORS[facetIndex % CRYSTAL_FACET_COLORS.length];
    const vertexStart = positions.length / 3;
    
    // Triangulate polygon (fan from first vertex)
    for (let i = 1; i < facet.length - 1; i++) {
      const indices = [facet[0], facet[i], facet[i + 1]];
      indices.forEach((vi) => {
        const v = vertices[vi];
        positions.push(v.x, v.y, v.z);
        colors.push(faceColor.r, faceColor.g, faceColor.b);
      });
      
      // Calculate normal for this triangle
      const v0 = vertices[indices[0]];
      const v1 = vertices[indices[1]];
      const v2 = vertices[indices[2]];
      const normal = new THREE.Vector3()
        .crossVectors(
          new THREE.Vector3().subVectors(v1, v0),
          new THREE.Vector3().subVectors(v2, v0)
        )
        .normalize();
      
      for (let j = 0; j < 3; j++) {
        normals.push(normal.x, normal.y, normal.z);
      }
      
      facetIndices.push(vertexStart + (i - 1) * 3, vertexStart + (i - 1) * 3 + 1, vertexStart + (i - 1) * 3 + 2);
    }
  });

  crystalGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  crystalGeometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  crystalGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  crystalGeometry.setIndex(facetIndices);
  crystalGeometry.computeBoundingSphere();
  crystalGeometry.computeBoundingBox();

  // Create individual facet geometries for raycasting
  const facetGeometries = facets.map((facet, index) => {
    const geom = new THREE.BufferGeometry();
    const pos: number[] = [];
    const norm: number[] = [];
    const col: number[] = [];
    const faceColor = CRYSTAL_FACET_COLORS[index % CRYSTAL_FACET_COLORS.length];
    const vertexStart = 0;
    
    for (let i = 1; i < facet.length - 1; i++) {
      const indices = [facet[0], facet[i], facet[i + 1]];
      indices.forEach((vi) => {
        const v = vertices[vi];
        pos.push(v.x, v.y, v.z);
        col.push(faceColor.r, faceColor.g, faceColor.b);
      });
      
      const v0 = vertices[indices[0]];
      const v1 = vertices[indices[1]];
      const v2 = vertices[indices[2]];
      const normal = new THREE.Vector3()
        .crossVectors(
          new THREE.Vector3().subVectors(v1, v0),
          new THREE.Vector3().subVectors(v2, v0)
        )
        .normalize();
      
      for (let j = 0; j < 3; j++) {
        norm.push(normal.x, normal.y, normal.z);
      }
    }
    
    geom.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geom.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geom.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    geom.computeBoundingSphere();
    return geom;
  });

  // Layer bounds for raycasting-based selection
  const layerBounds = [
    { minY: 0.3, maxY: 1.4, name: "Conception", id: "conception" },
    { minY: -0.6, maxY: 0.4, name: "Ingénierie", id: "ingenierie" },
    { minY: -1.5, maxY: -0.5, name: "Évolution", id: "evolution" },
  ];

  return {
    crystal: crystalGeometry,
    facets: facetGeometries,
    edges,
    innerLayers,
    carbonNetwork,
    layerBounds,
  };
}

// Singleton instance
let geometryCache: CrystalGeometryData | null = null;

export function getCrystalGeometry(): CrystalGeometryData {
  if (!geometryCache) {
    geometryCache = createCrystalGeometry();
  }
  return geometryCache;
}

export function disposeCrystalGeometry(): void {
  if (geometryCache) {
    geometryCache.crystal.dispose();
    geometryCache.facets.forEach((g) => g.dispose());
    geometryCache.edges.dispose();
    geometryCache.innerLayers.forEach((g) => g.dispose());
    geometryCache.carbonNetwork.nodes.dispose();
    geometryCache.carbonNetwork.edges.dispose();
    geometryCache = null;
  }
}