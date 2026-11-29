import type { PackMode } from './pack-source.js'

export type PackManifest = {
  id: string
  mode?: PackMode | null
  vocab_version: string
  description: string
  min_compose?: string
  extends?: string | null
}