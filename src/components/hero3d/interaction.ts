"use client";

import * as THREE from "three";
import type { AnimationState } from "./animation";
import type { CrystalGeometryData } from "./geometry";

export type LayerId = "conception" | "ingenierie" | "evolution";

export interface InteractionState {
  isDragging: boolean;
  dragStart: THREE.Vector2 | null;
  lastPointer: THREE.Vector2 | null;
  pointerVelocity: THREE.Vector2;
  hoveredFacetIndex: number | null;
  hoveredLayerIndex: number | null;
  selectedLayerIndex: number | null;
  focusMode: boolean; // Keyboard navigation mode
  focusIndex: number; // Which layer is focused via keyboard
}

export interface InteractionCallbacks {
  onLayerSelect: (layerId: LayerId | null, layerIndex: number | null) => void;
  onFacetHover: (facetIndex: number | null) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

const LAYER_IDS: LayerId[] = ["conception", "ingenierie", "evolution"];

/**
 * Creates initial interaction state.
 */
export function createInteractionState(): InteractionState {
  return {
    isDragging: false,
    dragStart: null,
    lastPointer: null,
    pointerVelocity: new THREE.Vector2(0, 0),
    hoveredFacetIndex: null,
    hoveredLayerIndex: null,
    selectedLayerIndex: null,
    focusMode: false,
    focusIndex: 1, // Default to middle layer (ingenierie)
  };
}

/**
 * Handles pointer down event.
 */
export function handlePointerDown(
  event: React.PointerEvent,
  state: InteractionState,
  callbacks: InteractionCallbacks,
  raycaster: THREE.Raycaster,
  camera: THREE.Camera,
  facetMeshes: THREE.Mesh[],
  layerMeshes: THREE.Mesh[],
  crystalGroup: THREE.Group
): void {
  // Ignore if clicking on UI buttons
  const target = event.target as HTMLElement;
  if (target.closest("button, a, [role='button']")) return;
  if (event.button !== 0 && event.pointerType === "mouse") return;

  state.isDragging = true;
  state.dragStart = new THREE.Vector2(event.clientX, event.clientY);
  state.lastPointer = new THREE.Vector2(event.clientX, event.clientY);
  state.pointerVelocity.set(0, 0);
  callbacks.onDragStart();

  // Check for facet/layer selection on click (not drag)
  // We'll do this on pointerUp with small threshold
}

/**
 * Handles pointer move event.
 */
export function handlePointerMove(
  event: React.PointerEvent,
  state: InteractionState,
  callbacks: InteractionCallbacks,
  raycaster: THREE.Raycaster,
  camera: THREE.Camera,
  facetMeshes: THREE.Mesh[],
  layerMeshes: THREE.Mesh[],
  crystalGroup: THREE.Group,
  canvasRect: DOMRect | null
): void {
  const currentPointer = new THREE.Vector2(event.clientX, event.clientY);
  
  if (state.isDragging && state.lastPointer) {
    // Calculate velocity for inertia
    state.pointerVelocity.x = (currentPointer.x - state.lastPointer.x) * 0.5;
    state.pointerVelocity.y = (currentPointer.y - state.lastPointer.y) * 0.5;
    state.lastPointer.copy(currentPointer);
  } else if (!state.isDragging && canvasRect) {
    // Hover detection - raycast
    const ndc = new THREE.Vector2(
      ((event.clientX - canvasRect.left) / canvasRect.width) * 2 - 1,
      -((event.clientY - canvasRect.top) / canvasRect.height) * 2 + 1
    );
    
    raycaster.setFromCamera(ndc, camera);
    
    // Check facet intersections
    const facetIntersects = raycaster.intersectObjects(facetMeshes, false);
    if (facetIntersects.length > 0) {
      const facetMesh = facetIntersects[0].object as THREE.Mesh;
      const facetIndex = facetMeshes.indexOf(facetMesh);
      if (facetIndex !== state.hoveredFacetIndex) {
        state.hoveredFacetIndex = facetIndex;
        callbacks.onFacetHover(facetIndex);
      }
    } else if (state.hoveredFacetIndex !== null) {
      state.hoveredFacetIndex = null;
      callbacks.onFacetHover(null);
    }
    
    // Check layer intersections (for direct layer selection)
    const layerIntersects = raycaster.intersectObjects(layerMeshes, false);
    if (layerIntersects.length > 0) {
      const layerMesh = layerIntersects[0].object as THREE.Mesh;
      const layerIndex = layerMeshes.indexOf(layerMesh);
      if (layerIndex !== state.hoveredLayerIndex) {
        state.hoveredLayerIndex = layerIndex;
      }
    } else {
      state.hoveredLayerIndex = null;
    }
  }
}

/**
 * Handles pointer up event - determines click vs drag.
 */
export function handlePointerUp(
  event: React.PointerEvent,
  state: InteractionState,
  callbacks: InteractionCallbacks,
  raycaster: THREE.Raycaster,
  camera: THREE.Camera,
  facetMeshes: THREE.Mesh[],
  layerMeshes: THREE.Mesh[],
  canvasRect: DOMRect | null
): LayerId | null {
  if (!state.isDragging) return null;
  
  const wasDragging = state.isDragging;
  state.isDragging = false;
  
  // Determine if it was a click (small movement) vs drag
  let selectedLayer: LayerId | null = null;
  
  if (state.dragStart && canvasRect) {
    const dx = event.clientX - state.dragStart.x;
    const dy = event.clientY - state.dragStart.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Click threshold: less than 8px movement
    if (distance < 8) {
      // Perform raycast at click position
      const ndc = new THREE.Vector2(
        ((event.clientX - canvasRect.left) / canvasRect.width) * 2 - 1,
        -((event.clientY - canvasRect.top) / canvasRect.height) * 2 + 1
      );
      
      raycaster.setFromCamera(ndc, camera);
      
      // Check layer intersection first (priority for selection)
      const layerIntersects = raycaster.intersectObjects(layerMeshes, false);
      if (layerIntersects.length > 0) {
        const layerMesh = layerIntersects[0].object as THREE.Mesh;
        const layerIndex = layerMeshes.indexOf(layerMesh);
        selectedLayer = LAYER_IDS[layerIndex] ?? null;
        state.selectedLayerIndex = layerIndex;
        callbacks.onLayerSelect(selectedLayer, layerIndex);
      } else {
        // Check facet intersection
        const facetIntersects = raycaster.intersectObjects(facetMeshes, false);
        if (facetIntersects.length > 0) {
          const facetMesh = facetIntersects[0].object as THREE.Mesh;
          const facetIndex = facetMeshes.indexOf(facetMesh);
          // Map facet to layer
          const layerIndex = getLayerFromFacet(facetIndex);
          if (layerIndex !== null) {
            selectedLayer = LAYER_IDS[layerIndex];
            state.selectedLayerIndex = layerIndex;
            callbacks.onLayerSelect(selectedLayer, layerIndex);
          }
        }
      }
    }
  }
  
  state.dragStart = null;
  state.lastPointer = null;
  
  if (wasDragging) {
    callbacks.onDragEnd();
  }
  
  return selectedLayer;
}

/**
 * Handles pointer leave (cancel drag).
 */
export function handlePointerLeave(
  state: InteractionState,
  callbacks: InteractionCallbacks
): void {
  if (state.isDragging) {
    state.isDragging = false;
    state.dragStart = null;
    state.lastPointer = null;
    callbacks.onDragEnd();
  }
  state.hoveredFacetIndex = null;
  state.hoveredLayerIndex = null;
  callbacks.onFacetHover(null);
}

/**
 * Handles keyboard navigation for accessibility.
 */
export function handleKeyDown(
  event: KeyboardEvent,
  state: InteractionState,
  callbacks: InteractionCallbacks,
  animationState: AnimationState,
  config: { selectionTransitionDuration: number }
): boolean {
  // Only handle if focus mode is active or specific keys
  const isNavigationKey = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "Enter", " ", "Tab"].includes(event.key);
  
