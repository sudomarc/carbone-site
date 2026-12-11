"use client";

import * as THREE from "three";
import { LineMaterial } from "three-stdlib";

/**
 * Material definitions for the CARBONE crystalline structure.
 * All materials use the mineral palette: graphite, basalt, rock, quartz, mineral green.
 */

export interface CrystalMaterials {
  crystalFacet: THREE.MeshPhysicalMaterial;
  crystalFacetHover: THREE.MeshPhysicalMaterial;
  crystalFacetSelected: THREE.MeshPhysicalMaterial;
  crystalEdges: THREE.LineBasicMaterial;
  innerLayer: THREE.MeshPhysicalMaterial[];
  carbonNode: THREE.PointsMaterial;
  carbonEdge: LineMaterial;
  glow: THREE.SpriteMaterial;
}

const MINERAL_GREEN = new THREE.Color("#b8e56a");
const MINERAL_GREEN_DIM = new THREE.Color("#8ec55a");
const GRAPHITE = new THREE.Color("#111714");
const BASALT = new THREE.Color("#18211b");
const ROCK = new THREE.Color("#303b33");
const QUARTZ = new THREE.Color("#f0f2eb");
const MINERAL_MUTED = new THREE.Color("#aab5aa");

/**
 * Creates a base physical material for crystal facets.
 */
function createFacetMaterial(
  color: THREE.Color,
  options: {
    transparent?: boolean;
    opacity?: number;
    emissive?: THREE.Color;
    emissiveIntensity?: number;
    roughness?: number;
    metalness?: number;
    clearcoat?: number;
    clearcoatRoughness?: number;
  } = {}
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    roughness: options.roughness ?? 0.75,
    metalness: options.metalness ?? 0.1,
    clearcoat: options.clearcoat ?? 0.3,
    clearcoatRoughness: options.clearcoatRoughness ?? 0.4,
    transmission: 0,
    thickness: 0,
    ior: 1.45,
    specularIntensity: 0.5,
    specularColor: new THREE.Color(0x222222),
    emissive: options.emissive ?? new THREE.Color(0x000000),
    emissiveIntensity: options.emissiveIntensity ?? 0,
    side: THREE.DoubleSide,
    flatShading: true,
    depthWrite: !options.transparent,
    polygonOffset: options.transparent,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
}

/**
 * Creates line material for crystal edges (basic fallback).
 */
function createEdgeMaterial(
  color: THREE.ColorRepresentation,
  opacity: number = 0.6,
  linewidth: number = 1.5
): THREE.LineBasicMaterial {
  return new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    linewidth: 1,
  });
}

/**
 * Creates shader material for carbon network edges with glow effect.
 */
function createCarbonEdgeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: MINERAL_GREEN },
      uOpacity: { value: 0.5 },
      uPulseSpeed: { value: 1.0 },
    },
    vertexShader: `
      attribute vec4 color;
      varying vec4 vColor;
      void main() {
        vColor = color;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uPulseSpeed;
      varying vec4 vColor;
      
      void main() {
        float pulse = 0.6 + 0.4 * sin(uTime * uPulseSpeed * 2.0 + vColor.a * 10.0);
        gl_FragColor = vec4(uColor * vColor.rgb, uOpacity * vColor.a * pulse);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/**
 * Creates shader material for carbon nodes with breathing animation.
 */
function createCarbonNodeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: MINERAL_GREEN },
      uBaseSize: { value: 1.0 },
      uPulsePhase: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      uniform float uTime;
      uniform float uBaseSize;
      uniform float uPulsePhase;
      varying vec3 vColor;
      varying float vPulse;
      
      void main() {
        vColor = color;
        float pulse = 0.7 + 0.3 * sin(uTime * 1.5 + uPulsePhase + position.y * 5.0);
        vPulse = pulse;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uBaseSize * pulse * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec3 vColor;
      varying float vPulse;
      
      void main() {
        float dist = length(gl_PointCoord - vec2(0.5));
        float alpha = smoothstep(0.5, 0.1, dist) * vPulse;
        vec3 finalColor = mix(uColor, vColor, 0.6);
        gl_FragColor = vec4(finalColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  });
}

/**
 * Creates material for inner layers with subtle transparency and color.
 */
function createInnerLayerMaterial(layerIndex: number): THREE.MeshPhysicalMaterial {
  const layerColors = [
    new THREE.Color("#2a3a2f"), // conception - deep mineral
    new THREE.Color("#1e2d23"), // ingenierie - basalt
    new THREE.Color("#3a4a3f"), // evolution - rock
  ];
  
  const accentColors = [
    new THREE.Color("#b8e56a"),
    new THREE.Color("#a8d55a"),
    new THREE.Color("#c8f57a"),
  ];

  const baseColor = layerColors[layerIndex];
  const accentColor = accentColors[layerIndex];

  return new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.35,
    roughness: 0.6,
    metalness: 0.05,
    clearcoat: 0.2,
    clearcoatRoughness: 0.5,
    transmission: 0.1,
    thickness: 0.1,
    ior: 1.35,
    specularIntensity: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
}

/**
 * Creates glow sprite material for facet highlights.
 */
function createGlowMaterial(): THREE.SpriteMaterial {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(184, 229, 106, 0.8)");
  gradient.addColorStop(0.3, "rgba(184, 229, 106, 0.3)");
  gradient.addColorStop(1, "rgba(184, 229, 106, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  return new THREE.SpriteMaterial({
    map: texture,
    color: MINERAL_GREEN,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/**
 * Factory function to create all crystal materials.
 */
export function createCrystalMaterials(): CrystalMaterials {
  const baseFacetColor = new THREE.Color("#1f2a21");
  
  return {
    crystalFacet: createFacetMaterial(baseFacetColor, {
      roughness: 0.78,
      metalness: 0.08,
      clearcoat: 0.25,
      clearcoatRoughness: 0.45,
    }),
    
    crystalFacetHover: createFacetMaterial(baseFacetColor, {
      roughness: 0.65,
      metalness: 0.12,
      clearcoat: 0.5,
      clearcoatRoughness: 0.3,
      emissive: MINERAL_GREEN,
      emissiveIntensity: 0.15,
    }),
    
    crystalFacetSelected: createFacetMaterial(baseFacetColor, {
      roughness: 0.55,
      metalness: 0.15,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      emissive: MINERAL_GREEN,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.9,
    }),

    crystalEdges: createEdgeMaterial(MINERAL_GREEN, 0.55, 1.5),

    innerLayer: [
      createInnerLayerMaterial(0),
      createInnerLayerMaterial(1),
      createInnerLayerMaterial(2),
    ],

    carbonNode: createCarbonNodeMaterial() as unknown as THREE.PointsMaterial,

    carbonEdge: createCarbonEdgeMaterial() as unknown as LineMaterial,

    glow: createGlowMaterial(),
  };
}

/**
 * Disposes all materials to prevent memory leaks.
 */
export function disposeCrystalMaterials(materials: CrystalMaterials): void {
  Object.values(materials).forEach((material) => {
    if (material instanceof THREE.Material) {
      material.dispose();
    } else if (Array.isArray(material)) {
      material.forEach((m) => m.dispose());
    }
  });
  
  // Dispose textures
  if (materials.glow.map) {
    materials.glow.map.dispose();
  }
}

/**
 * Updates time-based uniform values for animated materials.
 */
export function updateMaterialTime(
  materials: CrystalMaterials,
  time: number,
  reducedMotion: boolean
): void {
  if (reducedMotion) return;
  
  if (materials.carbonEdge instanceof THREE.ShaderMaterial) {
    materials.carbonEdge.uniforms.uTime.value = time;
  }
  
  if (materials.carbonNode instanceof THREE.ShaderMaterial) {
    materials.carbonNode.uniforms.uTime.value = time;
  }
}