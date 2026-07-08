"use client"

import { budgetCategories, inr } from "@/lib/data"

export function BudgetTracker() {
  const totalSpent = budgetCategories.reduce((sum, c) => sum + c.amount, 0)
  const totalBudget = budgetCategories.reduce((sum, c) => sum + c.total, 0)

  return (
    <div className="rounded-2xl border border-border bg-card p-5 card-shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">Budget Tracker</h2>
          <p className="mt-1 text-sm text-muted-foreground">Kerala trip · Apr 12 – 18</p>
        </div>
        <div className="text-right">
          <p className="font-display text-xl font-bold text-foreground">{inr(totalSpent)}</p>
          <p className="text-xs text-muted-foreground">of {inr(totalBudget)} budget</p>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full planora-gradient transition-all"
          style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
        />
      </div>

      <div className="mt-6 space-y-4">
        {budgetCategories.map((category) => {
          const pct = Math.round((category.amount / category.total) * 100)
          return (
            <div key={category.label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{category.label}</span>
                <span className="text-muted-foreground">
                  {inr(category.amount)} / {inr(category.total)}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: category.color }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
