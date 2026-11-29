import {
  mergeCrosswalkIntoTable,
  type LabelMap,
  type LocalSymbolTablePack,
} from '@local-hosting/airframe'
import type { Vocabulary } from './types/vocabulary.js'

export type ComposeCrosswalkRow = {
  legacy_code: string
  id: string
  code: number
  kind: 'resource'
  category?: string
  subcategory?: string
  labels?: LabelMap
}

export function applyWireCrosswalk(
  table: LocalSymbolTablePack,
  rows: ComposeCrosswalkRow[],
): LocalSymbolTablePack {
  if (!rows.length) return table
  return mergeCrosswalkIntoTable(table, rows)
}

export function wireCrosswalkForCompose(vocab: Vocabulary): ComposeCrosswalkRow[] {
  const rows: ComposeCrosswalkRow[] = []
  for (const resource of vocab.resources) {
    const wire = resource.wire_code?.trim().toUpperCase()
    if (!wire || resource.code === undefined) continue
    rows.push({
      legacy_code: wire,
      id: resource.id,
      code: resource.code,
      kind: 'resource',
      category: resource.category,
      subcategory: resource.subcategory,
      labels: resource.labels,
    })
  }
  return rows
}