"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ChevronLeft, ChevronRight, GraduationCap, Heart, Stethoscope, HandHeart, Loader2 } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

const roles = [
  {
    id: "student" as const,
    label: "Student",
    description: "Join as a student seeking support",
    icon: GraduationCap,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    id: "counsellor" as const,
    label: "Counsellor",
    description: "Professional counselling services",
    icon: Heart,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
  },
  {
    id: "therapist" as const,
    label: "Therapist",
    description: "Licensed therapy practice",
    icon: Stethoscope,
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    id: "volunteer" as const,
    label: "Volunteer",
    description: "Support the community",
    icon: HandHeart,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
]

export default function SignupPage() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { signUp } = useAuth()
  const router = useRouter()

  const nextRole = () => {
    setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
  }

  const prevRole = () => {
    setCurrentRoleIndex((prev) => (prev - 1 + roles.length) % roles.length)
  }

  const currentRole = roles[currentRoleIndex]
  const CurrentIcon = currentRole.icon

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!email || !password || !firstName || !lastName) {
      setError("Please fill in all required fields")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      return
    }

    setIsLoading(true)

    try {
      const result = await signUp(email, password, currentRole.id)

      if (result.error) {
        setError(result.error)
      } else {
        router.push("/dashboard")
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: `url('/calming-nature-scene-with-soft-mountains--gentle-s.jpg')`,
          }}
        />

        <div className="absolute inset-0 opacity-30">
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 1200 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-pulse">
              <path d="M150 200 Q170 180 190 200 Q170 220 150 200" fill="#10b981" opacity="0.3" />
              <path d="M950 150 Q970 130 990 150 Q970 170 950 150" fill="#059669" opacity="0.25" />
              <path d="M100 650 Q120 630 140 650 Q120 670 100 650" fill="#34d399" opacity="0.2" />
            </g>
            <path d="M0 600 Q300 550 600 580 Q900 610 1200 570 L1200 800 L0 800 Z" fill="#f0fdf4" opacity="0.4" />
            <path d="M0 650 Q400 600 800 630 Q1000 650 1200 620 L1200 800 L0 800 Z" fill="#dcfce7" opacity="0.3" />
            <ellipse cx="200" cy="120" rx="60" ry="25" fill="#e0f2fe" opacity="0.4" />
            <ellipse cx="180" cy="110" rx="40" ry="20" fill="#e0f2fe" opacity="0.3" />
            <ellipse cx="800" cy="100" rx="80" ry="30" fill="#f0f9ff" opacity="0.35" />
            <ellipse cx="820" cy="90" rx="50" ry="25" fill="#f0f9ff" opacity="0.25" />
            <ellipse cx="300" cy="680" rx="25" ry="15" fill="#94a3b8" opacity="0.2" />
            <ellipse cx="340" cy="685" rx="20" ry="12" fill="#64748b" opacity="0.15" />
            <ellipse cx="900" cy="700" rx="30" ry="18" fill="#94a3b8" opacity="0.18" />
            <circle cx="500" cy="400" r="80" stroke="#06b6d4" strokeWidth="1" fill="none" opacity="0.1" />
            <circle cx="500" cy="400" r="120" stroke="#0891b2" strokeWidth="1" fill="none" opacity="0.08" />
            <circle cx="500" cy="400" r="160" stroke="#0e7490" strokeWidth="1" fill="none" opacity="0.06" />
            <g className="animate-bounce" style={{ animationDuration: "3s", animationDelay: "0s" }}>
              <circle cx="750" cy="250" r="3" fill="#f472b6" opacity="0.4" />
            </g>
            <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}>
              <circle cx="400" cy="180" r="2" fill="#a78bfa" opacity="0.3" />
            </g>
            <g className="animate-bounce" style={{ animationDuration: "5s", animationDelay: "2s" }}>
              <circle cx="650" cy="320" r="2.5" fill="#34d399" opacity="0.35" />
            </g>
          </svg>
        </div>
      </div>

      <Card className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl border-0 ring-1 ring-black/5">
        <CardHeader className="space-y-6 pb-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevRole}
              className="rounded-full h-10 w-10 bg-white/60 hover:bg-white/80 transition-all duration-300 shadow-sm"
              disabled={isLoading}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex flex-col items-center space-y-3 flex-1 mx-4">
              <div className="relative">
                <div
                  key={currentRole.id}
                  className={`w-32 h-32 rounded-full ${currentRole.bgColor} flex items-center justify-center transition-all duration-700 transform hover:scale-110 animate-in fade-in-0 zoom-in-90 shadow-xl ring-4 ring-white hover:shadow-2xl`}
                  style={{
                    animation: `avatarPulse 2s ease-in-out infinite alternate, avatarFloat 3s ease-in-out infinite`,
                  }}
                >
                  <CurrentIcon
                    className={`h-16 w-16 ${currentRole.color} transition-all duration-500 transform hover:rotate-12`}
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-pulse shadow-lg ring-2 ring-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                </div>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-800 transition-all duration-300 animate-in slide-in-from-bottom-2">
                  {currentRole.label}
                </h2>
                <p className="text-sm text-gray-600 mt-1 animate-in slide-in-from-bottom-1 duration-300">
                  {currentRole.description}
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextRole}
              className="rounded-full h-10 w-10 bg-white/60 hover:bg-white/80 transition-all duration-300 shadow-sm"
              disabled={isLoading}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-800 animate-in slide-in-from-bottom-1">
              Sign up as {currentRole.label}
            </h3>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200 shadow-sm"
                disabled={isLoading}
                required
              />
              <Input
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200 shadow-sm"
                disabled={isLoading}
                required
              />
            </div>

            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200 shadow-sm"
              disabled={isLoading}
              required
            />

            <Input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200 shadow-sm"
              disabled={isLoading}
              required
              minLength={6}
            />

            <Input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200 shadow-sm"
              disabled={isLoading}
              required
            />

            <Button
              type="submit"
              className={`w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                `Sign Up as ${currentRole.label}`
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="text-blue-500 hover:text-blue-600 hover:underline font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes avatarPulse {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        
        @keyframes avatarFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  )
}
