"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, LogOut, Calendar, MapPin, Clock, CreditCard } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Booking {
  id: string
  seatNumber: string
  floor: number
  bookingDate: string
  startTime: string
  endTime: string
  status: "active" | "completed" | "cancelled"
}

interface Subscription {
  planId: string
  planName: string
  duration: string
  amount: number
  startDate: string
  isActive: boolean
}

export default function UserDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [stats, setStats] = useState({
    activeBookings: 0,
    totalBookings: 0,
    hoursBooked: 0,
  })

  useEffect(() => {
    // Load subscription from localStorage
    const savedSubscription = localStorage.getItem("userSubscription")
    if (savedSubscription) {
      setSubscription(JSON.parse(savedSubscription))
    }

    // Load bookings from localStorage
    const savedBookings = localStorage.getItem("userBookings")
    if (savedBookings) {
      const parsedBookings = JSON.parse(savedBookings)
      setBookings(parsedBookings)

      const active = parsedBookings.filter((b: Booking) => b.status === "active").length
      const total = parsedBookings.length
      const hours = parsedBookings.reduce((acc: number, b: Booking) => {
        const start = Number.parseInt(b.startTime.split(":")[0])
        const end = Number.parseInt(b.endTime.split(":")[0])
        return acc + (end - start)
      }, 0)

      setStats({
        activeBookings: active,
        totalBookings: total,
        hoursBooked: hours,
      })
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("userLoggedIn")
    localStorage.removeItem("userSubscription")
    router.push("/")
  }

  const handleBookSeat = () => {
    router.push("/user/seats-availability")
  }

  const handleManageSubscription = () => {
    router.push("/user/pricing")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">LibraryHub</h1>
              <p className="text-xs sm:text-sm text-muted">User Portal</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back!</h2>
          <p className="text-muted">Book your study seat and manage your reservations</p>
        </div>

        {/* Subscription Status Card */}
        {subscription && (
          <Card
            className={`p-6 mb-8 border-2 ${subscription.isActive ? "border-green-500/30 bg-gradient-to-br from-green-500/5 to-transparent" : "border-red-500/30 bg-gradient-to-br from-red-500/5 to-transparent"}`}
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <CreditCard className={`w-6 h-6 ${subscription.isActive ? "text-green-500" : "text-red-500"}`} />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Current Plan</p>
                  <p className="text-lg font-bold">
                    {subscription.planName} - {subscription.duration}
                  </p>
                </div>
              </div>
              <Button onClick={handleManageSubscription} variant="outline" size="sm">
                Manage Plan
              </Button>
            </div>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent hover:border-primary/40 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Active Bookings</p>
                <p className="text-4xl font-bold text-primary">{stats.activeBookings}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent hover:border-secondary/40 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Total Bookings</p>
                <p className="text-4xl font-bold text-secondary">{stats.totalBookings}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-transparent hover:border-accent/40 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Hours Booked</p>
                <p className="text-4xl font-bold text-accent">{stats.hoursBooked}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>
        </div>

        {/* Action Button */}
        <div className="mb-8">
          <Button
            onClick={handleBookSeat}
            className="w-full sm:w-auto bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/30 text-white font-semibold py-3 px-8 rounded-lg transition-all"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Book a Seat Now
          </Button>
        </div>

        {/* Active Bookings */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Your Bookings</h3>
          {bookings.length === 0 ? (
            <Card className="p-12 text-center border-2 border-dashed border-primary/30 bg-primary/5">
              <Calendar className="w-16 h-16 text-primary/40 mx-auto mb-4" />
              <p className="text-lg text-muted-foreground mb-4 font-medium">No bookings yet</p>
              <Button onClick={handleBookSeat} className="mx-auto bg-primary hover:bg-primary/90 text-white">
                Book Your First Seat
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookings.map((booking) => (
                <Card
                  key={booking.id}
                  className="p-5 border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Seat</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {booking.seatNumber}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === "active"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : booking.status === "completed"
                            ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                            : "bg-red-500/20 text-red-700 dark:text-red-400"
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Floor:</span> {booking.floor}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Date:</span> {booking.bookingDate}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Time:</span> {booking.startTime} -{" "}
                      {booking.endTime}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
