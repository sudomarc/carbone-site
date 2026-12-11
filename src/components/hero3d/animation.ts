"use client";

import * as THREE from "three";

/**
 * Animation system for the CARBONE crystal.
 * Handles organic rotation, breathing, pulsing, layer separation, and selection transitions.
 */

export interface AnimationState {
  // Base rotation (auto-rotation)
  baseRotation: THREE.Euler;
  // User-applied rotation offset
  userRotation: THREE.Euler;
  // Target rotation for transitions
  targetRotation: THREE.Euler | null;
  // Breathing animation
  breathPhase: number;
  breathAmplitude: number;
  // Layer separation
  layerSeparation: number;
  targetLayerSeparation: number;
  // Facet pulse
  facetPulsePhase: number;
  // Light propagation
  lightPropagationPhase: number;
  // Selection transition
  selectionProgress: number;
  selectedLayerIndex: number | null;
  // Idle sway
  idleSway: THREE.Vector3;
  // Parallax from pointer
  parallaxOffset: THREE.Vector3;
}

export interface AnimationConfig {
  // Auto-rotation speeds (radians per second)
  autoRotateX: number;
  autoRotateY: number;
  autoRotateZ: number;
  // Breathing
  breathSpeed: number;
  breathAmplitude: number;
  // Layer separation
  maxLayerSeparation: number;
  separationSpeed: number;
  // Facet pulse
  facetPulseSpeed: number;
  // Light propagation
  lightPropagationSpeed: number;
  // Selection transition
  selectionTransitionDuration: number;
  // Idle sway
  idleSwaySpeed: number;
  idleSwayAmplitude: number;
  // Damping
  rotationDamping: number;
  separationDamping: number;
  parallaxDamping: number;
}

export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  autoRotateX: 0.02,
  autoRotateY: 0.035,
  autoRotateZ: 0.01,
  breathSpeed: 0.6,
  breathAmplitude: 0.025,
  maxLayerSeparation: 0.35,
  separationSpeed: 2.0,
  facetPulseSpeed: 1.2,
  lightPropagationSpeed: 0.8,
  selectionTransitionDuration: 800, // ms
  idleSwaySpeed: 0.15,
  idleSwayAmplitude: 0.015,
  rotationDamping: 0.92,
  separationDamping: 0.85,
  parallaxDamping: 0.88,
};

export function createInitialAnimationState(): AnimationState {
  return {
    baseRotation: new THREE.Euler(-0.15, 0.4, 0.05),
    userRotation: new THREE.Euler(0, 0, 0),
    targetRotation: null,
    breathPhase: 0,
    breathAmplitude: 1,
    layerSeparation: 0,
    targetLayerSeparation: 0,
    facetPulsePhase: 0,
    lightPropagationPhase: 0,
    selectionProgress: 0,
    selectedLayerIndex: null,
    idleSway: new THREE.Vector3(0, 0, 0),
    parallaxOffset: new THREE.Vector3(0, 0, 0),
  };
}

/**
 * Updates animation state based on delta time.
 */
export function updateAnimationState(
  state: AnimationState,
  config: AnimationConfig,
  deltaTime: number,
  elapsedTime: number,
  reducedMotion: boolean,
  pointerVelocity: THREE.Vector2
): void {
  if (reducedMotion) {
    // Minimal updates for reduced motion
    state.breathPhase += config.breathSpeed * deltaTime * 0.1;
    state.facetPulsePhase += config.facetPulseSpeed * deltaTime * 0.1;
    return;
  }

  const dt = Math.min(deltaTime, 1 / 30); // Clamp for stability

  // 1. Auto-rotation (organic, continuous)
  state.baseRotation.x += config.autoRotateX * dt;
  state.baseRotation.y += config.autoRotateY * dt;
  state.baseRotation.z += config.autoRotateZ * dt;

  // 2. User rotation damping (inertia)
  state.userRotation.x *= config.rotationDamping;
  state.userRotation.y *= config.rotationDamping;
  state.userRotation.z *= config.rotationDamping;

  // Add pointer velocity as impulse
  state.userRotation.x += pointerVelocity.y * 0.001;
  state.userRotation.y += pointerVelocity.x * 0.001;

  // 3. Target rotation interpolation (for selection transitions)
  if (state.targetRotation) {
    const lerpFactor = 1 - Math.exp(-dt * config.separationSpeed * 3);
    state.baseRotation.x = THREE.MathUtils.lerp(state.baseRotation.x, state.targetRotation.x, lerpFactor);
    state.baseRotation.y = THREE.MathUtils.lerp(state.baseRotation.y, state.targetRotation.y, lerpFactor);
    state.baseRotation.z = THREE.MathUtils.lerp(state.baseRotation.z, state.targetRotation.z, lerpFactor);

    // Check if close to target
    const diffX = Math.abs(state.targetRotation.x - state.baseRotation.x);
    const diffY = Math.abs(state.targetRotation.y - state.baseRotation.y);
    const diffZ = Math.abs(state.targetRotation.z - state.baseRotation.z);
    if (diffX < 0.005 && diffY < 0.005 && diffZ < 0.005) {
      state.baseRotation.copy(state.targetRotation);
      state.targetRotation = null;
    }
  }

  // 4. Breathing animation (subtle scale oscillation)
  state.breathPhase += config.breathSpeed * dt;
  state.breathAmplitude = 0.85 + 0.15 * Math.sin(elapsedTime * 0.3);

  // 5. Layer separation
  const separationDiff = state.targetLayerSeparation - state.layerSeparation;
  state.layerSeparation += separationDiff * (1 - config.separationDamping);

  // 6. Facet pulse
  state.facetPulsePhase += config.facetPulseSpeed * dt;

  // 7. Light propagation
  state.lightPropagationPhase += config.lightPropagationSpeed * dt;

  // 8. Selection transition progress
  if (state.selectedLayerIndex !== null) {
    state.selectionProgress = Math.min(1, state.selectionProgress + dt * (1000 / config.selectionTransitionDuration));
  } else {
    state.selectionProgress = Math.max(0, state.selectionProgress - dt * (1000 / config.selectionTransitionDuration));
  }

  // 8. Idle sway (multi-directional micro-movement)
  state.idleSway.x = Math.sin(elapsedTime * config.idleSwaySpeed * 1.0) * config.idleSwayAmplitude;
  state.idleSway.y = Math.cos(elapsedTime * config.idleSwaySpeed * 0.7) * config.idleSwayAmplitude * 0.5;
  state.idleSway.z = Math.sin(elapsedTime * config.idleSwaySpeed * 1.3) * config.idleSwayAmplitude * 0.7;

  // 9. Parallax from pointer (damped)
  state.parallaxOffset.x *= config.parallaxDamping;
  state.parallaxOffset.y *= config.parallaxDamping;
  state.parallaxOffset.z *= config.parallaxDamping;
}

