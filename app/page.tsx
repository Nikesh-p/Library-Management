"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { BookOpen, Mail, Lock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userType, setUserType] = useState<"admin" | "user">("user")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login
    setTimeout(() => {
      if (userType === "admin") {
        localStorage.setItem("adminLoggedIn", "true")
        toast({
          title: "Welcome Admin!",
          description: "You have logged in as administrator",
        })
        router.push("/dashboard")
      } else {
        localStorage.setItem("userLoggedIn", "true")
        toast({
          title: "Welcome!",
          description: "You have logged in successfully",
        })
        router.push("/user/dashboard")
      }
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl hidden sm:block"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl hidden sm:block"></div>
      </div>

      <Card className="w-full max-w-md relative z-10 border-border bg-card/80 backdrop-blur-xl">
        <div className="p-6 sm:p-8">
          {/* Logo */}
          <div className="flex items-center justify-center mb-6 sm:mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="ml-3 text-lg sm:text-xl font-bold gradient-text">LibraryHub</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">Welcome Back</h1>
          <p className="text-muted text-center mb-6 sm:mb-8 text-sm sm:text-base">Sign in to your library account</p>

          {/* User Type Selection */}
          <div className="flex gap-2 mb-6">
            <Button
              type="button"
              onClick={() => setUserType("user")}
              variant={userType === "user" ? "default" : "outline"}
              className="flex-1"
            >
              User
            </Button>
            <Button
              type="button"
              onClick={() => setUserType("admin")}
              variant={userType === "admin" ? "default" : "outline"}
              className="flex-1"
            >
              Admin
            </Button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-muted" />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-background border-border text-base sm:text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-muted" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-background border-border text-base sm:text-sm"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent text-white font-medium py-2.5 sm:py-2"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-xs sm:text-sm text-muted mt-6">Demo credentials: any email/password</p>
        </div>
      </Card>
    </div>
  )
}
