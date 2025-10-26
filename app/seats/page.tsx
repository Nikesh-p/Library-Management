"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, X, Filter, Clock, User, Menu } from "lucide-react"
import Link from "next/link"

interface Seat {
  id: string
  seatNumber: number
  floor: number
  status: "available" | "occupied" | "reserved" | "maintenance"
  reservedBy?: string
  reservedUntil?: string
}

const generateSeats = (): Seat[] => {
  const seats: Seat[] = []
  for (let floor = 1; floor <= 4; floor++) {
    for (let i = 1; i <= 20; i++) {
      const seatId = `F${floor}-S${i}`
      const statuses: Array<"available" | "occupied" | "reserved" | "maintenance"> = [
        "available",
        "occupied",
        "reserved",
        "maintenance",
      ]
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
      seats.push({
        id: seatId,
        seatNumber: i,
        floor,
        status: randomStatus,
        reservedBy: randomStatus === "reserved" ? "John Doe" : undefined,
        reservedUntil: randomStatus === "reserved" ? "2:30 PM" : undefined,
      })
    }
  }
  return seats
}

export default function SeatsPage() {
  const [seats, setSeats] = useState<Seat[]>(generateSeats())
  const [selectedFloor, setSelectedFloor] = useState(1)
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null)
  const [showReservationModal, setShowReservationModal] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [reservationData, setReservationData] = useState({
    memberName: "",
    duration: "1",
  })

  const floorSeats = seats.filter((s) => s.floor === selectedFloor)
  const seatsPerRow = 5

  const stats = [
    {
      label: "Total Seats",
      value: seats.length,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Available",
      value: seats.filter((s) => s.status === "available").length,
      color: "from-green-500 to-green-600",
    },
    {
      label: "Occupied",
      value: seats.filter((s) => s.status === "occupied").length,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Reserved",
      value: seats.filter((s) => s.status === "reserved").length,
      color: "from-amber-500 to-amber-600",
    },
  ]

  const handleReserveSeat = () => {
    if (selectedSeat && reservationData.memberName) {
      setSeats(
        seats.map((s) =>
          s.id === selectedSeat.id
            ? {
                ...s,
                status: "reserved",
                reservedBy: reservationData.memberName,
                reservedUntil: `${Number.parseInt(reservationData.duration)} hour(s)`,
              }
            : s,
        ),
      )
      setShowReservationModal(false)
      setSelectedSeat(null)
      setReservationData({ memberName: "", duration: "1" })
    }
  }

  const handleReleaseSeat = (seatId: string) => {
    setSeats(
      seats.map((s) =>
        s.id === seatId ? { ...s, status: "available", reservedBy: undefined, reservedUntil: undefined } : s,
      ),
    )
    setSelectedSeat(null)
  }

  const getSeatColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500 hover:bg-green-600"
      case "occupied":
        return "bg-purple-500 hover:bg-purple-600"
      case "reserved":
        return "bg-amber-500 hover:bg-amber-600"
      case "maintenance":
        return "bg-gray-500 hover:bg-gray-600"
      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <aside
        className={`${
          sidebarOpen ? "w-full md:w-64" : "hidden md:flex md:w-64"
        } bg-card border-b md:border-b-0 md:border-r border-border flex flex-col fixed md:relative z-40 h-screen md:h-auto`}
      >
        <div className="p-4 md:p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">LibraryHub</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-1 hover:bg-background rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Books", href: "/books" },
            { label: "Seats", href: "/seats" },
            { label: "Members", href: "/members" },
            { label: "Billing", href: "/billing" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-colors ${
                item.href === "/seats" ? "bg-primary text-primary-foreground" : "hover:bg-background"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto w-full">
        <header className="bg-card border-b border-border p-4 sm:p-6 sticky top-0 z-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold">Seat Management</h1>
            <p className="text-muted-foreground text-sm sm:text-base">Manage library seating and reservations</p>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-3 sm:p-6 border-border bg-card hover:shadow-lg transition-shadow">
                <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-2">
                  <div>
                    <p className="text-muted-foreground text-xs sm:text-sm font-medium">{stat.label}</p>
                    <p className="text-xl sm:text-3xl font-bold mt-1 sm:mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${stat.color} hidden sm:block`}>
                    <Filter className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Floor Selection */}
          <Card className="p-4 sm:p-6 border-border bg-card">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Select Floor</h2>
            <div className="flex gap-2 sm:gap-3 flex-wrap">
              {[1, 2, 3, 4].map((floor) => (
                <button
                  key={floor}
                  onClick={() => setSelectedFloor(floor)}
                  className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base ${
                    selectedFloor === floor
                      ? "bg-primary text-primary-foreground"
                      : "bg-background hover:bg-background/80 border border-border"
                  }`}
                >
                  Floor {floor}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-8 border-border bg-card">
            <h2 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Floor {selectedFloor} - Seat Map</h2>
            <div className="grid gap-2 sm:gap-4 overflow-x-auto pb-4">
              {Array.from({ length: Math.ceil(floorSeats.length / seatsPerRow) }).map((_, rowIdx) => (
                <div key={rowIdx} className="flex gap-2 sm:gap-4 justify-center">
                  {floorSeats.slice(rowIdx * seatsPerRow, (rowIdx + 1) * seatsPerRow).map((seat) => (
                    <button
                      key={seat.id}
                      onClick={() => {
                        setSelectedSeat(seat)
                        if (seat.status === "available") {
                          setShowReservationModal(true)
                        }
                      }}
                      disabled={seat.status === "maintenance"}
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg font-semibold text-white transition-all transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 text-xs sm:text-base ${getSeatColor(
                        seat.status,
                      )}`}
                      title={`${seat.id} - ${seat.status}`}
                    >
                      {seat.seatNumber}
                    </button>
                  ))}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border">
              <p className="text-xs sm:text-sm font-medium mb-3">Legend:</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { status: "available", label: "Available", color: "bg-green-500" },
                  { status: "occupied", label: "Occupied", color: "bg-purple-500" },
                  { status: "reserved", label: "Reserved", color: "bg-amber-500" },
                  { status: "maintenance", label: "Maintenance", color: "bg-gray-500" },
                ].map((item) => (
                  <div key={item.status} className="flex items-center gap-2">
                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${item.color}`}></div>
                    <span className="text-xs sm:text-sm text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Seat Details */}
          {selectedSeat && (
            <Card className="p-4 sm:p-6 border-border bg-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">Seat Details</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-1">{selectedSeat.id}</p>
                </div>
                <button
                  onClick={() => setSelectedSeat(null)}
                  className="p-1 hover:bg-background rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                  <span className="text-sm font-medium">Status</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      selectedSeat.status === "available"
                        ? "bg-green-100 text-green-800"
                        : selectedSeat.status === "occupied"
                          ? "bg-purple-100 text-purple-800"
                          : selectedSeat.status === "reserved"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {selectedSeat.status}
                  </span>
                </div>

                {selectedSeat.reservedBy && (
                  <>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Reserved By</span>
                      </div>
                      <span className="text-sm">{selectedSeat.reservedBy}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Reserved Until</span>
                      </div>
                      <span className="text-sm">{selectedSeat.reservedUntil}</span>
                    </div>
                  </>
                )}

                {selectedSeat.status === "reserved" && (
                  <Button
                    onClick={() => handleReleaseSeat(selectedSeat.id)}
                    className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  >
                    Release Seat
                  </Button>
                )}
              </div>
            </Card>
          )}
        </div>
      </main>

      {showReservationModal && selectedSeat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md border-border bg-card max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
              <h2 className="text-lg sm:text-xl font-bold">Reserve Seat {selectedSeat.id}</h2>
              <button
                onClick={() => {
                  setShowReservationModal(false)
                  setReservationData({ memberName: "", duration: "1" })
                }}
                className="p-1 hover:bg-background rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Member Name</label>
                <Input
                  type="text"
                  value={reservationData.memberName}
                  onChange={(e) => setReservationData({ ...reservationData, memberName: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="Enter member name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Duration (hours)</label>
                <select
                  value={reservationData.duration}
                  onChange={(e) => setReservationData({ ...reservationData, duration: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-base sm:text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((hour) => (
                    <option key={hour} value={hour}>
                      {hour} hour{hour > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-border flex gap-3 sticky bottom-0 bg-card">
              <Button
                onClick={() => {
                  setShowReservationModal(false)
                  setReservationData({ memberName: "", duration: "1" })
                }}
                variant="outline"
                className="flex-1 border-border"
              >
                Cancel
              </Button>
              <Button
                onClick={handleReserveSeat}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                Reserve Seat
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
