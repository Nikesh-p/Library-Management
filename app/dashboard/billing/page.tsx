"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Download } from "lucide-react"

const billingData = [
  {
    id: 1,
    memberName: "Raj Kumar",
    bookTitle: "Data Science Handbook",
    fineAmount: 150,
    status: "Pending",
    dueDate: "2025-10-30",
  },
  {
    id: 2,
    memberName: "Priya Singh",
    bookTitle: "Python Crash Course",
    fineAmount: 0,
    status: "Paid",
    dueDate: "2025-10-25",
  },
  {
    id: 3,
    memberName: "Amit Patel",
    bookTitle: "The Great Gatsby",
    fineAmount: 300,
    status: "Pending",
    dueDate: "2025-10-28",
  },
  { id: 4, memberName: "Neha Sharma", bookTitle: "1984", fineAmount: 75, status: "Pending", dueDate: "2025-10-29" },
  {
    id: 5,
    memberName: "Vikram Desai",
    bookTitle: "To Kill a Mockingbird",
    fineAmount: 0,
    status: "Paid",
    dueDate: "2025-10-20",
  },
]

export default function BillingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("All")

  const filteredData = billingData.filter((item) => {
    const matchesSearch =
      item.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.bookTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "All" || item.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const totalFines = filteredData.reduce((sum, item) => sum + item.fineAmount, 0)

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Billing & Fines</h1>
          <p className="text-muted">Manage member fines and payments</p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover text-white gap-2">
          <Download className="w-4 h-4" />
          Generate Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Total Fines</p>
          <p className="text-3xl font-bold">₹{totalFines}</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Pending</p>
          <p className="text-3xl font-bold text-warning">{filteredData.filter((d) => d.status === "Pending").length}</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted text-sm mb-1">Paid</p>
          <p className="text-3xl font-bold text-success">{filteredData.filter((d) => d.status === "Paid").length}</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="bg-card border-border p-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted" />
            <Input
              placeholder="Search by member or book..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background border-border"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-background border border-border rounded-lg text-sm"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Paid</option>
          </select>
        </div>
      </Card>

      {/* Billing Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-4 text-left text-sm font-semibold">Member Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Book Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Fine Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Due Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{item.memberName}</td>
                  <td className="px-6 py-4 text-sm text-muted">{item.bookTitle}</td>
                  <td className="px-6 py-4 text-sm font-medium">₹{item.fineAmount}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        item.status === "Paid" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted">{item.dueDate}</td>
                  <td className="px-6 py-4 text-sm">
                    <Button size="sm" className="bg-primary hover:bg-primary-hover text-white text-xs">
                      {item.status === "Paid" ? "View" : "Collect"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
