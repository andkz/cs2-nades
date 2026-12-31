"use client"

import { CrosshairIcon, MapIcon, SearchIcon, StarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ThemeToggle } from "@/components/cs2/theme-toggle"
import { cn } from "@/lib/utils"
import type { CS2MapInfo, MapId, SideFilter } from "@/src/data/types"

export function AppSidebar({
  maps,
  activeMap,
  onSelectMap,
  mapCounts,
  sideFilter,
  onSideChange,
  mustKnowOnly,
  onMustKnowChange,
  onOpenSearch,
}: {
  maps: CS2MapInfo[]
  activeMap: MapId
  onSelectMap: (mapId: MapId) => void
  mapCounts: Record<MapId, number>
  sideFilter: SideFilter
  onSideChange: (side: SideFilter) => void
  mustKnowOnly: boolean
  onMustKnowChange: (value: boolean) => void
  onOpenSearch: () => void
}) {
  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="gap-3 p-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
              <CrosshairIcon className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight leading-none">
                CS2 Nades
              </span>
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                &amp; Callouts
              </span>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenSearch}
          className="w-full justify-between text-muted-foreground hover:text-foreground"
        >
          <span className="flex items-center gap-2">
            <SearchIcon data-icon="inline-start" />
            <span>Szukaj...</span>
          </span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>

        <div className="flex flex-col gap-1.5">
          <span className="px-1 font-mono text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
            Strona
          </span>
          <ToggleGroup
            value={[sideFilter]}
            onValueChange={(value) => {
              if (value.length > 0) {
                onSideChange(value[0] as SideFilter)
              }
            }}
            variant="outline"
            spacing={0}
            className="w-full"
          >
            <ToggleGroupItem
              value="ALL"
              className="flex-1 font-mono text-xs font-semibold data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
            >
              ALL
            </ToggleGroupItem>
            <ToggleGroupItem
              value="T"
              className="flex-1 font-mono text-xs font-semibold data-[pressed]:bg-amber-500/20 data-[pressed]:text-amber-700 dark:data-[pressed]:text-amber-300"
            >
              T
            </ToggleGroupItem>
            <ToggleGroupItem
              value="CT"
              className="flex-1 font-mono text-xs font-semibold data-[pressed]:bg-cyan-500/20 data-[pressed]:text-cyan-700 dark:data-[pressed]:text-cyan-300"
            >
              CT
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="font-mono text-[10px] tracking-wider uppercase">
            Mapy CS2
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {maps.map((map) => {
                const count = mapCounts[map.id] ?? 0
                const isActive = activeMap === map.id

                return (
                  <SidebarMenuItem key={map.id}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => onSelectMap(map.id)}
                      className={cn(
                        "justify-between py-2",
                        isActive &&
                          "bg-primary/12 font-semibold text-foreground ring-1 ring-primary/30"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <MapIcon
                          className={cn(
                            "size-4",
                            isActive ? "text-primary" : "text-muted-foreground"
                          )}
                        />
                        <span>{map.name}</span>
                      </span>
                      <Badge
                        variant={isActive ? "default" : "secondary"}
                        className={cn(
                          "h-5 min-w-6 justify-center px-1.5 font-mono text-[11px] tabular-nums",
                          !isActive && count === 0 && "text-muted-foreground"
                        )}
                      >
                        {count}
                      </Badge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="gap-2.5 p-3">
        <label
          htmlFor="must-know-switch"
          className="flex cursor-pointer items-center justify-between border border-border bg-background/60 px-2.5 py-2 transition-colors hover:bg-accent/50"
        >
          <span className="flex items-center gap-2 text-xs font-medium">
            <StarIcon className="size-3.5 text-primary" />
            <span>Tylko Must-Know</span>
          </span>
          <Switch
            id="must-know-switch"
            checked={mustKnowOnly}
            onCheckedChange={onMustKnowChange}
          />
        </label>

        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  )
}
