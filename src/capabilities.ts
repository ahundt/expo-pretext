// src/capabilities.ts
// Explicit runtime feature markers for downstream optional integrations.

export const PRETEXT_RUNTIME_CAPABILITIES = Object.freeze({
  nullableFontFamily: true,
  webCanvasSystemFontStack: true,
  webCanvasCssFontStack: true,
  webClearNativeCacheResetsCanvas: true,
  preferredDashBreaksInBreakableRuns: true,
  noSpaceWordInternalSymbolChains: true,
} as const)

export type PretextRuntimeCapabilities = typeof PRETEXT_RUNTIME_CAPABILITIES

export function getRuntimeCapabilities(): PretextRuntimeCapabilities {
  return PRETEXT_RUNTIME_CAPABILITIES
}
