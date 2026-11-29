import type { PackId } from './types/pack-mode.js'
import type { PackManifest } from './types/pack-manifest.js'
import type { Vocabulary } from './types/vocabulary.js'
import { manifestPath, vocabularyPath } from './paths.js'
import { readYamlFile } from './yaml-io.js'

export {
  VOCAB_PACK_IDS,
  compilePack,
  listPacks,
  mergeVocabulary,
  writeCompiledPacks,
} from './compile-pack.js'

export function loadManifest(packId: PackId): PackManifest {
  return readYamlFile<PackManifest>(manifestPath(packId))
}

export function loadPack(packId: PackId): Vocabulary {
  return readYamlFile<Vocabulary>(vocabularyPath(packId))
}