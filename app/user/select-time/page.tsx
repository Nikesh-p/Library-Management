"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { BookOpen, ArrowLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function SelectTimePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [bookingDate, setBookingDate] = useState("")
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("11:00")
  const [selectedSeat, setSelectedSeat] = useState<any>(null)
  const [selectedDuration, setSelectedDuration] = useState<any>(null)

  useEffect(() => {
    // Get data from sessionStorage
    const seat = sessionStorage.getItem("selectedSeat")
    const duration = sessionStorage.getItem("selectedDuration")

    if (seat) setSelectedSeat(JSON.parse(seat))
    if (duration) setSelectedDuration(JSON.parse(duration))

    // Set today's date as default
    const today = new Date().toISOString().split("T")[0]
    setBookingDate(today)
  }, [])

  const handleBookNow = async () => {
    if (!bookingDate || !startTime || !endTime) {
      toast({
        title: "Error",
        description: "Please fill in all time details",
        variant: "destructive",
      })
      return
    }

    // Store complete booking details in sessionStorage for payment page
    const bookingDetails = {
      seatNumber: selectedSeat.number,
      floor: selectedSeat.floor,
      seatId: selectedSeat.id,
      bookingDate,
      startTime,
      endTime,
      duration: selectedDuration.duration,
      durationMonths: selectedDuration.months,
      planName: selectedDuration.name,
      amount: selectedDuration.finalPrice,
    }
    sessionStorage.setItem("pendingBooking", JSON.stringify(bookingDetails))

    // Redirect to payment page
    router.push("/user/subscription-payment")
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
            <h1 className="text-lg sm:text-xl font-bold">Select Time</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Time Selection */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-border bg-card/50">
              <h2 className="text-2xl font-bold mb-6">Select Booking Time</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-foreground">Booking Date</label>
                  <Input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30 py-3"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-foreground">Start Time</label>
                    <Input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30 py-3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-3 text-foreground">End Time</label>
                    <Input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="bg-background border-2 border-primary/20 focus:border-primary/60 focus:ring-primary/30 py-3"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 sticky top-24 shadow-lg">
              <h3 className="text-lg font-bold mb-6 text-foreground">Booking Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border-2 border-primary/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">Seat</p>
                  <p className="text-3xl font-bold text-primary">{selectedSeat?.number}</p>
                </div>

                <div className="p-4 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-lg border-2 border-secondary/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">Plan</p>
                  <p className="text-2xl font-bold text-secondary">{selectedDuration?.duration}</p>
                  <p className="text-sm text-muted-foreground mt-1">₹{selectedDuration?.finalPrice}</p>
                </div>

                <div className="p-4 bg-gradient-to-br from-accent/10 to-orange-500/10 rounded-lg border-2 border-accent/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">
                    Date & Time
                  </p>
                  <p className="text-sm font-semibold text-foreground">{bookingDate}</p>
                  <p className="text-sm text-muted-foreground">
                    {startTime} - {endTime}
                  </p>
                </div>
              </div>

              <Button
                onClick={handleBookNow}
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/40 text-white font-semibold py-3 transition-all"
              >
                Proceed to Payment
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4 font-medium">Step 4 of 4 - Secure Payment</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
