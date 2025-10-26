"use client"

import { Menu, Bell, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface TopNavProps {
  onMenuClick: () => void
}

export default function TopNav({ onMenuClick }: TopNavProps) {
  return (
    <div className="h-16 bg-card border-b border-border flex items-center justify-between px-8">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={onMenuClick} className="p-2 hover:bg-border rounded-lg transition-colors lg:hidden">
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted" />
          <Input placeholder="Search books, members..." className="bg-background border-border text-sm" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-border rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-muted" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full"></div>
      </div>
    </div>
  )
}
