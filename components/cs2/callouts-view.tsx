"use client"

import { MapPinIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type { MapCallout } from "@/src/data/types"

const ZONES: MapCallout["zone"][] = ["A Site", "Mid", "B Site", "Spawny"]

export function CalloutsView({
  mapName,
  callouts,
}: {
  mapName: string
  callouts: MapCallout[]
}) {
  if (callouts.length === 0) {
    return (
      <Empty className="border border-dashed border-border bg-card/40">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MapPinIcon />
          </EmptyMedia>
          <EmptyTitle>Brak calloutów dla mapy {mapName}</EmptyTitle>
          <EmptyDescription>
            Struktura calloutów jest gotowa. Dodaj pozycje dla tej mapy w pliku{" "}
            <code className="font-mono text-xs">src/data/maps.ts</code>.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {ZONES.map((zone) => {
        const items = callouts.filter((c) => c.zone === zone)
        if (items.length === 0) return null

        return (
          <section key={zone} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-xs font-bold tracking-wider text-primary uppercase">
                {zone}
              </h3>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {items.length}
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((callout) => (
                <Card key={callout.id} className="gap-2">
                  <CardHeader className="pb-1">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base font-semibold">
                        {callout.name}
                      </CardTitle>
                      {callout.enName && callout.enName !== callout.name && (
                        <Badge
                          variant="outline"
                          className="font-mono text-[11px] text-muted-foreground"
                        >
                          {callout.enName}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-xs leading-relaxed text-foreground/80">
                      {callout.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
