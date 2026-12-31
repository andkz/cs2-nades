"use client"

import * as React from "react"
import {
  BombIcon,
  CloudIcon,
  FlameIcon,
  LayersIcon,
  MapPinIcon,
  RotateCcwIcon,
  SearchIcon,
  ZapIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppSidebar } from "@/components/cs2/app-sidebar"
import { CalloutsView } from "@/components/cs2/callouts-view"
import { CommandSearch } from "@/components/cs2/command-search"
import { LineupCard } from "@/components/cs2/lineup-card"
import { LineupDialog } from "@/components/cs2/lineup-dialog"
import { SideBadge } from "@/components/cs2/nade-badges"
import { ThemeToggle } from "@/components/cs2/theme-toggle"
import { LINEUPS } from "@/src/data/lineups"
import { CS2_MAPS, MAP_CALLOUTS } from "@/src/data/maps"
import type { GrenadeType, Lineup, MapId, SideFilter } from "@/src/data/types"

type MainTab = "all" | GrenadeType | "callouts"

const GRENADE_TABS: {
  value: Exclude<MainTab, "callouts">
  label: string
  icon: typeof CloudIcon
}[] = [
  { value: "all", label: "Wszystkie", icon: LayersIcon },
  { value: "Smoke", label: "Smoke", icon: CloudIcon },
  { value: "Flash", label: "Flash", icon: ZapIcon },
  { value: "Molotov", label: "Molotov", icon: FlameIcon },
  { value: "HE", label: "HE", icon: BombIcon },
]

