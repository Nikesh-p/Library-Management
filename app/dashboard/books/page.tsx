"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Edit2, Trash2, Filter } from "lucide-react"

const booksData = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    status: "Available",
    copies: 5,
  },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", status: "Available", copies: 3 },
  {
    id: 3,
    title: "Data Science Handbook",
    author: "Jake VanderPlas",
    category: "Technical",
    status: "Issued",
    copies: 2,
  },
  { id: 4, title: "1984", author: "George Orwell", category: "Fiction", status: "Available", copies: 4 },
  {
    id: 5,
    title: "Python Crash Course",
    author: "Eric Matthes",
    category: "Technical",
    status: "Available",
    copies: 6,
  },
]

export default function BooksPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredBooks = booksData.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Books Management</h1>
          <p className="text-muted">Manage your library's book collection</p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover text-white gap-2">
          <Plus className="w-4 h-4" />
          Add New Book
        </Button>
      </div>

      {/* Search and Filter */}
      <Card className="bg-card border-border p-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted" />
            <Input
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background border-border"
            />
          </div>
          <Button variant="outline" className="border-border gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </Card>

      {/* Books Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Author</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Copies</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id} className="border-b border-border hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{book.title}</td>
                  <td className="px-6 py-4 text-sm text-muted">{book.author}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-medium">
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        book.status === "Available" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                      }`}
                    >
                      {book.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{book.copies}</td>
                  <td className="px-6 py-4 text-sm flex gap-2">
                    <button className="p-2 hover:bg-border rounded transition-colors">
                      <Edit2 className="w-4 h-4 text-muted" />
                    </button>
                    <button className="p-2 hover:bg-border rounded transition-colors">
                      <Trash2 className="w-4 h-4 text-error" />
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