/**
 * Computes the combined rotation quaternion from base + user + idle sway.
 */
export function computeRotationQuaternion(state: AnimationState): THREE.Quaternion {
  const quat = new THREE.Quaternion();
  
  // Base rotation (auto + target)
  const baseQuat = new THREE.Quaternion().setFromEuler(state.baseRotation);
  
  // User rotation (drag inertia)
  const userQuat = new THREE.Quaternion().setFromEuler(state.userRotation);
  
  // Idle sway as small rotation
  const swayQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(state.idleSway.x, state.idleSway.y, state.idleSway.z)
  );
  
  quat.multiply(baseQuat).multiply(userQuat).multiply(swayQuat);
  return quat;
}

/**
 * Computes layer positions with separation offset.
 */
export function computeLayerPositions(
  layerBounds: Array<{ minY: number; maxY: number; name: string; id: string }>,
  baseSeparation: number,
  selectedIndex: number | null,
  selectionProgress: number
): THREE.Vector3[] {
  return layerBounds.map((layer, index) => {
    const centerY = (layer.minY + layer.maxY) / 2;
    const offset = new THREE.Vector3(0, 0, 0);
    
    if (selectedIndex !== null) {
      const isSelected = index === selectedIndex;
      const direction = index < selectedIndex ? -1 : index > selectedIndex ? 1 : 0;
      const progress = isSelected ? selectionProgress : selectionProgress * 0.6;
      
      // Selected layer moves forward (toward camera), others move back
      offset.z = isSelected ? 0.15 * progress : -0.08 * Math.abs(direction) * progress;
      offset.y = direction * baseSeparation * 0.5 * progress;
    } else if (baseSeparation > 0.01) {
      // Ambient breathing separation
      const direction = index === 1 ? 0 : index < 1 ? -1 : 1;
      offset.y = direction * baseSeparation * 0.3;
    }
    
    return new THREE.Vector3(0, centerY + offset.y, offset.z);
  });
}

/**
 * Computes facet highlight intensity based on pointer proximity and selection.
 */
export function computeFacetHighlight(
  facetIndex: number,
  facetCount: number,
  state: AnimationState,
  pointerPosition: THREE.Vector2 | null,
  camera: THREE.Camera,
  mesh: THREE.Mesh
): number {
  let highlight = 0;
  
  // Selection-based highlight
  if (state.selectedLayerIndex !== null && state.selectionProgress > 0) {
    // Facets belonging to selected layer get highlight
    const layerFacetRanges = [
      { start: 0, end: 8 },     // conception - upper facets
      { start: 8, end: 18 },    // ingenierie - middle facets
      { start: 18, end: 24 },   // evolution - lower facets
    ];
    
    const range = layerFacetRanges[state.selectedLayerIndex];
    if (facetIndex >= range.start && facetIndex < range.end) {
      highlight = Math.max(highlight, 0.6 * state.selectionProgress);
    }
  }
  
  // Pointer proximity highlight (raycast-based would be more accurate)
  if (pointerPosition) {
    // This is approximate - real implementation uses raycasting
    // For now, subtle ambient pulse
    highlight = Math.max(highlight, 0.15 * Math.sin(state.facetPulsePhase + facetIndex * 0.5));
  }
  
  return Math.min(1, highlight);
}

/**
 * Creates a spring animation helper for smooth transitions.
 */
export function createSpringAnimation(
  from: number,
  to: number,
  duration: number,
  easing: (t: number) => number = (t) => 1 - Math.pow(1 - t, 3)
): { value: number; update: (dt: number) => boolean; complete: boolean } {
  let elapsed = 0;
  let complete = false;
  
  return {
    value: from,
    update(dt: number) {
      if (complete) return true;
      elapsed += dt;
      const t = Math.min(1, elapsed / duration);
      this.value = from + (to - from) * easing(t);
      if (t >= 1) {
        this.value = to;
        complete = true;
      }
      return complete;
    },
    get complete() { return complete; }
  };
}

/**
 * Easing functions for natural motion.
 */
export const Easing = {
  easeOutCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  easeOutQuart: (t: number) => 1 - Math.pow(1 - t, 4),
  easeOutExpo: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  easeInOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  elasticOut: (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
};