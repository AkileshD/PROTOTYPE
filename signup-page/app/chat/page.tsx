"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { ChatInterface } from "@/components/chat-interface"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Plus, Clock, Bot } from "lucide-react"
import { aiService, type ChatSession } from "@/lib/ai-service"
import { useAuth } from "@/hooks/use-auth"

export default function ChatPage() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load chat sessions
  useEffect(() => {
    const loadSessions = async () => {
      if (user?.id) {
        const userSessions = await aiService.getSessions(user.id)
        setSessions(userSessions)

        // Set the most recent session as active, or create new one if none exist
        if (userSessions.length > 0) {
          setActiveSessionId(userSessions[0].id)
        }
      }
      setIsLoading(false)
    }

    loadSessions()
  }, [user?.id])

  const handleNewChat = async () => {
    if (user?.id) {
      const newSession = await aiService.createSession(user.id)
      setSessions((prev) => [newSession, ...prev])
      setActiveSessionId(newSession.id)
    }
  }

  const handleSessionCreate = (session: ChatSession) => {
    setSessions((prev) => {
      const exists = prev.find((s) => s.id === session.id)
      if (exists) return prev
      return [session, ...prev]
    })
  }

  const formatSessionTime = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return "Just now"
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const getSessionPreview = (session: ChatSession) => {
    const lastMessage = session.messages[session.messages.length - 1]
    if (lastMessage?.role === "user") {
      return lastMessage.content.substring(0, 50) + (lastMessage.content.length > 50 ? "..." : "")
    }
    return "New conversation"
  }

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Navigation currentPath="/chat" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)]">
            {/* Chat Sessions Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg h-full flex flex-col">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <MessageCircle className="h-5 w-5" />
                      <span>Conversations</span>
                    </CardTitle>
                    <Button
                      onClick={handleNewChat}
                      size="sm"
                      className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-full">
                    <div className="space-y-2 p-4 pt-0">
                      {sessions.length === 0 ? (
                        <div className="text-center py-8">
                          <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500 text-sm">No conversations yet</p>
                          <p className="text-gray-400 text-xs mt-1">Start a new chat to begin</p>
                        </div>
                      ) : (
                        sessions.map((session) => (
                          <Button
                            key={session.id}
                            variant={activeSessionId === session.id ? "secondary" : "ghost"}
                            className={`w-full justify-start text-left h-auto p-3 ${
                              activeSessionId === session.id ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                            }`}
                            onClick={() => setActiveSessionId(session.id)}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <Badge variant="outline" className="text-xs">
                                  {session.messages.length} messages
                                </Badge>
                                <div className="flex items-center space-x-1 text-xs text-gray-500">
                                  <Clock className="h-3 w-3" />
                                  <span>{formatSessionTime(session.updatedAt)}</span>
                                </div>
                              </div>
                              <p className="text-sm text-gray-600 truncate">{getSessionPreview(session)}</p>
                            </div>
                          </Button>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg h-full">
                {activeSessionId ? (
                  <ChatInterface
                    key={activeSessionId}
                    sessionId={activeSessionId}
                    onSessionCreate={handleSessionCreate}
                  />
                ) : (
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Bot className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-700 mb-2">Welcome to AI Assistant</h3>
                      <p className="text-gray-500 mb-6 max-w-md">
                        I'm here to provide mental health support and guidance. Start a conversation to begin your
                        wellness journey.
                      </p>
                      <Button
                        onClick={handleNewChat}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Start New Conversation
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