  if (!isNavigationKey) return false;

  // Enable focus mode on first navigation key
  if (!state.focusMode && (event.key.startsWith("Arrow") || event.key === "Home")) {
    state.focusMode = true;
  }

  let handled = false;
  
  switch (event.key) {
    case "ArrowUp":
    case "ArrowLeft":
      event.preventDefault();
      state.focusIndex = Math.max(0, state.focusIndex - 1);
      selectLayerByIndex(state.focusIndex, state, callbacks, animationState, config);
      handled = true;
      break;
      
    case "ArrowDown":
    case "ArrowRight":
      event.preventDefault();
      state.focusIndex = Math.min(2, state.focusIndex + 1);
      selectLayerByIndex(state.focusIndex, state, callbacks, animationState, config);
      handled = true;
      break;
      
    case "Home":
      event.preventDefault();
      state.focusIndex = 1; // Reset to middle
      selectLayerByIndex(state.focusIndex, state, callbacks, animationState, config);
      handled = true;
      break;
      
    case "Enter":
    case " ":
      if (state.focusMode) {
        event.preventDefault();
        selectLayerByIndex(state.focusIndex, state, callbacks, animationState, config);
        handled = true;
      }
      break;
      
    case "Tab":
      // Allow natural tab behavior but track focus
      if (state.focusMode) {
        state.focusMode = false;
      }
      break;
  }
  
