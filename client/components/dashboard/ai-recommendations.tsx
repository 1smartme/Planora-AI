"use client"

import { Sparkles } from "lucide-react"
import { aiInsights } from "@/lib/data"
import { cn } from "@/lib/utils"

const toneStyles = {
  success: "bg-success/10 text-success",
  violet: "bg-violet/10 text-violet",
  warning: "bg-warning/10 text-warning",
} as const

export function AiRecommendations() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 card-shadow">
      <div className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg planora-gradient">
          <Sparkles className="size-4 text-white" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">AI Recommendations</h2>
          <p className="text-sm text-muted-foreground">Personalized for your Kerala trip</p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {aiInsights.map((insight) => (
          <div
            key={insight.title}
            className="rounded-xl border border-border/60 bg-muted/30 p-4 transition-colors hover:bg-muted/50"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">{insight.title}</p>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                  toneStyles[insight.tone],
                )}
              >
                {insight.tag}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{insight.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
