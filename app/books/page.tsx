"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Plus, Search, Edit2, Trash2, ChevronLeft, ChevronRight, X, Menu } from "lucide-react"
import Link from "next/link"

interface Book {
  id: string
  title: string
  author: string
  isbn: string
  category: string
  copies: number
  available: number
  status: "available" | "low-stock" | "out-of-stock"
}

const initialBooks: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0743273565",
    category: "Fiction",
    copies: 5,
    available: 3,
    status: "available",
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0061120084",
    category: "Fiction",
    copies: 4,
    available: 1,
    status: "low-stock",
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    isbn: "978-0451524935",
    category: "Fiction",
    copies: 6,
    available: 6,
    status: "available",
  },
  {
    id: "4",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    isbn: "978-0062316097",
    category: "Non-Fiction",
    copies: 3,
    available: 0,
    status: "out-of-stock",
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "978-0316769174",
    category: "Fiction",
    copies: 4,
    available: 2,
    status: "available",
  },
  {
    id: "6",
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "978-0735211292",
    category: "Self-Help",
    copies: 5,
    available: 4,
    status: "available",
  },
]

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>(initialBooks)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "Fiction",
    copies: 1,
    available: 1,
  })

  const itemsPerPage = 10
  const categories = ["all", "Fiction", "Non-Fiction", "Reference", "Academic", "Self-Help"]

  // Filter books
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.includes(searchTerm)
    const matchesCategory = selectedCategory === "all" || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Pagination
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage)
  const startIdx = (currentPage - 1) * itemsPerPage
  const paginatedBooks = filteredBooks.slice(startIdx, startIdx + itemsPerPage)

  const handleAddBook = () => {
    if (editingBook) {
      setBooks(
        books.map((b) =>
          b.id === editingBook.id
            ? {
                ...editingBook,
                ...formData,
                status:
                  formData.available === 0
                    ? "out-of-stock"
                    : formData.available < formData.copies / 2
                      ? "low-stock"
                      : "available",
              }
            : b,
        ),
      )
    } else {
      const newBook: Book = {
        id: Date.now().toString(),
        ...formData,
        status:
          formData.available === 0
            ? "out-of-stock"
            : formData.available < formData.copies / 2
              ? "low-stock"
              : "available",
      }
      setBooks([...books, newBook])
    }
    resetForm()
  }

  const handleDeleteBook = (id: string) => {
    setBooks(books.filter((b) => b.id !== id))
  }

  const handleEditBook = (book: Book) => {
    setEditingBook(book)
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      copies: book.copies,
      available: book.available,
    })
    setShowAddModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      isbn: "",
      category: "Fiction",
      copies: 1,
      available: 1,
    })
    setEditingBook(null)
    setShowAddModal(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800"
      case "low-stock":
        return "bg-yellow-100 text-yellow-800"
      case "out-of-stock":
        return "bg-red-100 text-red-800"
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
                item.href === "/books" ? "bg-primary text-primary-foreground" : "hover:bg-background"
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
              <h1 className="text-2xl sm:text-3xl font-bold">Books Management</h1>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">Manage your library's book collection</p>
            </div>
            <Button
              onClick={() => {
                resetForm()
                setShowAddModal(true)
              }}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Book</span>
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
                  placeholder="Search by title, author, or ISBN..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-10 bg-background border-border text-base sm:text-sm"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat)
                      setCurrentPage(1)
                    }}
                    className={`px-3 sm:px-4 py-2 rounded-lg transition-colors text-xs sm:text-sm font-medium ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-background hover:bg-background/80 border border-border"
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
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
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Title</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden lg:table-cell">
                      Author
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden xl:table-cell">
                      ISBN
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Category</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold hidden sm:table-cell">
                      Copies
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Status</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedBooks.map((book) => (
                    <tr key={book.id} className="border-b border-border hover:bg-background/50 transition-colors">
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium">{book.title}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden lg:table-cell">
                        {book.author}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-muted-foreground hidden xl:table-cell">
                        {book.isbn}
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">{book.category}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm hidden sm:table-cell">{book.copies}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <span
                          className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(book.status)}`}
                        >
                          {book.status.replace("-", " ")}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm">
                        <div className="flex gap-1 sm:gap-2">
                          <button
                            onClick={() => handleEditBook(book)}
                            className="p-1.5 sm:p-2 hover:bg-background rounded-lg transition-colors text-primary"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBook(book.id)}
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
              {paginatedBooks.map((book) => (
                <div key={book.id} className="p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{book.title}</p>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(book.status)}`}
                    >
                      {book.status.replace("-", " ")}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Category</p>
                      <p className="font-medium">{book.category}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Available</p>
                      <p className="font-medium">
                        {book.available}/{book.copies}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <button
                      onClick={() => handleEditBook(book)}
                      className="flex-1 p-2 hover:bg-card rounded-lg transition-colors text-primary text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteBook(book.id)}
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
                Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredBooks.length)} of{" "}
                {filteredBooks.length} books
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
              <h2 className="text-lg sm:text-xl font-bold">{editingBook ? "Edit Book" : "Add New Book"}</h2>
              <button onClick={resetForm} className="p-1 hover:bg-background rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <Input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="Book title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Author</label>
                <Input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="Author name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ISBN</label>
                <Input
                  type="text"
                  value={formData.isbn}
                  onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                  className="bg-background border-border text-base sm:text-sm"
                  placeholder="ISBN number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-base sm:text-sm"
                >
                  {categories.slice(1).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Total Copies</label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.copies}
                    onChange={(e) => setFormData({ ...formData, copies: Number.parseInt(e.target.value) || 1 })}
                    className="bg-background border-border text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Available</label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.available}
                    onChange={(e) => setFormData({ ...formData, available: Number.parseInt(e.target.value) || 0 })}
                    className="bg-background border-border text-base sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-border flex gap-3 sticky bottom-0 bg-card">
              <Button onClick={resetForm} variant="outline" className="flex-1 border-border bg-transparent">
                Cancel
              </Button>
              <Button
                onClick={handleAddBook}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {editingBook ? "Update Book" : "Add Book"}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