export function NadesWorkspace() {
  const [activeMap, setActiveMap] = React.useState<MapId>("mirage")
  const [sideFilter, setSideFilter] = React.useState<SideFilter>("ALL")
  const [mustKnowOnly, setMustKnowOnly] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<MainTab>("all")
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [selectedLineup, setSelectedLineup] = React.useState<Lineup | null>(
    null
  )

  const currentMapInfo = React.useMemo(
    () => CS2_MAPS.find((m) => m.id === activeMap) ?? CS2_MAPS[0],
    [activeMap]
  )

  // Map counts in sidebar respect sideFilter & mustKnowOnly so user sees exact availability
  const mapCounts = React.useMemo(() => {
    const counts = {} as Record<MapId, number>
    for (const m of CS2_MAPS) {
      counts[m.id] = 0
    }
    for (const lineup of LINEUPS) {
      if (sideFilter !== "ALL" && lineup.side !== sideFilter) continue
      if (mustKnowOnly && !lineup.mustKnow) continue
      counts[lineup.mapId] = (counts[lineup.mapId] ?? 0) + 1
    }
    return counts
  }, [sideFilter, mustKnowOnly])

  // Lineups for active map after side & must-know filters
  const mapLineups = React.useMemo(() => {
    return LINEUPS.filter((lineup) => {
      if (lineup.mapId !== activeMap) return false
      if (sideFilter !== "ALL" && lineup.side !== sideFilter) return false
      if (mustKnowOnly && !lineup.mustKnow) return false
      return true
    })
  }, [activeMap, sideFilter, mustKnowOnly])

  const totalForMap = React.useMemo(
    () => LINEUPS.filter((l) => l.mapId === activeMap).length,
    [activeMap]
  )

  const mapCallouts = React.useMemo(
    () => MAP_CALLOUTS.filter((c) => c.mapId === activeMap),
    [activeMap]
  )

  const tabCounts = React.useMemo(() => {
    const counts: Record<Exclude<MainTab, "callouts">, number> = {
      all: mapLineups.length,
      Smoke: 0,
      Flash: 0,
      Molotov: 0,
      HE: 0,
    }
    for (const item of mapLineups) {
      counts[item.type] += 1
    }
    return counts
  }, [mapLineups])

  const handleSelectFromSearch = React.useCallback(
    (lineup: Lineup) => {
      setActiveMap(lineup.mapId)
      if (sideFilter !== "ALL" && sideFilter !== lineup.side) {
        setSideFilter("ALL")
      }
      if (mustKnowOnly && !lineup.mustKnow) {
        setMustKnowOnly(false)
      }
      if (activeTab === "callouts") {
        setActiveTab("all")
      }
      setSelectedLineup(lineup)
    },
    [sideFilter, mustKnowOnly, activeTab]
  )

  const resetFilters = () => {
    setSideFilter("ALL")
    setMustKnowOnly(false)
    setActiveTab("all")
  }

  return (
    <SidebarProvider>
      <AppSidebar
        maps={CS2_MAPS}
        activeMap={activeMap}
        onSelectMap={setActiveMap}
        mapCounts={mapCounts}
        sideFilter={sideFilter}
        onSideChange={setSideFilter}
        mustKnowOnly={mustKnowOnly}
        onMustKnowChange={setMustKnowOnly}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <SidebarInset>
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-2.5">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <div className="flex min-w-0 items-center gap-2">
              <h1 className="truncate text-lg font-bold tracking-tight">
                {currentMapInfo.name}
              </h1>
              <Badge
                variant="outline"
                className="hidden font-mono text-[11px] text-muted-foreground sm:inline-flex"
              >
                {currentMapInfo.code}
              </Badge>
              {sideFilter !== "ALL" && <SideBadge side={sideFilter} />}
              {mustKnowOnly && (
                <Badge variant="secondary" className="font-mono text-[11px]">
                  Must-Know
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="hidden gap-2 text-muted-foreground sm:inline-flex"
            >
              <SearchIcon data-icon="inline-start" />
              <span>Szukaj lineupu</span>
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSearchOpen(true)}
              aria-label="Szukaj"
              className="sm:hidden"
            >
              <SearchIcon />
            </Button>
            <ThemeToggle compact />
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as MainTab)}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList className="h-auto! flex-wrap justify-start gap-1 bg-muted/70 p-1">
                {GRENADE_TABS.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="gap-1.5 px-3 py-1.5 text-xs font-medium sm:text-sm"
                    >
                      <Icon className="size-3.5" />
                      <span>{tab.label}</span>
                      <Badge
                        variant="secondary"
                        className="ml-0.5 h-4 min-w-5 justify-center px-1 font-mono text-[10px]"
                      >
                        {tabCounts[tab.value]}
                      </Badge>
                    </TabsTrigger>
                  )
                })}
                <TabsTrigger
                  value="callouts"
                  className="gap-1.5 px-3 py-1.5 text-xs font-medium sm:text-sm"
                >
                  <MapPinIcon className="size-3.5" />
                  <span>Callouty</span>
                  <Badge
                    variant="secondary"
                    className="ml-0.5 h-4 min-w-5 justify-center px-1 font-mono text-[10px]"
                  >
                    {mapCallouts.length}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <span className="font-mono text-xs text-muted-foreground">
                {activeTab === "callouts"
                  ? `${mapCallouts.length} pozycji na ${currentMapInfo.name}`
                  : `Wyświetlono ${
                      activeTab === "all"
                        ? tabCounts.all
                        : tabCounts[activeTab]
                    } z ${totalForMap} lineupów`}
              </span>
            </div>

            {GRENADE_TABS.map((tab) => {
              const items =
                tab.value === "all"
                  ? mapLineups
                  : mapLineups.filter((l) => l.type === tab.value)

              return (
                <TabsContent key={tab.value} value={tab.value} className="mt-0">
                  {items.length === 0 ? (
                    <Empty className="border border-dashed border-border bg-card/40 py-14">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <tab.icon />
                        </EmptyMedia>
                        <EmptyTitle>
                          {totalForMap === 0
                            ? `Brak lineupów dla mapy ${currentMapInfo.name}`
                            : "Brak wyników dla wybranych filtrów"}
                        </EmptyTitle>
                        <EmptyDescription>
                          {totalForMap === 0
                            ? `Struktura danych dla ${currentMapInfo.name} (${currentMapInfo.code}) jest gotowa w src/data/lineups.ts. Przykładowe lineupy znajdują się obecnie na mapie Mirage.`
                            : "Zmień filtr strony (ALL / T / CT), wyłącz filtr Must-Know lub przełącz zakładkę typu granatu."}
                        </EmptyDescription>
                      </EmptyHeader>
                      <EmptyContent>
                        {totalForMap === 0 ? (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => setActiveMap("mirage")}
                          >
                            Przejdź do Mirage
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={resetFilters}
                          >
                            <RotateCcwIcon data-icon="inline-start" />
                            Resetuj filtry
                          </Button>
                        )}
                      </EmptyContent>
                    </Empty>
                  ) : (
                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                      {items.map((lineup) => (
                        <LineupCard
                          key={lineup.id}
                          lineup={lineup}
                          onSelect={setSelectedLineup}
                        />
                      ))}
                    </div>
                  )}
                </TabsContent>
              )
            })}

            <TabsContent value="callouts" className="mt-0">
              <CalloutsView
                mapName={currentMapInfo.name}
                callouts={mapCallouts}
              />
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>

      <CommandSearch
        open={searchOpen}
        onOpenChange={setSearchOpen}
        lineups={LINEUPS}
        onSelectLineup={handleSelectFromSearch}
      />

      <LineupDialog
        lineup={selectedLineup}
        open={selectedLineup !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedLineup(null)
        }}
      />
    </SidebarProvider>
  )
}
