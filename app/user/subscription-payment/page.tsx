"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, ArrowLeft, Lock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface SubscriptionData {
  planId: string
  planName: string
  duration: string
  amount: number
  originalAmount: number
  discount: number
  clientSecret: string
}

function PaymentForm({ subscription }: { subscription: SubscriptionData }) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const { toast } = useToast()
  const [isProcessing, setIsProcessing] = useState(false)
  const [email, setEmail] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsProcessing(true)

    try {
      const cardElement = elements.getElement(CardElement)

      if (!cardElement) {
        throw new Error("Card element not found")
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(subscription.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            email: email,
          },
        },
      })

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message || "Failed to process payment",
          variant: "destructive",
        })
      } else if (paymentIntent?.status === "succeeded") {
        // Save subscription to localStorage
        localStorage.setItem(
          "userSubscription",
          JSON.stringify({
            planId: subscription.planId,
            planName: subscription.planName,
            duration: subscription.duration,
            amount: subscription.amount,
            startDate: new Date().toISOString(),
            isActive: true,
            paymentIntentId: paymentIntent.id,
          }),
        )

        // Clear pending subscription
        localStorage.removeItem("pendingSubscription")

        toast({
          title: "Success!",
          description: `Your ${subscription.planName} subscription is now active!`,
        })

        // Redirect to success page
        router.push("/user/subscription-success")
      }
    } catch (error) {
      console.error("Error:", error)
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="your@email.com"
        />
      </div>

      {/* Card Element */}
      <div>
        <label className="block text-sm font-medium mb-2">Card Details</label>
        <div className="p-4 border border-border rounded-lg bg-background">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#ffffff",
                  "::placeholder": {
                    color: "#6b7280",
                  },
                },
                invalid: {
                  color: "#ef4444",
                },
              },
            }}
          />
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
      >
        <Lock className="w-4 h-4" />
        {isProcessing ? "Processing..." : `Pay ₹${subscription.amount}`}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Your payment is secure and encrypted. We never store your card details.
      </p>
    </form>
  )
}

export default function SubscriptionPaymentPage() {
  const router = useRouter()
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const pendingSubscription = localStorage.getItem("pendingSubscription")
    if (pendingSubscription) {
      setSubscription(JSON.parse(pendingSubscription))
    } else {
      router.push("/user/pricing")
    }
    setIsLoading(false)
  }, [router])

  if (isLoading || !subscription) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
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
              <p className="text-xs sm:text-sm text-muted">Complete Payment</p>
            </div>
          </div>
          <Button onClick={() => router.back()} variant="outline" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Plan</p>
                  <p className="text-xl font-bold">{subscription.planName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Duration</p>
                  <p className="text-lg font-semibold">{subscription.duration}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subscription.originalAmount}</span>
                </div>
                {subscription.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                    <span>Discount ({subscription.discount}%)</span>
                    <span>-₹{subscription.originalAmount - subscription.amount}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">₹{subscription.amount}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Payment Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
            <Card className="p-6 border-2 border-border">
              <Elements stripe={stripePromise}>
                <PaymentForm subscription={subscription} />
              </Elements>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
