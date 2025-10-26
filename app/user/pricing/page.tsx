"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, Check, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Plan {
  id: string
  name: string
  duration: string
  originalPrice: number
  discountedPrice: number
  discount: number
  features: string[]
  popular?: boolean
}

const plans: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    duration: "1 Month",
    originalPrice: 500,
    discountedPrice: 500,
    discount: 0,
    features: [
      "Unlimited seat bookings",
      "Priority support",
      "Access to all floors",
      "Booking history",
      "Cancel anytime",
    ],
  },
  {
    id: "half-yearly",
    name: "Half-Yearly",
    duration: "6 Months",
    originalPrice: 3000,
    discountedPrice: 2700,
    discount: 10,
    features: [
      "Unlimited seat bookings",
      "Priority support",
      "Access to all floors",
      "Booking history",
      "10% discount",
      "Cancel anytime",
    ],
    popular: true,
  },
  {
    id: "yearly",
    name: "Yearly",
    duration: "12 Months",
    originalPrice: 6000,
    discountedPrice: 4800,
    discount: 20,
    features: [
      "Unlimited seat bookings",
      "Priority support",
      "Access to all floors",
      "Booking history",
      "20% discount",
      "Free premium features",
      "Cancel anytime",
    ],
  },
]

export default function PricingPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSelectPlan = async (plan: Plan) => {
    setSelectedPlan(plan.id)
    setIsLoading(true)

    try {
      // Create payment intent
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: Math.round(plan.discountedPrice * 100), // Convert to cents
          planId: plan.id,
          planName: plan.name,
          duration: plan.duration,
        }),
      })

      const data = await response.json()

      if (data.clientSecret) {
        // Store plan details in localStorage for payment page
        localStorage.setItem(
          "pendingSubscription",
          JSON.stringify({
            planId: plan.id,
            planName: plan.name,
            duration: plan.duration,
            amount: plan.discountedPrice,
            originalAmount: plan.originalPrice,
            discount: plan.discount,
            clientSecret: data.clientSecret,
          }),
        )

        // Redirect to payment page
        router.push("/user/subscription-payment")
      } else {
        toast({
          title: "Error",
          description: "Failed to create payment. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error:", error)
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
      setSelectedPlan(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold">LibraryHub</h1>
            <p className="text-xs sm:text-sm text-muted">Choose Your Plan</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the perfect subscription plan to start booking your study seats today
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-2 border-primary shadow-2xl shadow-primary/20 scale-105 md:scale-100 lg:scale-105"
                  : "border-2 border-border hover:border-primary/50"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.duration}</p>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-primary">₹{plan.discountedPrice}</span>
                  {plan.discount > 0 && (
                    <span className="text-lg text-muted-foreground line-through">₹{plan.originalPrice}</span>
                  )}
                </div>
                {plan.discount > 0 && (
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    Save {plan.discount}% - ₹{plan.originalPrice - plan.discountedPrice}
                  </p>
                )}
              </div>

              {/* CTA Button */}
              <Button
                onClick={() => handleSelectPlan(plan)}
                disabled={isLoading && selectedPlan === plan.id}
                className={`w-full mb-8 py-3 font-semibold transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-white"
                    : "bg-primary/10 hover:bg-primary/20 text-primary"
                }`}
              >
                {isLoading && selectedPlan === plan.id ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </span>
                ) : (
                  "Select Plan"
                )}
              </Button>

              {/* Features */}
              <div className="space-y-4">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Features</p>
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 pt-12 border-t border-border">
          <h3 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h4 className="font-semibold mb-2">Can I change my plan?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, you can upgrade or downgrade your plan anytime. Changes will be reflected in your next billing
                cycle.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Is there a free trial?</h4>
              <p className="text-sm text-muted-foreground">
                Contact our support team to learn about trial options available for your region.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What payment methods do you accept?</h4>
              <p className="text-sm text-muted-foreground">
                We accept all major credit cards, debit cards, and digital payment methods through Stripe.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, you can cancel your subscription anytime without any penalties or hidden charges.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
