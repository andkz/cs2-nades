import {
  BombIcon,
  CloudIcon,
  FlameIcon,
  StarIcon,
  ZapIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { GrenadeType, Side } from "@/src/data/types"

const GRENADE_META: Record<
  GrenadeType,
  {
    label: string
    icon: typeof CloudIcon
    className: string
  }
> = {
  Smoke: {
    label: "Smoke",
    icon: CloudIcon,
    className:
      "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300",
  },
  Flash: {
    label: "Flash",
    icon: ZapIcon,
    className:
      "border-amber-500/40 bg-amber-500/15 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
  },
  Molotov: {
    label: "Molotov",
    icon: FlameIcon,
    className:
      "border-orange-500/40 bg-orange-500/15 text-orange-800 dark:border-orange-400/30 dark:bg-orange-400/15 dark:text-orange-300",
  },
  HE: {
    label: "HE",
    icon: BombIcon,
    className:
      "border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
}

export function GrenadeIcon({
  type,
  className,
}: {
  type: GrenadeType
  className?: string
}) {
  const Icon = GRENADE_META[type].icon
  return <Icon className={className} />
}

export function GrenadeBadge({
  type,
  className,
}: {
  type: GrenadeType
  className?: string
}) {
  const meta = GRENADE_META[type]
  const Icon = meta.icon
  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-mono text-xs font-semibold", meta.className, className)}
    >
      <Icon />
      {meta.label}
    </Badge>
  )
}

export function SideBadge({
  side,
  className,
}: {
  side: Side
  className?: string
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-mono text-xs font-bold tracking-wider",
        side === "T"
          ? "border-amber-500/40 bg-amber-500/15 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300"
          : "border-cyan-600/40 bg-cyan-500/15 text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-400/15 dark:text-cyan-300",
        className
      )}
    >
      {side}
    </Badge>
  )
}

export function MustKnowBadge({ className }: { className?: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "gap-1 font-mono text-[11px] font-semibold text-primary",
        className
      )}
    >
      <StarIcon className="fill-current" />
      MUST-KNOW
    </Badge>
  )
}
