"use client"

import { useState } from "react"
import { Menu, Search, Bell, Moon, Sun, ChevronDown } from "lucide-react"
import Image from "next/image"
import { navSearchSuggestions } from "@/lib/data"

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  const [dark, setDark] = useState(false)
  const [focused, setFocused] = useState(false)

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <button
        onClick={onMenu}
        className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </button>

      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Ask Planora anything..."
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary/40 focus:ring-4 focus:ring-primary/10"
          aria-label="Ask Planora anything"
        />
        {focused && (
          <div className="absolute left-0 right-0 top-12 z-40 overflow-hidden rounded-xl border border-border bg-popover p-2 shadow-xl">
            <p className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Try asking
            </p>
            {navSearchSuggestions.map((s) => (
              <button
                key={s}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-foreground hover:bg-muted"
              >
                <Search className="size-3.5 text-primary" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2.5 text-muted-foreground transition-colors hover:bg-muted"
          aria-label="Toggle theme"
        >
          {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </button>
        <button
          className="relative rounded-lg p-2.5 text-muted-foreground transition-colors hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell className="size-[18px]" />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-pink ring-2 ring-background" />
        </button>
        <button className="ml-1 flex items-center gap-2 rounded-xl border border-border bg-card py-1 pl-1 pr-2.5 shadow-sm transition-colors hover:bg-muted">
          <Image
            src="/avatar.png"
            alt="Payal Sharma"
            width={30}
            height={30}
            className="size-7 rounded-lg object-cover"
          />
          <span className="hidden text-sm font-medium text-foreground sm:block">Payal</span>
          <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
        </button>
      </div>
    </header>
  )
}
