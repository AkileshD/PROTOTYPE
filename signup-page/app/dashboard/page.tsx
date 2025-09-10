"use client"

import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import {
  Heart,
  MessageCircle,
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Clock,
  Star,
  GraduationCap,
  Stethoscope,
  HandHeart,
  Shield,
} from "lucide-react"
import Link from "next/link"

const roleWelcomeMessages = {
  student: {
    title: "Welcome to Your Wellness Journey",
    subtitle: "Access support, resources, and connect with mental health professionals",
    icon: GraduationCap,
    color: "from-blue-500 to-blue-600",
  },
  counsellor: {
    title: "Your Counselling Dashboard",
    subtitle: "Manage your clients, sessions, and professional resources",
    icon: Heart,
    color: "from-pink-500 to-pink-600",
  },
  therapist: {
    title: "Therapy Practice Hub",
    subtitle: "Comprehensive tools for your therapeutic practice",
    icon: Stethoscope,
    color: "from-green-500 to-green-600",
  },
  volunteer: {
    title: "Community Support Center",
    subtitle: "Help others and make a difference in mental health awareness",
    icon: HandHeart,
    color: "from-purple-500 to-purple-600",
  },
  admin: {
    title: "Platform Administration",
    subtitle: "Manage users, content, and platform analytics",
    icon: Shield,
    color: "from-orange-500 to-orange-600",
  },
}

export default function DashboardPage() {
  const { user } = useAuth()

  const roleConfig = user?.role ? roleWelcomeMessages[user.role] : roleWelcomeMessages.student
  const WelcomeIcon = roleConfig.icon

  const quickActions = [
    {
      title: "AI Assistant",
      description: "Get instant support and guidance",
      icon: MessageCircle,
      href: "/chat",
      color: "bg-blue-50 text-blue-600",
      roles: ["student", "counsellor", "therapist", "volunteer"],
    },
    {
      title: "Browse Resources",
      description: "Access curated mental health content",
      icon: BookOpen,
      href: "/resources",
      color: "bg-green-50 text-green-600",
      roles: ["student", "counsellor", "therapist", "volunteer", "admin"],
    },
    {
      title: "Join Community",
      description: "Connect with others on similar journeys",
      icon: Users,
      href: "/community",
      color: "bg-purple-50 text-purple-600",
      roles: ["student", "counsellor", "therapist", "volunteer"],
    },
    {
      title: "Schedule Session",
      description: "Book time with a professional",
      icon: Calendar,
      href: "/sessions",
      color: "bg-pink-50 text-pink-600",
      roles: ["student"],
    },
    {
      title: "Manage Clients",
      description: "View and organize your client sessions",
      icon: Users,
      href: "/clients",
      color: "bg-indigo-50 text-indigo-600",
      roles: ["counsellor", "therapist"],
    },
    {
      title: "Analytics",
      description: "View platform insights and metrics",
      icon: TrendingUp,
      href: "/admin/analytics",
      color: "bg-orange-50 text-orange-600",
      roles: ["admin"],
    },
  ]

  const filteredActions = quickActions.filter((action) => (user?.role ? action.roles.includes(user.role) : false))

  const recentActivity = [
    {
      title: "Completed mindfulness session",
      time: "2 hours ago",
      icon: Star,
    },
    {
      title: "Read article: Managing Anxiety",
      time: "1 day ago",
      icon: BookOpen,
    },
    {
      title: "Joined community discussion",
      time: "2 days ago",
      icon: Users,
    },
  ]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Navigation currentPath="/dashboard" />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${roleConfig.color} rounded-full flex items-center justify-center`}
                  >
                    <WelcomeIcon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{roleConfig.title}</h1>
                    <p className="text-lg text-gray-600">{roleConfig.subtitle}</p>
                    {user?.firstName && <p className="text-sm text-gray-500 mt-1">Welcome back, {user.firstName}!</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredActions.map((action) => {
                  const ActionIcon = action.icon
                  return (
                    <Link key={action.title} href={action.href}>
                      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center`}>
                              <ActionIcon className="h-6 w-6" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                              <p className="text-gray-600 text-sm">{action.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const ActivityIcon = activity.icon
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <ActivityIcon className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <div className="flex items-center space-x-1 text-xs text-gray-500">
                            <Clock className="h-3 w-3" />
                            <span>{activity.time}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mt-6">
                <CardHeader>
                  <CardTitle className="text-lg">This Week</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Sessions completed</span>
                    <span className="text-lg font-semibold text-blue-600">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Resources read</span>
                    <span className="text-lg font-semibold text-green-600">7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Community posts</span>
                    <span className="text-lg font-semibold text-purple-600">2</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
