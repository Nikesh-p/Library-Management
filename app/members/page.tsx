"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Plus, Search, Edit2, Trash2, ChevronLeft, ChevronRight, X, Menu } from "lucide-react"
import Link from "next/link"

interface Member {
  id: string
  name: string
  email: string
  phone: string
  membershipDate: string
  status: "active" | "inactive" | "suspended"
  booksIssued: number
  membershipType: "standard" | "premium" | "student"
}

const initialMembers: Member[] = [
  {
    id: "M001",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-0101",
    membershipDate: "2023-01-15",
    status: "active",
    booksIssued: 5,
    membershipType: "premium",
  },
  {
    id: "M002",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1-555-0102",
    membershipDate: "2023-06-20",
    status: "active",
    booksIssued: 3,
    membershipType: "standard",
  },
  {
    id: "M003",
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "+1-555-0103",
    membershipDate: "2024-02-10",
    status: "active",
    booksIssued: 8,
    membershipType: "student",
  },
  {
    id: "M004",
    name: "Alice Williams",
    email: "alice@example.com",
    phone: "+1-555-0104",
    membershipDate: "2022-11-05",
    status: "inactive",
    booksIssued: 0,
    membershipType: "standard",
  },
  {
    id: "M005",
    name: "Charlie Brown",
    email: "charlie@example.com",
    phone: "+1-555-0105",
    membershipDate: "2023-09-12",
    status: "active",
    booksIssued: 6,
    membershipType: "premium",
  },
]

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipType: "standard" as const,
  })

  const itemsPerPage = 10
  const statuses = ["all", "active", "inactive", "suspended"]
  const membershipTypes = ["standard", "premium", "student"]

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.phone.includes(searchTerm)
    const matchesStatus = selectedStatus === "all" || member.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage)
  const startIdx = (currentPage - 1) * itemsPerPage
  const paginatedMembers = filteredMembers.slice(startIdx, startIdx + itemsPerPage)

  const handleAddMember = () => {
    if (editingMember) {
      setMembers(
        members.map((m) =>
          m.id === editingMember.id
            ? {
                ...editingMember,
                ...formData,
              }
            : m,
        ),
      )
    } else {
      const newMember: Member = {
        id: `M${String(members.length + 1).padStart(3, "0")}`,
        ...formData,
        membershipDate: new Date().toISOString().split("T")[0],
        status: "active",
        booksIssued: 0,
      }
      setMembers([...members, newMember])
    }
    resetForm()
  }

  const handleDeleteMember = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
  }

  const handleEditMember = (member: Member) => {
    setEditingMember(member)
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      membershipType: member.membershipType,
    })
    setShowAddModal(true)
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      membershipType: "standard",
    })
    setEditingMember(null)
    setShowAddModal(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getMembershipColor = (type: string) => {
    switch (type) {
      case "premium":
        return "bg-purple-100 text-purple-800"
      case "student":
        return "bg-blue-100 text-blue-800"
      case "standard":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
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
                item.href === "/members" ? "bg-primary text-primary-foreground" : "hover:bg-background"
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
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold">Members Management</h1>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Manage library members and their accounts
              </p>
            </div>
            <Button
              onClick={() => {
                resetForm()
                setShowAddModal(true)
              }}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Member</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Search and Filter */}
          <Card className="p-4 border-border bg-card">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-10 bg-background border-border text-base sm:text-sm"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setSelectedStatus(status)
                      setCurrentPage(1)
                    }}
                    className={`px-3 sm:px-4 py-2 rounded-lg transition-colors text-xs sm:text-sm font-medium ${
                      selectedStatus === status
                        ? "bg-primary text-primary-foreground"
                        : "bg-background hover:bg-background/80 border border-border"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="border-border bg-card overflow-hidden">
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-background">
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Member ID</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Name</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden lg:table-cell">
                      Email
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden xl:table-cell">
                      Phone
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Type</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden sm:table-cell">
                      Books
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Status</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedMembers.map((member) => (
                    <tr key={member.id} className="border-b border-border hover:bg-background/50 transition-colors">
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium">{member.id}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium">{member.name}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden lg:table-cell">
                        {member.email}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden xl:table-cell">
                        {member.phone}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <span
                          className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getMembershipColor(member.membershipType)}`}
                        >
                          {member.membershipType.charAt(0).toUpperCase() + member.membershipType.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium hidden sm:table-cell">
                        {member.booksIssued}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <span
                          className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}
                        >
                          {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <div className="flex gap-1 sm:gap-2">
                          <button
                            onClick={() => handleEditMember(member)}
                            className="p-1.5 sm:p-2 hover:bg-background rounded-lg transition-colors text-primary"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteMember(member.id)}
                            className="p-1.5 sm:p-2 hover:bg-background rounded-lg transition-colors text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-4 p-4">
              {paginatedMembers.map((member) => (
                <div key={member.id} className="p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(member.status)}`}
                    >
                      {member.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <p className="font-medium">{member.membershipType}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Books</p>
                      <p className="font-medium">{member.booksIssued}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <button
                      onClick={() => handleEditMember(member)}
                      className="flex-1 p-2 hover:bg-card rounded-lg transition-colors text-primary text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteMember(member.id)}
                      className="flex-1 p-2 hover:bg-card rounded-lg transition-colors text-destructive text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 bg-background">
              <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredMembers.length)} of{" "}
                {filteredMembers.length} members
              </p>
              <div className="flex gap-2 items-center">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-card rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-2 sm:px-3 py-1 rounded-lg transition-colors text-xs sm:text-sm ${
                        currentPage === page ? "bg-primary text-primary-foreground" : "hover:bg-card"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-card rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </main>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md border-border bg-card max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
              <h2 className="text-lg sm:text-xl font-bold">{editingMember ? "Edit Member" : "Add New Member"}</h2>
              <button onClick={resetForm} className="p-1 hover:bg-background rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="Member name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="member@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="+1-555-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Membership Type</label>
                <select
                  value={formData.membershipType}
                  onChange={(e) => setFormData({ ...formData, membershipType: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-base sm:text-sm"
                >
                  {membershipTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-border flex gap-3 sticky bottom-0 bg-card">
              <Button onClick={resetForm} variant="outline" className="flex-1 border-border bg-transparent">
                Cancel
              </Button>
              <Button
                onClick={handleAddMember}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {editingMember ? "Update Member" : "Add Member"}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
