"use client"

import { ArrowRightIcon, CrosshairIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  GrenadeBadge,
  MustKnowBadge,
  SideBadge,
} from "@/components/cs2/nade-badges"
import type { Lineup } from "@/src/data/types"

export function LineupCard({
  lineup,
  onSelect,
}: {
  lineup: Lineup
  onSelect: (lineup: Lineup) => void
}) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onSelect(lineup)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onSelect(lineup)
        }
      }}
      className="group cursor-pointer transition-colors hover:border-primary/60 hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <CardHeader className="gap-2.5 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <GrenadeBadge type={lineup.type} />
            <SideBadge side={lineup.side} />
          </div>
          {lineup.mustKnow && <MustKnowBadge />}
        </div>

        <CardTitle className="text-base leading-snug font-semibold tracking-tight group-hover:text-primary">
          {lineup.title}
        </CardTitle>

        <CardDescription className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-xs text-foreground/80">
          <span>{lineup.from}</span>
          <ArrowRightIcon className="size-3.5 shrink-0 text-primary" />
          <span className="font-semibold">{lineup.to}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="flex items-start gap-2 border border-border/70 bg-muted/40 px-2.5 py-2 text-xs leading-relaxed text-foreground/90">
          <CrosshairIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <span className="line-clamp-2">{lineup.aimCue}</span>
        </div>
      </CardContent>

      <CardFooter className="justify-between gap-2 pt-0">
        <Badge variant="outline" className="font-mono text-[11px]">
          {lineup.throwType}
        </Badge>
        <span className="font-mono text-[11px] text-muted-foreground group-hover:text-foreground">
          Szczegóły →
        </span>
      </CardFooter>
    </Card>
  )
}
