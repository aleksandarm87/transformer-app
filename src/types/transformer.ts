export type VoltageReading = {
    timestamp: string
    voltage: number
}

export type Transformer = {
    assetId: number
    name: string
    region: string
    health: string
    lastTenVoltageReadings: VoltageReading[]
}

export type VoltagePoint = {
  x: string
  y: number
}

export type Sort = {
  key: string;
  dir: 'asc' | 'desc'
} | null

export type TransformerFilterKey = "name" | "region" | "health"

export type TransformerFilters = {
  name?: string | string[];
  region?: string | string[];
  health?: string | string[];
}

export type FilterOptions = {
  name?: string[];
  region?: string[];
  health?: string[];
}