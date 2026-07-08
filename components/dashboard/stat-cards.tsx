"use client"

import { Clock, Map, PiggyBank, Plane, TrendingUp } from "lucide-react"
import { quickStats } from "@/lib/data"
import { cn } from "@/lib/utils"

const iconMap = {
  "piggy-bank": PiggyBank,
  clock: Clock,
  plane: Plane,
  map: Map,
} as const

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {quickStats.map((stat) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Plane
        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-5 card-shadow transition-shadow hover:card-shadow-lg"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" strokeWidth={2} />
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                  stat.trend === "up"
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground",
                )}
              >
                <TrendingUp className="size-3" />
                {stat.delta}
              </span>
            </div>
            <p className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{stat.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{stat.hint}</p>
          </div>
        )
      })}
    </div>
  )
}
