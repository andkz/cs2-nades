export type MapId =
  | "mirage"
  | "inferno"
  | "ancient"
  | "anubis"
  | "nuke"
  | "dust2"
  | "vertigo"

export type Side = "T" | "CT"
export type SideFilter = "ALL" | Side

export type GrenadeType = "Smoke" | "Flash" | "Molotov" | "HE"

export type ThrowType =
  | "Standing"
  | "Jumpthrow"
  | "W + Jumpthrow"
  | "D + Jumpthrow"
  | "Running"
  | "Crouch + Jumpthrow"
  | "Right-Click"
  | "Left + Right Click"

export interface LineupStep {
  label: string
  detail: string
}

export interface Lineup {
  id: string
  mapId: MapId
  title: string
  side: Side
  type: GrenadeType
  from: string
  to: string
  throwType: ThrowType
  mustKnow: boolean
  aimCue: string
  steps: LineupStep[]
  tip?: string
  tags: string[]
  /** Normalized 0-100 coordinates on a simplified radar schematic */
  coords?: {
    fromX: number
    fromY: number
    toX: number
    toY: number
  }
}

export interface MapCallout {
  id: string
  mapId: MapId
  zone: "A Site" | "Mid" | "B Site" | "Spawny"
  name: string
  enName?: string
  description: string
}

export interface CS2MapInfo {
  id: MapId
  name: string
  code: string
  activeDuty: boolean
}
