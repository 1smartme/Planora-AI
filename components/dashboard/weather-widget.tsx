"use client"

import { Cloud, CloudRain, CloudSun, Droplets, Sun, Wind } from "lucide-react"
import { weather } from "@/lib/data"

const forecastIcons = {
  sun: Sun,
  "cloud-sun": CloudSun,
  "cloud-rain": CloudRain,
  cloud: Cloud,
} as const

export function WeatherWidget() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Weather Intelligence
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-foreground">
            {weather.city}
          </h2>
        </div>
        <span className="rounded-full bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning">
          Live
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
          <CloudSun className="size-8 text-primary" />
        </div>
        <div>
          <p className="font-display text-4xl font-bold text-foreground">{weather.temp}°C</p>
          <p className="text-sm text-muted-foreground">{weather.condition}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-muted/60 p-3 text-center">
          <Droplets className="mx-auto size-4 text-primary" />
          <p className="mt-1 text-xs text-muted-foreground">Humidity</p>
          <p className="text-sm font-semibold">{weather.humidity}%</p>
        </div>
        <div className="rounded-xl bg-muted/60 p-3 text-center">
          <Wind className="mx-auto size-4 text-primary" />
          <p className="mt-1 text-xs text-muted-foreground">Wind</p>
          <p className="text-sm font-semibold">{weather.wind} km/h</p>
        </div>
        <div className="rounded-xl bg-muted/60 p-3 text-center">
          <Cloud className="mx-auto size-4 text-primary" />
          <p className="mt-1 text-xs text-muted-foreground">AQI</p>
          <p className="text-sm font-semibold">{weather.aqi}</p>
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-accent/60 p-3 text-xs leading-relaxed text-accent-foreground">
        <span className="font-semibold">Best time today:</span> {weather.bestTime}. {weather.tip}
      </p>

      <div className="mt-5 flex justify-between gap-2">
        {weather.forecast.map((day) => {
          const Icon = forecastIcons[day.icon as keyof typeof forecastIcons] ?? Sun
          return (
            <div key={day.day} className="flex flex-1 flex-col items-center rounded-xl bg-muted/40 p-2">
              <p className="text-[11px] font-medium text-muted-foreground">{day.day}</p>
              <Icon className="my-1.5 size-4 text-primary" />
              <p className="text-xs font-semibold">{day.high}°</p>
              <p className="text-[10px] text-muted-foreground">{day.low}°</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
