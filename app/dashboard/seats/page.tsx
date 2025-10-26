"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const seatGrid = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  occupied: Math.random() > 0.3,
}))

export default function SeatsPage() {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null)
  const occupiedCount = seatGrid.filter((s) => s.occupied).length

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Seat Management</h1>
          <p className="text-muted">Manage library seating arrangement</p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover text-white gap-2">
          <Plus className="w-4 h-4" />
          Add Seats
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Total Seats</p>
          <p className="text-3xl font-bold">60</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Occupied</p>
          <p className="text-3xl font-bold text-error">{occupiedCount}</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Available</p>
          <p className="text-3xl font-bold text-success">{60 - occupiedCount}</p>
        </Card>
      </div>

      {/* Seat Grid */}
      <Card className="bg-card border-border p-8">
        <h2 className="text-lg font-semibold mb-6">Seating Layout</h2>
        <div className="grid grid-cols-10 gap-3 max-w-2xl">
          {seatGrid.map((seat) => (
            <button
              key={seat.id}
              onClick={() => setSelectedSeat(seat.id)}
              className={`aspect-square rounded-lg font-medium text-sm transition-all ${
                seat.occupied
                  ? "bg-error/20 text-error border border-error/50 hover:bg-error/30"
                  : "bg-success/20 text-success border border-success/50 hover:bg-success/30"
              } ${selectedSeat === seat.id ? "ring-2 ring-primary" : ""}`}
            >
              {seat.id}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-8 pt-6 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-success/20 border border-success/50 rounded"></div>
            <span className="text-sm text-muted">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-error/20 border border-error/50 rounded"></div>
            <span className="text-sm text-muted">Occupied</span>
          </div>
        </div>
      </Card>

      {/* Seat Details */}
      {selectedSeat && (
        <Card className="bg-card border-border p-6">
          <h3 className="font-semibold mb-4">Seat {selectedSeat} Details</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted">Status</p>
              <p className="font-medium">{seatGrid[selectedSeat - 1].occupied ? "Occupied" : "Available"}</p>
            </div>
            <div className="flex gap-3 pt-4">
              <Button className="bg-primary hover:bg-primary-hover text-white">
                {seatGrid[selectedSeat - 1].occupied ? "Release Seat" : "Assign Seat"}
              </Button>
              <Button variant="outline" className="border-border bg-transparent">
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
