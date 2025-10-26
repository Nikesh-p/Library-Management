"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { BookOpen, Users, TrendingUp, Calendar, LogOut, Menu, X, BarChart3 } from "lucide-react"
import Link from "next/link"

const bookData = [
  { month: "Jan", issued: 45, returned: 42, available: 120 },
  { month: "Feb", issued: 52, returned: 48, available: 115 },
  { month: "Mar", issued: 48, returned: 50, available: 118 },
  { month: "Apr", issued: 61, returned: 55, available: 110 },
  { month: "May", issued: 55, returned: 52, available: 113 },
  { month: "Jun", issued: 67, returned: 65, available: 108 },
]

const categoryData = [
  { name: "Fiction", value: 320, color: "#3b82f6" },
  { name: "Non-Fiction", value: 280, color: "#8b5cf6" },
  { name: "Reference", value: 150, color: "#ec4899" },
  { name: "Academic", value: 250, color: "#f59e0b" },
]

const seatData = [
  { floor: "Floor 1", occupied: 45, available: 55 },
  { floor: "Floor 2", occupied: 38, available: 62 },
  { floor: "Floor 3", occupied: 52, available: 48 },
  { floor: "Floor 4", occupied: 41, available: 59 },
]

export default function DashboardPage() {
  const stats = [
    {
      label: "Total Books",
      value: "1,200",
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Active Members",
      value: "342",
      icon: Users,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Books Issued",
      value: "156",
      icon: TrendingUp,
      color: "from-pink-500 to-pink-600",
    },
    {
      label: "Seats Available",
      value: "224",
      icon: Calendar,
      color: "from-amber-500 to-amber-600",
    },
  ]

  return (
    <main className="flex-1 overflow-auto w-full">
      <header className="bg-card border-b border-border p-4 sm:p-6 sticky top-0 z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">
              Welcome back! Here's your library overview.
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 w-full sm:w-auto">
            Generate Report
          </Button>
        </div>
      </header>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="p-4 sm:p-6 border-border bg-card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-xs sm:text-sm font-medium">{stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Books Issued Chart */}
          <Card className="lg:col-span-2 p-4 sm:p-6 border-border bg-card">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Books Activity</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={bookData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="issued" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="returned" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Distribution */}
          <Card className="p-4 sm:p-6 border-border bg-card">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Book Categories</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Seat Occupancy */}
        <Card className="p-4 sm:p-6 border-border bg-card">
          <h2 className="text-base sm:text-lg font-semibold mb-4">Seat Occupancy by Floor</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={seatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="floor" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="occupied"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--chart-1)", r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="available"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--chart-2)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Activity */}
        <Card className="p-4 sm:p-6 border-border bg-card">
          <h2 className="text-base sm:text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: "Book Issued", detail: "The Great Gatsby", time: "2 hours ago" },
              { action: "Member Registered", detail: "John Doe", time: "4 hours ago" },
              { action: "Book Returned", detail: "1984", time: "6 hours ago" },
              { action: "Seat Reserved", detail: "Floor 2, Seat 15", time: "8 hours ago" },
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-lg bg-background hover:bg-background/80 transition-colors gap-2"
              >
                <div>
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  )
}