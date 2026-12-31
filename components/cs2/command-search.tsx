"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Badge } from "@/components/ui/badge"
import { GrenadeIcon, SideBadge } from "@/components/cs2/nade-badges"
import { CS2_MAPS } from "@/src/data/maps"
import type { Lineup, MapId } from "@/src/data/types"

const MAP_NAME_BY_ID = Object.fromEntries(
  CS2_MAPS.map((m) => [m.id, m.name])
) as Record<MapId, string>

export function CommandSearch({
  open,
  onOpenChange,
  lineups,
  onSelectLineup,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  lineups: Lineup[]
  onSelectLineup: (lineup: Lineup) => void
}) {
  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Szukaj lineupów"
      description="Wyszukaj granat po tytule, mapie, stronie, typie lub miejscu."
      className="max-w-xl"
    >
      <Command>
        <CommandInput placeholder="Szukaj: np. okno, mirage, CT, smoke, b apps..." />
        <CommandList className="max-h-96">
          <CommandEmpty>Brak pasujących lineupów.</CommandEmpty>
          <CommandGroup heading="Lineupy">
            {lineups.map((lineup) => {
              const mapName = MAP_NAME_BY_ID[lineup.mapId]
              const searchValue = [
                lineup.title,
                mapName,
                lineup.side,
                lineup.type,
                lineup.from,
                lineup.to,
                ...lineup.tags,
              ].join(" ")

              return (
                <CommandItem
                  key={lineup.id}
                  value={searchValue}
                  onSelect={() => {
                    onSelectLineup(lineup)
                    onOpenChange(false)
                  }}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <GrenadeIcon
                      type={lineup.type}
                      className="size-4 shrink-0 text-primary"
                    />
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-medium">
                        {lineup.title}
                      </span>
                      <span className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                        <span>{lineup.from}</span>
                        <ArrowRightIcon className="size-3 shrink-0" />
                        <span>{lineup.to}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {mapName}
                    </Badge>
                    <SideBadge side={lineup.side} />
                  </div>
                </CommandItem>
              )
            })}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
