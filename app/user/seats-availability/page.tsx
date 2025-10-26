"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, ArrowLeft, Users } from "lucide-react"

interface Floor {
  floor: number
  totalSeats: number
  availableSeats: number
}

export default function SeatsAvailabilityPage() {
  const router = useRouter()
  const [floors, setFloors] = useState<Floor[]>([])

  useEffect(() => {
    // Get seat data from localStorage
    const savedSeats = localStorage.getItem("allSeats")
    let allSeats = []

    if (savedSeats) {
      allSeats = JSON.parse(savedSeats)
    } else {
      // Create default seats
      for (let floor = 1; floor <= 3; floor++) {
        for (let i = 1; i <= 12; i++) {
          allSeats.push({
            id: `${floor}-${i}`,
            number: `${floor}${String(i).padStart(2, "0")}`,
            floor,
            status: "available",
          })
        }
      }
      localStorage.setItem("allSeats", JSON.stringify(allSeats))
    }

    // Calculate available seats per floor
    const floorData: Floor[] = []
    for (let floor = 1; floor <= 3; floor++) {
      const floorSeats = allSeats.filter((s: any) => s.floor === floor)
      const availableSeats = floorSeats.filter((s: any) => s.status === "available").length
      floorData.push({
        floor,
        totalSeats: floorSeats.length,
        availableSeats,
      })
    }
    setFloors(floorData)
  }, [])

  const handleSelectFloor = (floor: number) => {
    sessionStorage.setItem("selectedFloor", floor.toString())
    router.push("/user/select-seat")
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
            <h1 className="text-lg sm:text-xl font-bold">Available Seats</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Choose Your Floor</h2>
          <p className="text-muted-foreground text-lg">Select a floor to view available seats</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {floors.map((floor) => (
            <Card
              key={floor.floor}
              className="p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
              onClick={() => handleSelectFloor(floor.floor)}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                    Floor {floor.floor}
                  </p>
                  <p className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {floor.availableSeats}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 font-medium">
                    of {floor.totalSeats} seats available
                  </p>
                </div>
                <div className="w-14 h-14 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-all">
                  <Users className="w-7 h-7 text-primary" />
                </div>
              </div>

              <div className="w-full h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white font-semibold">
                View Seats
              </Button>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
