"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Lock, Unlock } from "lucide-react"

const membersData = [
  { id: 1, name: "Raj Kumar", email: "raj@college.edu", joinDate: "2024-01-15", status: "Active", booksIssued: 3 },
  { id: 2, name: "Priya Singh", email: "priya@college.edu", joinDate: "2024-02-20", status: "Active", booksIssued: 1 },
  { id: 3, name: "Amit Patel", email: "amit@college.edu", joinDate: "2024-03-10", status: "Blocked", booksIssued: 0 },
  { id: 4, name: "Neha Sharma", email: "neha@college.edu", joinDate: "2024-04-05", status: "Active", booksIssued: 2 },
  {
    id: 5,
    name: "Vikram Desai",
    email: "vikram@college.edu",
    joinDate: "2024-05-12",
    status: "Active",
    booksIssued: 4,
  },
]

export default function MembersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredMembers = membersData.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Members</h1>
          <p className="text-muted">Manage library members and access</p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover text-white gap-2">
          <Plus className="w-4 h-4" />
          Add Member
        </Button>
      </div>

      {/* Search */}
      <Card className="bg-card border-border p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted" />
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-background border-border"
          />
        </div>
      </Card>

      {/* Members Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Join Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Books Issued</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-border hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{member.name}</td>
                  <td className="px-6 py-4 text-sm text-muted">{member.email}</td>
                  <td className="px-6 py-4 text-sm text-muted">{member.joinDate}</td>
                  <td className="px-6 py-4 text-sm">{member.booksIssued}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        member.status === "Active" ? "bg-success/20 text-success" : "bg-error/20 text-error"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="p-2 hover:bg-border rounded transition-colors">
                      {member.status === "Active" ? (
                        <Lock className="w-4 h-4 text-warning" />
                      ) : (
                        <Unlock className="w-4 h-4 text-success" />
                      )}
                    </button>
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
