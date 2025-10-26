"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, Home, Calendar } from "lucide-react"

export default function PaymentSuccessPage() {
  const router = useRouter()

  useEffect(() => {
    // Auto redirect after 5 seconds
    const timer = setTimeout(() => {
      router.push("/user/dashboard")
    }, 5000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8 border-2 border-primary/30 bg-card/50 backdrop-blur-sm text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2 gradient-text">Payment Successful!</h1>
        <p className="text-muted-foreground mb-8">Your seat has been booked successfully</p>

        <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-6 mb-8 space-y-3 text-left">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Booking Confirmed</p>
              <p className="font-semibold">Your seat is now reserved</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => router.push("/user/dashboard")}
            className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg text-white font-semibold py-3"
          >
            <Home className="w-4 h-4 mr-2" />
            Go to Dashboard
          </Button>
          <p className="text-xs text-muted-foreground">Redirecting in 5 seconds...</p>
        </div>
      </Card>
    </div>
  )
}
