import type { Sort, Transformer, TransformerFilterKey, TransformerFilters } from '@/types/transformer'

export function matchesSearch(row: Transformer, query: string, searchField: TransformerFilterKey = 'name'): boolean {
  if (!query) return true

  const value = String(row[searchField] ?? "").toLowerCase()

  return value.includes(query)
}


export function matchesFilter(row: Transformer, key: TransformerFilterKey, filterValue: string | string[]): boolean {
  if (!filterValue || filterValue === '') return true

  const cellValue = row[key].toLowerCase()
  const filters = Array.isArray(filterValue) ? filterValue : [filterValue]

  return filters.length === 0 || filters.some(value =>
    cellValue.includes(String(value).toLowerCase())
  )
}


export function matchesAllFilters(row: Transformer, filters: TransformerFilters): boolean {
  return Object.entries(filters).every(([key, filterValue]) =>
    matchesFilter(row, key as TransformerFilterKey, filterValue!)
  )
}


export function sortRows(rows: Transformer[], sortConfig: Sort): Transformer[] {
  if (!sortConfig) return rows;

  const { key, dir } = sortConfig;

  return [...rows].sort((a, b) => {
    const aValue = String(a[key as keyof Transformer]);
    const bValue = String(b[key as keyof Transformer]);
    const comparison = aValue.localeCompare(bValue);
    return dir === "asc" ? comparison : -comparison;
  });
}