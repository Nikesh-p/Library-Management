"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  LayoutDashboard,
  DollarSign,
  Armchair as Chair,
  Book,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface SidebarProps {
  open: boolean
  onToggle: () => void
}

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Books", href: "/dashboard/books", icon: Book },
  { label: "Seat Management", href: "/dashboard/seats", icon: Chair },
  { label: "Billing", href: "/dashboard/billing", icon: DollarSign },
  { label: "Members", href: "/dashboard/members", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
]

export default function Sidebar({ open, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={`${open ? "w-64" : "w-20"} bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        {open && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sidebar-primary to-sidebar-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-sidebar-primary-foreground" />
            </div>
            <span className="font-bold text-sm text-sidebar-foreground">LibraryHub</span>
          </div>
        )}
        <button onClick={onToggle} className="p-1 hover:bg-sidebar-accent rounded-lg transition-colors">
          {open ? <ChevronLeft className="w-5 h-5 text-sidebar-foreground" /> : <ChevronRight className="w-5 h-5 text-sidebar-foreground" />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive ? "bg-sidebar-primary/20 text-sidebar-primary" : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
              title={!open ? item.label : ""}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {open && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className={`flex items-center gap-3 ${!open && "justify-center"}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-sidebar-primary to-sidebar-accent rounded-full flex-shrink-0"></div>
          {open && (
            <div className="text-sm">
              <p className="font-medium text-sidebar-foreground">Admin</p>
              <p className="text-sidebar-foreground/70 text-xs">Librarian</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}