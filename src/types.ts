export interface LayerState {
  cssOverscroll: boolean
  cssTouchAction: boolean
  historyGuard: boolean
  blocker: boolean
}

export const DEFAULT_LAYERS: LayerState = {
  cssOverscroll: true,
  cssTouchAction: true,
  historyGuard: true,
  blocker: true,
}
