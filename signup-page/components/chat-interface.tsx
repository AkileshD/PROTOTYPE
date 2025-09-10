"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, Loader2 } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { aiService, type ChatMessage, type ChatSession } from "@/lib/ai-service"

interface ChatInterfaceProps {
  sessionId?: string
  onSessionCreate?: (session: ChatSession) => void
}

export function ChatInterface({ sessionId, onSessionCreate }: ChatInterfaceProps) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(sessionId || null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initialize chat session
  useEffect(() => {
    const initializeChat = async () => {
      if (currentSessionId) {
        const session = await aiService.getSession(currentSessionId)
        if (session) {
          setMessages(session.messages)
        }
      } else {
        // Create new session
        const session = await aiService.createSession(user?.id || "anonymous")
        setCurrentSessionId(session.id)
        setMessages(session.messages)
        onSessionCreate?.(session)
      }
    }

    initializeChat()
  }, [currentSessionId, user?.id, onSessionCreate])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages, isTyping])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentSessionId || isLoading) return

    const messageContent = inputValue.trim()
    setInputValue("")
    setIsLoading(true)
    setIsTyping(true)

    try {
      // Add user message immediately
      const userMessage: ChatMessage = {
        id: `temp_${Date.now()}`,
        content: messageContent,
        role: "user",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])

      // Send to AI service and get response
      const aiResponse = await aiService.sendMessage(currentSessionId, messageContent)

      // Update messages with the complete conversation
      const session = await aiService.getSession(currentSessionId)
      if (session) {
        setMessages(session.messages)
      }
    } catch (error) {
      console.error("Error sending message:", error)
      // Remove the temporary user message on error
      setMessages((prev) => prev.filter((msg) => msg.id !== `temp_${Date.now()}`))
    } finally {
      setIsLoading(false)
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
            >
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback
                  className={
                    message.role === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                      : "bg-gradient-to-r from-green-500 to-teal-500 text-white"
                  }
                >
                  {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>

              <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                <Card
                  className={`${
                    message.role === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0"
                      : "bg-white/80 backdrop-blur-sm border-gray-200"
                  } shadow-sm`}
                >
                  <CardContent className="p-3">
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.role === "user" ? "text-blue-100" : "text-gray-500"}`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3">
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-sm">
                <CardContent className="p-3">
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 ml-2">AI is typing...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white/80 backdrop-blur-sm p-4">
        <div className="flex items-center space-x-2">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={isLoading}
            className="flex-1 h-12 rounded-xl border-gray-200 bg-white/80 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          This AI assistant provides general support. For urgent matters, please contact a mental health professional.
        </p>
      </div>
    </div>
  )
}
