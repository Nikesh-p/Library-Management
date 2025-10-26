"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Save, Bell, Lock, Palette, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settings, setSettings] = useState({
    libraryName: "LibraryHub",
    libraryEmail: "info@libraryhub.com",
    libraryPhone: "+1-555-0000",
    address: "123 Library Street, City, State 12345",
    maxBooksPerMember: 5,
    maxSeatsPerFloor: 20,
    notificationsEmail: true,
    notificationsSMS: false,
    darkMode: false,
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: "general", label: "General", icon: BookOpen },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
    { id: "appearance", label: "Appearance", icon: Palette },
  ]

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
              className="block px-4 py-3 rounded-lg hover:bg-background transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <Link
            href="/settings"
            className="block px-4 py-3 rounded-lg bg-primary text-primary-foreground transition-colors"
          >
            Settings
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-background transition-colors text-destructive">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto w-full">
        <header className="bg-card border-b border-border p-4 sm:p-6 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">Manage your library system settings</p>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6">
            {/* Tabs */}
            <div className="md:col-span-1">
              <Card className="border-border bg-card p-2">
                <div className="space-y-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm sm:text-base ${
                          activeTab === tab.id ? "bg-primary text-primary-foreground" : "hover:bg-background"
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </Card>
            </div>

            {/* Content */}
            <div className="md:col-span-3 space-y-6">
              {/* General Settings */}
              {activeTab === "general" && (
                <Card className="p-4 sm:p-6 border-border bg-card space-y-6">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold mb-4">Library Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Library Name</label>
                        <Input
                          type="text"
                          value={settings.libraryName}
                          onChange={(e) => setSettings({ ...settings, libraryName: e.target.value })}
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <Input
                          type="email"
                          value={settings.libraryEmail}
                          onChange={(e) => setSettings({ ...settings, libraryEmail: e.target.value })}
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <Input
                          type="tel"
                          value={settings.libraryPhone}
                          onChange={(e) => setSettings({ ...settings, libraryPhone: e.target.value })}
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Address</label>
                        <Input
                          type="text"
                          value={settings.address}
                          onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6">
                    <h2 className="text-base sm:text-lg font-semibold mb-4">System Limits</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Max Books Per Member</label>
                        <Input
                          type="number"
                          value={settings.maxBooksPerMember}
                          onChange={(e) =>
                            setSettings({ ...settings, maxBooksPerMember: Number.parseInt(e.target.value) })
                          }
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Max Seats Per Floor</label>
                        <Input
                          type="number"
                          value={settings.maxSeatsPerFloor}
                          onChange={(e) =>
                            setSettings({ ...settings, maxSeatsPerFloor: Number.parseInt(e.target.value) })
                          }
                          className="bg-background border-border text-base sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6 flex justify-end">
                    <Button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </div>
                </Card>
              )}

              {/* Notifications */}
              {activeTab === "notifications" && (
                <Card className="p-4 sm:p-6 border-border bg-card space-y-6">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold mb-4">Notification Preferences</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg bg-background">
                        <div>
                          <p className="font-medium text-sm">Email Notifications</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">Receive updates via email</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.notificationsEmail}
                          onChange={(e) => setSettings({ ...settings, notificationsEmail: e.target.checked })}
                          className="w-5 h-5 rounded"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg bg-background">
                        <div>
                          <p className="font-medium text-sm">SMS Notifications</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">Receive updates via SMS</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.notificationsSMS}
                          onChange={(e) => setSettings({ ...settings, notificationsSMS: e.target.checked })}
                          className="w-5 h-5 rounded"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6 flex justify-end">
                    <Button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </div>
                </Card>
              )}

              {/* Security */}
              {activeTab === "security" && (
                <Card className="p-4 sm:p-6 border-border bg-card space-y-6">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold mb-4">Security Settings</h2>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-background">
                        <p className="font-medium text-sm">Change Password</p>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-4">Update your account password</p>
                        <Button variant="outline" className="border-border bg-transparent w-full sm:w-auto">
                          Change Password
                        </Button>
                      </div>

                      <div className="p-4 rounded-lg bg-background">
                        <p className="font-medium text-sm">Two-Factor Authentication</p>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-4">Add an extra layer of security</p>
                        <Button variant="outline" className="border-border bg-transparent w-full sm:w-auto">
                          Enable 2FA
                        </Button>
                      </div>

                      <div className="p-4 rounded-lg bg-background">
                        <p className="font-medium text-sm">Active Sessions</p>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-4">Manage your active sessions</p>
                        <Button variant="outline" className="border-border bg-transparent w-full sm:w-auto">
                          View Sessions
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* Appearance */}
              {activeTab === "appearance" && (
                <Card className="p-4 sm:p-6 border-border bg-card space-y-6">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold mb-4">Appearance Settings</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg bg-background">
                        <div>
                          <p className="font-medium text-sm">Dark Mode</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">Use dark theme for the interface</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.darkMode}
                          onChange={(e) => setSettings({ ...settings, darkMode: e.target.checked })}
                          className="w-5 h-5 rounded"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6 flex justify-end">
                    <Button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2 w-full sm:w-auto"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </div>
                </Card>
              )}

              {/* Save Notification */}
              {saved && (
                <div className="fixed bottom-6 right-6 bg-green-500 text-white px-4 sm:px-6 py-3 rounded-lg shadow-lg text-sm sm:text-base">
                  Settings saved successfully!
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
