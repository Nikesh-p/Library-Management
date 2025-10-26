"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Download, CreditCard, TrendingUp, AlertCircle, CheckCircle, Clock, Menu, X } from "lucide-react"
import Link from "next/link"

interface Invoice {
  id: string
  date: string
  amount: number
  status: "paid" | "pending" | "overdue"
  description: string
  dueDate: string
}

interface Subscription {
  id: string
  plan: string
  price: number
  billingCycle: string
  status: "active" | "cancelled" | "paused"
  nextBillingDate: string
  features: string[]
}

const invoices: Invoice[] = [
  {
    id: "INV-001",
    date: "2024-10-01",
    amount: 299.99,
    status: "paid",
    description: "Monthly Subscription - October 2024",
    dueDate: "2024-10-15",
  },
  {
    id: "INV-002",
    date: "2024-09-01",
    amount: 299.99,
    status: "paid",
    description: "Monthly Subscription - September 2024",
    dueDate: "2024-09-15",
  },
  {
    id: "INV-003",
    date: "2024-11-01",
    amount: 299.99,
    status: "pending",
    description: "Monthly Subscription - November 2024",
    dueDate: "2024-11-15",
  },
  {
    id: "INV-004",
    date: "2024-08-01",
    amount: 299.99,
    status: "paid",
    description: "Monthly Subscription - August 2024",
    dueDate: "2024-08-15",
  },
]

const subscriptions: Subscription[] = [
  {
    id: "SUB-001",
    plan: "Professional",
    price: 299.99,
    billingCycle: "Monthly",
    status: "active",
    nextBillingDate: "2024-11-15",
    features: ["Unlimited book management", "Advanced analytics", "Priority support", "Custom reports", "API access"],
  },
]

export default function BillingPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const pendingAmount = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0)

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
    },
    {
      label: "Paid Invoices",
      value: paidInvoices,
      icon: CheckCircle,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Pending Amount",
      value: `$${pendingAmount.toFixed(2)}`,
      icon: Clock,
      color: "from-amber-500 to-amber-600",
    },
    {
      label: "Active Subscriptions",
      value: subscriptions.filter((s) => s.status === "active").length,
      icon: CreditCard,
      color: "from-purple-500 to-purple-600",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "paused":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
      case "paused":
        return <Clock className="w-4 h-4" />
      case "overdue":
      case "cancelled":
        return <AlertCircle className="w-4 h-4" />
      default:
        return null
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
                item.href === "/billing" ? "bg-primary text-primary-foreground" : "hover:bg-background"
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
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Billing & Subscriptions</h1>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Manage your account billing and subscription plans
              </p>
            </div>
            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto">
              <CreditCard className="w-4 h-4" />
              <span className="hidden sm:inline">Update Payment Method</span>
              <span className="sm:hidden">Payment</span>
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label} className="p-3 sm:p-6 border-border bg-card hover:shadow-lg transition-shadow">
                  <div className="flex flex-col gap-2">
                    <p className="text-muted-foreground text-xs sm:text-sm font-medium">{stat.label}</p>
                    <p className="text-lg sm:text-3xl font-bold">{stat.value}</p>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Current Subscription */}
          <Card className="p-4 sm:p-6 border-border bg-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <h2 className="text-base sm:text-lg font-semibold">Current Subscription</h2>
                <p className="text-muted-foreground text-xs sm:text-sm mt-1">Your active subscription plan</p>
              </div>
              <Button variant="outline" className="border-border bg-transparent w-full sm:w-auto">
                Change Plan
              </Button>
            </div>

            {subscriptions.map((sub) => (
              <div key={sub.id} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">Plan Name</p>
                    <p className="text-xl sm:text-2xl font-bold">{sub.plan}</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">Price</p>
                    <p className="text-xl sm:text-2xl font-bold">${sub.price.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground mt-1">per {sub.billingCycle.toLowerCase()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2">Status</p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(sub.status)}`}
                      >
                        {getStatusIcon(sub.status)}
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2">Next Billing Date</p>
                    <p className="font-medium text-sm">{new Date(sub.nextBillingDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-xs sm:text-sm font-medium mb-3">Included Features</p>
                  <ul className="space-y-2">
                    {sub.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => setShowUpgradeModal(true)}
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  >
                    Upgrade Plan
                  </Button>
                  <Button variant="outline" className="flex-1 border-border bg-transparent">
                    Pause Subscription
                  </Button>
                </div>
              </div>
            ))}
          </Card>

          {/* Invoices */}
          <Card className="border-border bg-card overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-border">
              <h2 className="text-base sm:text-lg font-semibold">Invoice History</h2>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">Download and view your past invoices</p>
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-background">
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Invoice ID</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden lg:table-cell">
                      Date
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden sm:table-cell">
                      Description
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Amount</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden xl:table-cell">
                      Due Date
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Status</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-border hover:bg-background/50 transition-colors">
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium">{invoice.id}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden lg:table-cell">
                        {new Date(invoice.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden sm:table-cell">
                        {invoice.description}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium">${invoice.amount.toFixed(2)}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden xl:table-cell">
                        {new Date(invoice.dueDate).toLocaleDateString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <span
                          className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(invoice.status)}`}
                        >
                          {getStatusIcon(invoice.status)}
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <button
                          onClick={() => setSelectedInvoice(invoice)}
                          className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-4 p-4">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-semibold text-sm">{invoice.id}</p>
                      <p className="text-xs text-muted-foreground">{invoice.description}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(invoice.status)}`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Amount</p>
                      <p className="font-medium">${invoice.amount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(invoice.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedInvoice(invoice)}
                    className="w-full p-2 hover:bg-card rounded-lg transition-colors text-primary text-sm font-medium border border-primary/20"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </Card>

          {/* Billing Information */}
          <Card className="p-4 sm:p-6 border-border bg-card">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Billing Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Billing Email</p>
                <p className="font-medium text-sm">billing@libraryhub.com</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Billing Address</p>
                <p className="font-medium text-sm">123 Library Street, City, State 12345</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Payment Method</p>
                <p className="font-medium text-sm">Visa ending in 4242</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Tax ID</p>
                <p className="font-medium text-sm">12-3456789</p>
              </div>
            </div>
            <Button variant="outline" className="mt-6 border-border bg-transparent w-full sm:w-auto">
              Edit Billing Information
            </Button>
          </Card>
        </div>
      </main>
    </div>
  )
}
