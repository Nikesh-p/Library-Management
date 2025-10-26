"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { BookOpen, ArrowLeft, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Seat {
  id: string
  number: string
  floor: number
  status: "available" | "occupied" | "reserved"
}

export default function BookSeatPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedFloor, setSelectedFloor] = useState(1)
  const [seats, setSeats] = useState<Seat[]>([])
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null)
  const [bookingDate, setBookingDate] = useState("")
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("11:00")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Initialize seats from localStorage or create default seats
    const savedSeats = localStorage.getItem("allSeats")
    if (savedSeats) {
      const allSeats = JSON.parse(savedSeats)
      const floorSeats = allSeats.filter((s: Seat) => s.floor === selectedFloor)
      setSeats(floorSeats)
    } else {
      // Create default seats
      const defaultSeats: Seat[] = []
      for (let floor = 1; floor <= 3; floor++) {
        for (let i = 1; i <= 12; i++) {
          defaultSeats.push({
            id: `${floor}-${i}`,
            number: `${floor}${String(i).padStart(2, "0")}`,
            floor,
            status: "available",
          })
        }
      }
      localStorage.setItem("allSeats", JSON.stringify(defaultSeats))
      const floorSeats = defaultSeats.filter((s) => s.floor === selectedFloor)
      setSeats(floorSeats)
    }

    // Set today's date as default
    const today = new Date().toISOString().split("T")[0]
    setBookingDate(today)
  }, [selectedFloor])

  const handleSeatSelect = (seat: Seat) => {
    if (seat.status === "available") {
      setSelectedSeat(seat)
    }
  }

  const handleBooking = async () => {
    if (!selectedSeat || !bookingDate) {
      toast({
        title: "Error",
        description: "Please select a seat and date",
        variant: "destructive",
      })
      return
    }

    // Store booking details in sessionStorage for payment page
    const bookingDetails = {
      seatNumber: selectedSeat.number,
      floor: selectedSeat.floor,
      seatId: selectedSeat.id,
      bookingDate,
      startTime,
      endTime,
      amount: 500, // $5.00 in cents
    }
    sessionStorage.setItem("pendingBooking", JSON.stringify(bookingDetails))

    // Redirect to payment page
    router.push("/user/payment")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button onClick={() => router.back()} variant="ghost" size="icon" className="mr-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl font-bold">Book a Seat</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-border bg-card/50">
              <h2 className="text-xl font-bold mb-6">Select a Seat</h2>

              {/* Floor Selection */}
              <div className="mb-8">
                <p className="text-sm font-medium mb-3">Floor</p>
                <div className="flex gap-3 flex-wrap">
                  {[1, 2, 3].map((floor) => (
                    <Button
                      key={floor}
                      onClick={() => setSelectedFloor(floor)}
                      variant={selectedFloor === floor ? "default" : "outline"}
                      className="flex-1 sm:flex-none"
                    >
                      Floor {floor}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Seat Grid */}
              <div className="mb-6">
                <p className="text-sm font-semibold mb-4 text-foreground">Available Seats</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {seats.map((seat) => (
                    <button
                      key={seat.id}
                      onClick={() => handleSeatSelect(seat)}
                      disabled={seat.status !== "available"}
                      className={`aspect-square rounded-lg font-bold text-sm transition-all duration-200 relative shadow-sm ${
                        seat.status === "available"
                          ? selectedSeat?.id === seat.id
                            ? "bg-gradient-to-br from-primary to-secondary text-white ring-2 ring-primary/50 shadow-lg shadow-primary/30 scale-105"
                            : "bg-white dark:bg-card border-2 border-primary/30 hover:border-primary/60 hover:shadow-md cursor-pointer text-foreground"
                          : "bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400 cursor-not-allowed opacity-50 border-2 border-red-200 dark:border-red-900/50"
                      }`}
                    >
                      {seat.number}
                      {selectedSeat?.id === seat.id && <Check className="w-4 h-4 absolute top-1 right-1" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-white dark:bg-card border-2 border-primary/30 rounded"></div>
                  <span className="font-medium">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-red-100 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-900/50 rounded"></div>
                  <span className="font-medium">Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-gradient-to-br from-primary to-secondary rounded"></div>
                  <span className="font-medium">Selected</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Details */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 sticky top-24 shadow-lg">
              <h3 className="text-lg font-bold mb-6 text-foreground">Booking Details</h3>

              {selectedSeat && (
                <div className="mb-6 p-5 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border-2 border-primary/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                    Selected Seat
                  </p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {selectedSeat.number}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 font-medium">Floor {selectedSeat.floor}</p>
                </div>
              )}

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">Date</label>
                  <Input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">Start Time</label>
                  <Input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">End Time</label>
                  <Input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30"
                  />
                </div>
              </div>

              <Button
                onClick={handleBooking}
                disabled={!selectedSeat || isLoading}
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/40 text-white font-semibold py-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? "Booking..." : "Confirm Booking"}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4 font-medium">
                You will receive a confirmation notification
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
