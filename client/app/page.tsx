"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { StatCards } from "@/components/dashboard/stat-cards"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { WeatherWidget } from "@/components/dashboard/weather-widget"
import { BudgetTracker } from "@/components/dashboard/budget-tracker"
import { AiRecommendations } from "@/components/dashboard/ai-recommendations"
import { UpcomingTrips } from "@/components/dashboard/upcoming-trips"

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
        <Topbar onMenu={() => setMobileOpen(true)} />

        <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <StatCards />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <AnalyticsChart />
            </div>
            <WeatherWidget />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <BudgetTracker />
            <AiRecommendations />
          </div>

          <UpcomingTrips />

          <p className="pt-2 text-center text-xs text-muted-foreground">
            Planora AI · Crafted for people who travel with intention.
          </p>
        </main>
      </div>
    </div>
  )
}
