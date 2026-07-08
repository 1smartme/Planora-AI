"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Sparkles,
  Map,
  Compass,
  Wallet,
  Receipt,
  CloudSun,
  Ticket,
  Settings,
  LifeBuoy,
  Plane,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNav = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "AI Planner", href: "/#planner", icon: Sparkles, glow: true },
  { label: "My Trips", href: "/trips", icon: Map },
  { label: "Explore India", href: "/explore", icon: Compass },
  { label: "Budget", href: "/budget", icon: Wallet },
  { label: "Expenses", href: "/budget#expenses", icon: Receipt },
  { label: "Weather", href: "/weather", icon: CloudSun },
  { label: "Bookings", href: "/#bookings", icon: Ticket },
]

const footerNav = [
  { label: "Settings", href: "/#settings", icon: Settings },
  { label: "Support", href: "/#support", icon: LifeBuoy },
]

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen?: boolean
  onClose?: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl planora-gradient">
              <Plane className="size-5 text-white" strokeWidth={2.2} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Planora <span className="text-primary">AI</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-sidebar-foreground hover:bg-sidebar-accent lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
            Menu
          </p>
          {mainNav.map((item) => {
            const active = pathname === item.href.split("#")[0] && !item.href.includes("#")
            const Icon = item.icon
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-sidebar-accent text-white shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-white",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg transition-colors",
                    item.glow
                      ? "planora-gradient text-white"
                      : active
                        ? "bg-primary/20 text-primary"
                        : "bg-sidebar-accent/60 text-sidebar-foreground group-hover:text-white",
                  )}
                >
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                {item.label}
                {item.glow && (
                  <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white">
                    New
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="mt-4 flex flex-col gap-1 border-t border-sidebar-border pt-4">
          {footerNav.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-white"
              >
                <Icon className="size-4" strokeWidth={2} />
                {item.label}
              </Link>
            )
          })}

          <div className="mt-3 rounded-2xl bg-gradient-to-br from-primary/20 to-violet/10 p-4">
            <p className="font-display text-sm font-semibold text-white">Upgrade to Voyager</p>
            <p className="mt-1 text-xs text-sidebar-foreground/70">
              Unlimited AI itineraries & trip comparison.
            </p>
            <Link
              href="/#pricing"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg planora-cta px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Upgrade
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}
