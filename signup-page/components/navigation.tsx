"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Heart,
  Home,
  MessageCircle,
  BookOpen,
  Users,
  Settings,
  LogOut,
  Menu,
  Shield,
  BarChart3,
  GraduationCap,
  Stethoscope,
  HandHeart,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

const roleIcons = {
  student: GraduationCap,
  counsellor: Heart,
  therapist: Stethoscope,
  volunteer: HandHeart,
  admin: Shield,
}

const roleColors = {
  student: "text-blue-500",
  counsellor: "text-pink-500",
  therapist: "text-green-500",
  volunteer: "text-purple-500",
  admin: "text-orange-500",
}

interface NavigationProps {
  currentPath?: string
}

export function Navigation({ currentPath = "" }: NavigationProps) {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return user?.email?.charAt(0).toUpperCase() || "U"
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase()
  }

  const navigationItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: Home,
      roles: ["student", "counsellor", "therapist", "volunteer", "admin"],
    },
    {
      href: "/chat",
      label: "AI Assistant",
      icon: MessageCircle,
      roles: ["student", "counsellor", "therapist", "volunteer"],
    },
    {
      href: "/resources",
      label: "Resources",
      icon: BookOpen,
      roles: ["student", "counsellor", "therapist", "volunteer", "admin"],
    },
    {
      href: "/community",
      label: "Community",
      icon: Users,
      roles: ["student", "counsellor", "therapist", "volunteer"],
    },
    {
      href: "/admin",
      label: "Admin Panel",
      icon: BarChart3,
      roles: ["admin", "counsellor", "therapist"],
    },
  ]

  const filteredNavItems = navigationItems.filter((item) => (user?.role ? item.roles.includes(user.role) : false))

  const RoleIcon = user?.role ? roleIcons[user.role] : Heart
  const roleColor = user?.role ? roleColors[user.role] : "text-gray-500"

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">MindCare</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {filteredNavItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPath === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={`flex items-center space-x-2 transition-all duration-200 ${
                      isActive ? "bg-blue-50 text-blue-600" : "hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Heart className="h-5 w-5 text-white" />
                    </div>
                    <span>MindCare</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-2">
                  {filteredNavItems.map((item) => {
                    const Icon = item.icon
                    const isActive = currentPath === item.href
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          className={`w-full justify-start space-x-2 ${isActive ? "bg-blue-50 text-blue-600" : ""}`}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </Button>
                      </Link>
                    )
                  })}
                </div>
              </SheetContent>
            </Sheet>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      {getInitials(user?.firstName, user?.lastName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.email}
                    </p>
                    <div className="flex items-center space-x-2">
                      <RoleIcon className={`h-3 w-3 ${roleColor}`} />
                      <p className="text-xs leading-none text-muted-foreground capitalize">{user?.role}</p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center space-x-2 cursor-pointer">
                    <Settings className="h-4 w-4" />
                    <span>Profile Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="flex items-center space-x-2 cursor-pointer">
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  )
}
