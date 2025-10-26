"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, CreditCard, Lock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface BookingDetails {
  seatNumber: string
  floor: number
  seatId: string
  bookingDate: string
  startTime: string
  endTime: string
  amount: number
}

function PaymentForm({ bookingDetails }: { bookingDetails: BookingDetails }) {
  const router = useRouter()
  const { toast } = useToast()
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      toast({
        title: "Error",
        description: "Payment system not loaded",
        variant: "destructive",
      })
      return
    }

    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Create payment intent
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: bookingDetails.amount,
          email,
          bookingDetails,
        }),
      })

      const { clientSecret } = await response.json()

      // Confirm payment
      const cardElement = elements.getElement(CardElement)
      if (!cardElement) {
        throw new Error("Card element not found")
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: { email },
        },
      })

      if (result.error) {
        toast({
          title: "Payment Failed",
          description: result.error.message,
          variant: "destructive",
        })
        setIsLoading(false)
      } else if (result.paymentIntent?.status === "succeeded") {
        // Payment successful - now book the seat
        const allSeats = JSON.parse(localStorage.getItem("allSeats") || "[]")
        const updatedSeats = allSeats.map((s: any) =>
          s.id === bookingDetails.seatId ? { ...s, status: "occupied" } : s,
        )
        localStorage.setItem("allSeats", JSON.stringify(updatedSeats))

        // Save booking
        const newBooking = {
          id: `BOOK-${Date.now()}`,
          seatNumber: bookingDetails.seatNumber,
          floor: bookingDetails.floor,
          bookingDate: bookingDetails.bookingDate,
          startTime: bookingDetails.startTime,
          endTime: bookingDetails.endTime,
          status: "active",
          paymentId: result.paymentIntent.id,
        }

        const userBookings = JSON.parse(localStorage.getItem("userBookings") || "[]")
        userBookings.push(newBooking)
        localStorage.setItem("userBookings", JSON.stringify(userBookings))

        // Clear pending booking
        sessionStorage.removeItem("pendingBooking")

        toast({
          title: "Payment Successful! ✓",
          description: `Seat ${bookingDetails.seatNumber} booked successfully`,
        })

        // Redirect to success page
        setTimeout(() => {
          router.push("/user/payment-success")
        }, 1500)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred during payment",
        variant: "destructive",
      })
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handlePayment} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2">Email</label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="bg-background border-2 border-primary/20 focus:border-primary/60"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Card Details</label>
        <div className="p-4 border-2 border-primary/20 rounded-lg bg-background">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "var(--foreground)",
                  "::placeholder": {
                    color: "var(--muted-foreground)",
                  },
                },
              },
            }}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/40 text-white font-semibold py-3 disabled:opacity-50"
      >
        {isLoading ? "Processing..." : `Pay $${(bookingDetails.amount / 100).toFixed(2)}`}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Lock className="w-4 h-4" />
        <span>Your payment is secure and encrypted</span>
      </div>
    </form>
  )
}

export default function PaymentPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null)

  useEffect(() => {
    const pending = sessionStorage.getItem("pendingBooking")
    if (!pending) {
      toast({
        title: "Error",
        description: "No booking details found",
        variant: "destructive",
      })
      router.push("/user/book-seat")
      return
    }
    setBookingDetails(JSON.parse(pending))
  }, [router, toast])

  if (!bookingDetails) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin">Loading...</div>
      </div>
    )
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
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl font-bold">Payment</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Booking Summary */}
          <div className="md:col-span-1">
            <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 sticky top-24">
              <h3 className="text-lg font-bold mb-6">Booking Summary</h3>

              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border-2 border-primary/30">
                  <p className="text-xs text-muted-foreground font-semibold uppercase mb-2">Seat Number</p>
                  <p className="text-3xl font-bold gradient-text">{bookingDetails.seatNumber}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Floor:</span>
                    <span className="font-semibold">{bookingDetails.floor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="font-semibold">{bookingDetails.bookingDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="font-semibold">
                      {bookingDetails.startTime} - {bookingDetails.endTime}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total:</span>
                    <span className="text-2xl font-bold gradient-text">
                      ${(bookingDetails.amount / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="md:col-span-2">
            <Card className="p-6 sm:p-8 border-border bg-card/50">
              <h2 className="text-xl font-bold mb-6">Enter Payment Details</h2>
              <Elements stripe={stripePromise}>
                <PaymentForm bookingDetails={bookingDetails} />
              </Elements>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
