"use client"

import Image from "next/image"
import { Calendar, MapPin, Users } from "lucide-react"
import { inr, trips } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusStyles = {
  Confirmed: "bg-success/10 text-success",
  Planning: "bg-warning/10 text-warning",
  Booked: "bg-primary/10 text-primary",
} as const

export function UpcomingTrips() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 card-shadow">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">Upcoming Trips</h2>
          <p className="mt-1 text-sm text-muted-foreground">Your next adventures across India</p>
        </div>
        <button className="text-sm font-semibold text-primary hover:underline">View all</button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {trips.map((trip) => (
          <article
            key={trip.id}
            className="group overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:card-shadow-lg"
          >
            <div className="relative h-36 overflow-hidden">
              <Image
                src={trip.image}
                alt={trip.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={cn(
                  "absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  statusStyles[trip.status],
                )}
              >
                {trip.status}
              </span>
            </div>

            <div className="p-4">
              <h3 className="font-display font-semibold text-foreground">{trip.name}</h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3" />
                {trip.state}
              </p>

              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="size-3" />
                  {trip.dateRange}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-3" />
                  {trip.travelers} travelers
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    {inr(trip.spent)} spent · {trip.daysAway} days away
                  </span>
                  <span className="font-semibold text-foreground">{trip.progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full planora-gradient"
                    style={{ width: `${trip.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
