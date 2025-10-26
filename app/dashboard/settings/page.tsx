"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted">Configure your library settings</p>
      </div>

      {/* Library Information */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold mb-4">Library Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Library Name</label>
            <Input defaultValue="Central College Library" className="bg-background border-border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Contact Email</label>
            <Input type="email" defaultValue="library@college.edu" className="bg-background border-border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <Input defaultValue="+91 98765 43210" className="bg-background border-border" />
          </div>
        </div>
      </Card>

      {/* Operating Hours */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold mb-4">Operating Hours</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Opening Time</label>
              <Input type="time" defaultValue="08:00" className="bg-background border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Closing Time</label>
              <Input type="time" defaultValue="18:00" className="bg-background border-border" />
            </div>
          </div>
        </div>
      </Card>

      {/* Logo Upload */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold mb-4">Library Logo</h2>
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-muted mx-auto mb-2" />
          <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
          <p className="text-xs text-muted">PNG, JPG up to 5MB</p>
        </div>
      </Card>

      {/* Fine Settings */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold mb-4">Fine Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Fine per Day (₹)</label>
            <Input type="number" defaultValue="50" className="bg-background border-border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Maximum Fine (₹)</label>
            <Input type="number" defaultValue="500" className="bg-background border-border" />
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex gap-3">
        <Button className="bg-primary hover:bg-primary-hover text-white">Save Changes</Button>
        <Button variant="outline" className="border-border bg-transparent">
          Cancel
        </Button>
      </div>
    </div>
  )
}
