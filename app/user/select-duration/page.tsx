"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, ArrowLeft, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface DurationPlan {
  id: string
  name: string
  duration: string
  months: number
  originalPrice: number
  discountPercent: number
  finalPrice: number
}

export default function SelectDurationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null)
  const [selectedSeat, setSelectedSeat] = useState<any>(null)

  const plans: DurationPlan[] = [
    {
      id: "monthly",
      name: "Monthly",
      duration: "1 Month",
      months: 1,
      originalPrice: 500,
      discountPercent: 0,
      finalPrice: 500,
    },
    {
      id: "half-yearly",
      name: "Half-Yearly",
      duration: "6 Months",
      months: 6,
      originalPrice: 3000,
      discountPercent: 10,
      finalPrice: 2700,
    },
    {
      id: "yearly",
      name: "Yearly",
      duration: "12 Months",
      months: 12,
      originalPrice: 6000,
      discountPercent: 20,
      finalPrice: 4800,
    },
  ]

  useEffect(() => {
    // Get selected seat from sessionStorage
    const seat = sessionStorage.getItem("selectedSeat")
    if (seat) {
      setSelectedSeat(JSON.parse(seat))
    }
  }, [])

  const handleNext = () => {
    if (!selectedDuration) {
      toast({
        title: "Error",
        description: "Please select a duration",
        variant: "destructive",
      })
      return
    }

    // Store selected duration in sessionStorage
    const selectedPlan = plans.find((p) => p.id === selectedDuration)
    sessionStorage.setItem("selectedDuration", JSON.stringify(selectedPlan))
    router.push("/user/select-time")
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
            <h1 className="text-lg sm:text-xl font-bold">Select Duration</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Choose Your Plan</h2>
          <p className="text-muted-foreground text-lg">Select a subscription duration for seat access</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              onClick={() => setSelectedDuration(plan.id)}
              className={`p-8 border-2 transition-all cursor-pointer relative overflow-hidden group ${
                selectedDuration === plan.id
                  ? "border-primary/60 bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg shadow-primary/30"
                  : "border-primary/20 bg-card/50 hover:border-primary/40 hover:shadow-md"
              }`}
            >
              {plan.discountPercent > 0 && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-accent to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  Save {plan.discountPercent}%
                </div>
              )}

              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                    {plan.name}
                  </p>
                  <p className="text-3xl font-bold text-foreground">{plan.duration}</p>
                </div>
                {selectedDuration === plan.id && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div className="mb-6 space-y-2">
                {plan.discountPercent > 0 && (
                  <p className="text-sm text-muted-foreground line-through">₹{plan.originalPrice}</p>
                )}
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ₹{plan.finalPrice}
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  ₹{Math.round(plan.finalPrice / plan.months)}/month
                </p>
              </div>

              <div className="w-full h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <Button
                className={`w-full font-semibold transition-all ${
                  selectedDuration === plan.id
                    ? "bg-gradient-to-r from-primary to-secondary text-white"
                    : "bg-primary/10 text-primary hover:bg-primary/20"
                }`}
              >
                {selectedDuration === plan.id ? "Selected" : "Select"}
              </Button>
            </Card>
          ))}
        </div>

        {/* Summary */}
        {selectedSeat && selectedDuration && (
          <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Seat</p>
                <p className="text-2xl font-bold text-primary">{selectedSeat.number}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Floor</p>
                <p className="text-2xl font-bold text-secondary">{selectedSeat.floor}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Duration</p>
                <p className="text-2xl font-bold text-accent">
                  {plans.find((p) => p.id === selectedDuration)?.duration}
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="flex justify-between mt-8">
          <Button onClick={() => router.back()} variant="outline" className="px-8">
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!selectedDuration}
            className="px-8 bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg text-white font-semibold disabled:opacity-50"
          >
            Continue to Time
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4 font-medium">Step 3 of 4</p>
      </main>
    </div>
  )
}
