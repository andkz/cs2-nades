"use client"

import { ArrowRightIcon, CrosshairIcon, LightbulbIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  GrenadeBadge,
  MustKnowBadge,
  SideBadge,
} from "@/components/cs2/nade-badges"
import { CS2_MAPS } from "@/src/data/maps"
import type { Lineup, MapId } from "@/src/data/types"

const MAP_NAME_BY_ID = Object.fromEntries(
  CS2_MAPS.map((m) => [m.id, m.name])
) as Record<MapId, string>

export function LineupDialog({
  lineup,
  open,
  onOpenChange,
}: {
  lineup: Lineup | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  if (!lineup) {
    return null
  }

  const mapName = MAP_NAME_BY_ID[lineup.mapId]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl gap-0 p-0">
        <DialogHeader className="gap-3 p-5 pb-4">
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <Badge variant="outline" className="font-mono text-xs uppercase">
              {mapName}
            </Badge>
            <GrenadeBadge type={lineup.type} />
            <SideBadge side={lineup.side} />
            <Badge variant="secondary" className="font-mono text-xs">
              {lineup.throwType}
            </Badge>
            {lineup.mustKnow && <MustKnowBadge />}
          </div>

          <DialogTitle className="text-xl font-bold tracking-tight">
            {lineup.title}
          </DialogTitle>

          <DialogDescription className="flex flex-wrap items-center gap-2 font-mono text-sm text-foreground">
            <span className="bg-muted px-2 py-0.5">{lineup.from}</span>
            <ArrowRightIcon className="size-4 text-primary" />
            <span className="bg-primary/15 px-2 py-0.5 font-semibold text-primary">
              {lineup.to}
            </span>
          </DialogDescription>
        </DialogHeader>

        <Separator />

        <ScrollArea className="max-h-[70vh]">
          <div className="flex flex-col gap-5 p-5">
            {/* Quick Aim Reference */}
            <div className="flex items-start gap-3 border border-primary/30 bg-primary/8 p-3.5">
              <CrosshairIcon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                  Punkt celowania
                </span>
                <p className="text-sm font-medium leading-relaxed text-foreground">
                  {lineup.aimCue}
                </p>
              </div>
            </div>

            {/* Simplified Tactical Vector Preview (Self-contained SVG) */}
            {lineup.coords && (
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  Wektor rzutu ({mapName})
                </span>
                <div className="relative overflow-hidden border border-border bg-muted/30 p-3">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-44 w-full"
                    role="img"
                    aria-label={`Schemat rzutu z ${lineup.from} na ${lineup.to}`}
                  >
                    <defs>
                      <pattern
                        id="tactical-grid"
                        width="10"
                        height="10"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 10 0 L 0 0 0 10"
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity="0.08"
                          strokeWidth="0.4"
                        />
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#tactical-grid)" />
                    {/* Simplified Mirage zone labels for spatial orientation */}
                    <text
                      x="30"
                      y="20"
                      fontSize="4"
                      fill="currentColor"
                      opacity="0.35"
                      fontFamily="monospace"
                    >
                      B SITE
                    </text>
                    <text
                      x="46"
                      y="50"
                      fontSize="4"
                      fill="currentColor"
                      opacity="0.35"
                      fontFamily="monospace"
                    >
                      MID
                    </text>
                    <text
                      x="42"
                      y="88"
                      fontSize="4"
                      fill="currentColor"
                      opacity="0.35"
                      fontFamily="monospace"
                    >
                      A SITE
                    </text>
                    <text
                      x="80"
                      y="62"
                      fontSize="4"
                      fill="currentColor"
                      opacity="0.35"
                      fontFamily="monospace"
                    >
                      T SPAWN
                    </text>

                    {/* Trajectory line */}
                    <line
                      x1={lineup.coords.fromX}
                      y1={lineup.coords.fromY}
                      x2={lineup.coords.toX}
                      y2={lineup.coords.toY}
                      stroke="var(--primary)"
                      strokeWidth="1.2"
                      strokeDasharray="2.5 1.5"
                    />

                    {/* Start marker */}
                    <circle
                      cx={lineup.coords.fromX}
                      cy={lineup.coords.fromY}
                      r="2.4"
                      fill="var(--foreground)"
                    />
                    {/* Target marker */}
                    <circle
                      cx={lineup.coords.toX}
                      cy={lineup.coords.toY}
                      r="3.2"
                      fill="var(--primary)"
                      fillOpacity="0.25"
                      stroke="var(--primary)"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span>● Start: {lineup.from}</span>
                    <span className="text-primary">◎ Cel: {lineup.to}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step-by-step instructions */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                Instrukcja krok po kroku
              </span>
              <div className="flex flex-col gap-2">
                {lineup.steps.map((step, index) => (
                  <div
                    key={step.label}
                    className="flex items-start gap-3 border border-border bg-card p-3"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center bg-primary font-mono text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs font-semibold uppercase text-muted-foreground">
                        {step.label}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pro Tip */}
            {lineup.tip && (
              <div className="flex items-start gap-3 border border-border bg-muted/40 p-3.5">
                <LightbulbIcon className="mt-0.5 size-4 shrink-0 text-amber-500" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    Wskazówka
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {lineup.tip}
                  </p>
                </div>
              </div>
            )}

            {/* Tags */}
            {lineup.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {lineup.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-[11px] text-muted-foreground"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
