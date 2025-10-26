"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, ArrowLeft, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Seat {
  id: string
  number: string
  floor: number
  status: "available" | "occupied" | "reserved"
}

export default function SelectSeatPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedFloor, setSelectedFloor] = useState(1)
  const [seats, setSeats] = useState<Seat[]>([])
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null)

  useEffect(() => {
    // Get selected floor from sessionStorage
    const floor = sessionStorage.getItem("selectedFloor")
    if (floor) {
      setSelectedFloor(Number(floor))
    }

    // Load seats from localStorage
    const savedSeats = localStorage.getItem("allSeats")
    if (savedSeats) {
      const allSeats = JSON.parse(savedSeats)
      const floorSeats = allSeats.filter((s: Seat) => s.floor === Number(floor || 1))
      setSeats(floorSeats)
    }
  }, [])

  const handleSeatSelect = (seat: Seat) => {
    if (seat.status === "available") {
      setSelectedSeat(seat)
    }
  }

  const handleNext = () => {
    if (!selectedSeat) {
      toast({
        title: "Error",
        description: "Please select a seat",
        variant: "destructive",
      })
      return
    }

    // Store selected seat in sessionStorage
    sessionStorage.setItem("selectedSeat", JSON.stringify(selectedSeat))
    router.push("/user/select-duration")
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
            <h1 className="text-lg sm:text-xl font-bold">Select a Seat</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-border bg-card/50">
              <h2 className="text-2xl font-bold mb-6">Floor {selectedFloor} - Select Your Seat</h2>

              {/* Seat Grid */}
              <div className="mb-8">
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

          {/* Seat Details */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 sticky top-24 shadow-lg">
              <h3 className="text-lg font-bold mb-6 text-foreground">Selected Seat</h3>

              {selectedSeat ? (
                <div className="mb-6 p-5 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border-2 border-primary/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                    Seat Number
                  </p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {selectedSeat.number}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 font-medium">Floor {selectedSeat.floor}</p>
                </div>
              ) : (
                <div className="mb-6 p-5 bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/30">
                  <p className="text-sm text-muted-foreground text-center font-medium">Select a seat to continue</p>
                </div>
              )}

              <Button
                onClick={handleNext}
                disabled={!selectedSeat}
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/40 text-white font-semibold py-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Continue to Duration
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4 font-medium">Step 2 of 4</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