  return handled;
}

/**
 * Selects a layer by index with animation.
 */
function selectLayerByIndex(
  index: number,
  state: InteractionState,
  callbacks: InteractionCallbacks,
  animationState: AnimationState,
  config: { selectionTransitionDuration: number }
): void {
  if (index < 0 || index > 2) return;
  
  state.selectedLayerIndex = index;
  state.focusIndex = index;
  const layerId = LAYER_IDS[index];
  
  callbacks.onLayerSelect(layerId, index);
  
  // Trigger animation transition
  animationState.selectedLayerIndex = index;
  animationState.selectionProgress = 0;
  animationState.targetLayerSeparation = 0.35;
  
  // Set target rotation for dramatic effect
  const targetRotations = [
    new THREE.Euler(-0.3, 0.2, 0.05),   // conception - view from above
    new THREE.Euler(-0.15, 0.4, 0.05),  // ingenierie - balanced view
    new THREE.Euler(0.1, 0.6, -0.05),   // evolution - view from below
  ];
  animationState.targetRotation = targetRotations[index].clone();
}

/**
 * Maps facet index to layer index.
 */
function getLayerFromFacet(facetIndex: number): number | null {
  // Based on geometry generation: 0-7 upper, 8-17 middle, 18-23 lower
  if (facetIndex < 8) return 0;        // conception
  if (facetIndex < 18) return 1;       // ingenierie
  if (facetIndex < 24) return 2;       // evolution
  return null;
}

/**
 * Gets rotation delta from drag movement.
 */
export function getRotationDelta(state: InteractionState): THREE.Vector2 {
  if (!state.dragStart || !state.lastPointer) return new THREE.Vector2(0, 0);
  
  return new THREE.Vector2(
    (state.lastPointer.x - state.dragStart.x) * 0.006,
    (state.lastPointer.y - state.dragStart.y) * 0.006
  );
}

/**
 * Updates pointer velocity for inertia (call each frame).
 */
export function updatePointerVelocity(state: InteractionState, damping: number = 0.92): void {
  state.pointerVelocity.multiplyScalar(damping);
}

/**
 * Checks if a layer is currently selected.
 */
export function isLayerSelected(state: InteractionState, layerIndex: number): boolean {
  return state.selectedLayerIndex === layerIndex;
}

/**
 * Checks if a layer is currently focused (keyboard).
 */
export function isLayerFocused(state: InteractionState, layerIndex: number): boolean {
  return state.focusMode && state.focusIndex === layerIndex;
}

/**
 * Resets selection state.
 */
export function resetSelection(
  state: InteractionState,
  callbacks: InteractionCallbacks,
  animationState: AnimationState
): void {
  state.selectedLayerIndex = null;
  state.hoveredLayerIndex = null;
  state.focusIndex = 1;
  callbacks.onLayerSelect(null, null);
  animationState.selectedLayerIndex = null;
  animationState.targetLayerSeparation = 0;
  animationState.targetRotation = new THREE.Euler(-0.15, 0.4, 0.05);
}