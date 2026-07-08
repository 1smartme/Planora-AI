export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 })

export type Destination = {
  id: string
  name: string
  state: string
  image: string
  tagline: string
  category: string
  rating: number
  fromPrice: number
  bestMonths: string
}

export const destinations: Destination[] = [
  {
    id: "kerala",
    name: "Kerala",
    state: "God's Own Country",
    image: "/india/kerala.png",
    tagline: "Backwaters, houseboats & endless green",
    category: "Beaches",
    rating: 4.9,
    fromPrice: 28000,
    bestMonths: "Sep – Mar",
  },
  {
    id: "goa",
    name: "Goa",
    state: "West Coast",
    image: "/india/goa.png",
    tagline: "Sun, sand and coastal nightlife",
    category: "Beaches",
    rating: 4.7,
    fromPrice: 18000,
    bestMonths: "Nov – Feb",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    image: "/india/jaipur.png",
    tagline: "The regal Pink City of palaces",
    category: "Spiritual",
    rating: 4.8,
    fromPrice: 22000,
    bestMonths: "Oct – Mar",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    state: "Himalayas",
    image: "/india/ladakh.png",
    tagline: "High-altitude lakes & moon-like terrain",
    category: "Adventure",
    rating: 4.9,
    fromPrice: 42000,
    bestMonths: "May – Sep",
  },
  {
    id: "spiti",
    name: "Spiti Valley",
    state: "Himachal Pradesh",
    image: "/india/spiti.png",
    tagline: "Ancient monasteries in a cold desert",
    category: "Road Trips",
    rating: 4.8,
    fromPrice: 36000,
    bestMonths: "Jun – Sep",
  },
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    image: "/india/coorg.png",
    tagline: "Misty coffee hills & waterfalls",
    category: "Hill Stations",
    rating: 4.6,
    fromPrice: 16000,
    bestMonths: "Oct – Mar",
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    image: "/india/hampi.png",
    tagline: "Boulder-strewn ruins of an empire",
    category: "Spiritual",
    rating: 4.7,
    fromPrice: 15000,
    bestMonths: "Oct – Feb",
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    image: "/india/munnar.png",
    tagline: "Rolling tea gardens in the clouds",
    category: "Hill Stations",
    rating: 4.7,
    fromPrice: 17000,
    bestMonths: "Sep – May",
  },
]

export const exploreCategories = [
  "Hill Stations",
  "Beaches",
  "Road Trips",
  "Spiritual",
  "Wildlife",
  "Food",
  "Adventure",
  "Luxury",
  "Weekend Getaways",
  "Festival Tourism",
]

export type Trip = {
  id: string
  name: string
  state: string
  image: string
  dateRange: string
  daysAway: number
  travelers: number
  budget: number
  spent: number
  progress: number
  status: "Confirmed" | "Planning" | "Booked"
  weather: { temp: number; condition: string }
}

export const trips: Trip[] = [
  {
    id: "kerala-trip",
    name: "Kerala Backwaters",
    state: "Alleppey & Munnar",
    image: "/india/kerala.png",
    dateRange: "Apr 12 — Apr 18",
    daysAway: 12,
    travelers: 2,
    budget: 34000,
    spent: 21500,
    progress: 78,
    status: "Confirmed",
    weather: { temp: 31, condition: "Sunny" },
  },
  {
    id: "ladakh-trip",
    name: "Leh–Ladakh Circuit",
    state: "Ladakh",
    image: "/india/ladakh.png",
    dateRange: "Jun 05 — Jun 14",
    daysAway: 64,
    travelers: 4,
    budget: 62000,
    spent: 18000,
    progress: 40,
    status: "Booked",
    weather: { temp: 18, condition: "Clear" },
  },
  {
    id: "jaipur-trip",
    name: "Royal Rajasthan",
    state: "Jaipur & Udaipur",
    image: "/india/jaipur.png",
    dateRange: "Oct 22 — Oct 27",
    daysAway: 120,
    travelers: 3,
    budget: 40000,
    spent: 6000,
    progress: 18,
    status: "Planning",
    weather: { temp: 29, condition: "Pleasant" },
  },
]

export const quickStats = [
  { label: "Money Saved", value: "₹48,200", delta: "+18%", trend: "up" as const, hint: "with AI routing", icon: "piggy-bank" },
  { label: "Time Saved", value: "36 hrs", delta: "+12%", trend: "up" as const, hint: "planning time", icon: "clock" },
  { label: "Upcoming Trips", value: "3", delta: "+1", trend: "up" as const, hint: "next 90 days", icon: "plane" },
  { label: "States Visited", value: "14", delta: "+2", trend: "up" as const, hint: "of 28 states", icon: "map" },
]

export const spendSeries = [
  { month: "Jan", spend: 12000, budget: 16000 },
  { month: "Feb", spend: 9000, budget: 16000 },
  { month: "Mar", spend: 18000, budget: 20000 },
  { month: "Apr", spend: 24000, budget: 22000 },
  { month: "May", spend: 16000, budget: 22000 },
  { month: "Jun", spend: 31000, budget: 28000 },
  { month: "Jul", spend: 22000, budget: 28000 },
  { month: "Aug", spend: 27000, budget: 30000 },
  { month: "Sep", spend: 19000, budget: 26000 },
  { month: "Oct", spend: 34000, budget: 32000 },
  { month: "Nov", spend: 21000, budget: 26000 },
  { month: "Dec", spend: 29000, budget: 34000 },
]

