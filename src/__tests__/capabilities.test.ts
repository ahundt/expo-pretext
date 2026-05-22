import { describe, test, expect } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  PRETEXT_RUNTIME_CAPABILITIES,
  getRuntimeCapabilities,
} from '../capabilities'

describe('runtime capability markers', () => {
  test('exports a frozen capability report for integration feature probes', () => {
    expect(Object.isFrozen(PRETEXT_RUNTIME_CAPABILITIES)).toBe(true)
    expect(getRuntimeCapabilities()).toBe(PRETEXT_RUNTIME_CAPABILITIES)
    expect(PRETEXT_RUNTIME_CAPABILITIES).toEqual({
      nullableFontFamily: true,
      webCanvasSystemFontStack: true,
      webCanvasCssFontStack: true,
      webClearNativeCacheResetsCanvas: true,
      preferredDashBreaksInBreakableRuns: true,
      noSpaceWordInternalSymbolChains: true,
    })
  })

  test('publishes the capability report from the package entrypoint', () => {
    const index = readFileSync(new URL('../index.ts', import.meta.url), 'utf8')
    expect(index).toContain(
      "export { PRETEXT_RUNTIME_CAPABILITIES, getRuntimeCapabilities } from './capabilities'",
    )
    expect(index).toContain("export type { PretextRuntimeCapabilities } from './capabilities'")
  })
})