export const budgetCategories = [
  { label: "Flights & Transport", amount: 22000, total: 30000, color: "var(--color-chart-1)" },
  { label: "Stays", amount: 16000, total: 22000, color: "var(--color-chart-2)" },
  { label: "Food & Dining", amount: 8400, total: 12000, color: "var(--color-chart-3)" },
  { label: "Experiences", amount: 5200, total: 9000, color: "var(--color-chart-4)" },
]

export const aiInsights = [
  { title: "Found a cheaper stay in Fort Kochi", detail: "A 4.7★ heritage villa is ₹2,300/night less than your current pick.", tag: "Savings", tone: "success" as const },
  { title: "Visit Munnar tea gardens before 8 AM", detail: "Beat the tour buses and catch the morning mist for the best photos.", tag: "Tip", tone: "violet" as const },
  { title: "Light rain expected on Day 3", detail: "Swap the backwater cruise to Day 4 — skies clear by afternoon.", tag: "Weather", tone: "warning" as const },
  { title: "Save ₹2,300 by changing your route", detail: "Fly into Kochi and exit from Trivandrum to cut backtracking.", tag: "Route", tone: "success" as const },
]

export const weather = {
  city: "Alleppey, Kerala",
  temp: 31,
  condition: "Partly Cloudy",
  aqi: 42,
  humidity: 74,
  wind: 12,
  bestTime: "6 AM – 10 AM",
  tip: "Carry light cottons and a compact umbrella — humid mornings, brief evening showers.",
  forecast: [
    { day: "Mon", icon: "sun", high: 32, low: 25 },
    { day: "Tue", icon: "cloud-sun", high: 31, low: 25 },
    { day: "Wed", icon: "cloud-rain", high: 29, low: 24 },
    { day: "Thu", icon: "cloud", high: 30, low: 24 },
    { day: "Fri", icon: "sun", high: 33, low: 26 },
  ],
}

export type Plan = {
  tier: "Budget" | "Balanced" | "Luxury"
  cost: number
  timeline: string
  hotel: string
  food: string
  experiences: string
  transport: string
  weather: string
  pros: string[]
  cons: string[]
  featured?: boolean
}

export const generatedPlans: Plan[] = [
  {
    tier: "Budget",
    cost: 28500,
    timeline: "6 days · 5 nights",
    hotel: "Homestays & 3★ lodges",
    food: "Local toddy shops & cafes",
    experiences: "Public ferry, village walks",
    transport: "State buses + shared cabs",
    weather: "Sunny, 29–32°C",
    pros: ["Most authentic & local", "Lowest cost per day", "Flexible itinerary"],
    cons: ["Longer transit times", "Fewer comforts"],
  },
  {
    tier: "Balanced",
    cost: 41000,
    timeline: "6 days · 5 nights",
    hotel: "4★ boutique + 1 houseboat night",
    food: "Curated local + fine dining mix",
    experiences: "Private backwater cruise, tea estate",
    transport: "Private cab with driver",
    weather: "Sunny, 29–32°C",
    pros: ["Best value for comfort", "Signature experiences included", "AI-optimized route"],
    cons: ["Books out fast in season"],
    featured: true,
  },
  {
    tier: "Luxury",
    cost: 78000,
    timeline: "6 days · 5 nights",
    hotel: "5★ resorts & premium houseboat",
    food: "Chef's table & private dining",
    experiences: "Seaplane, spa, private guide",
    transport: "Premium SUV + domestic flights",
    weather: "Sunny, 29–32°C",
    pros: ["Effortless & fully managed", "Premium stays throughout", "Priority everything"],
    cons: ["Highest spend"],
  },
]

export const testimonials = [
  { name: "Aarav Mehta", role: "Product Designer, Bengaluru", quote: "Planora planned my entire Spiti road trip in minutes. The budget estimate was within ₹800 of what I actually spent.", avatar: "/avatar.png" },
  { name: "Neha Sharma", role: "Founder, Mumbai", quote: "It feels like having a travel-expert co-pilot. The AI caught a cheaper flight route I'd never have found myself.", avatar: "/avatar.png" },
  { name: "Rohan Iyer", role: "Software Engineer, Pune", quote: "The weather intelligence saved our Kerala trip — it reshuffled our days around the rain automatically.", avatar: "/avatar.png" },
]

export const pricing = [
  { name: "Explorer", price: "Free", period: "forever", desc: "For casual trip planning", features: ["3 AI itineraries / month", "Budget estimates", "Weather intelligence", "Community destinations"], cta: "Start Free", featured: false },
  { name: "Voyager", price: "₹499", period: "/month", desc: "For frequent travelers", features: ["Unlimited AI itineraries", "Trip comparison engine", "Live expense tracking", "Hidden gems & AI tips", "Offline PDF export"], cta: "Start Free Trial", featured: true },
  { name: "Concierge", price: "₹1,499", period: "/month", desc: "For groups & families", features: ["Everything in Voyager", "Group planning & voting", "Priority AI support", "Custom packing assistant", "Dedicated trip manager"], cta: "Contact Sales", featured: false },
]

export const navSearchSuggestions = [
  "Weekend trip near Pune",
  "Best street food in Jaipur",
  "Plan Goa in August",
  "5-day Ladakh road trip",
]
