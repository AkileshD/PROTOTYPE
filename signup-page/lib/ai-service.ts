// Mock AI service for mental health chatbot
// In production, this would integrate with a real AI service

export interface ChatMessage {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
  isTyping?: boolean
}

export interface ChatSession {
  id: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

class AIService {
  private sessions: Map<string, ChatSession> = new Map()

  // Mock responses for mental health support
  private responses = [
    "I understand you're going through a difficult time. It's completely normal to feel this way, and I'm here to support you.",
    "Thank you for sharing that with me. Your feelings are valid, and it takes courage to reach out for support.",
    "It sounds like you're dealing with a lot right now. Let's explore some coping strategies that might help you feel more grounded.",
    "I hear you, and I want you to know that you're not alone in this. Many people experience similar challenges.",
    "That's a great question. Mental health is just as important as physical health, and seeking support shows strength.",
    "I'm glad you're taking steps to prioritize your wellbeing. What specific areas would you like to focus on today?",
    "It's wonderful that you're being proactive about your mental health. Self-awareness is the first step toward positive change.",
    "Remember, healing isn't linear, and it's okay to have ups and downs. Progress comes in many forms.",
    "Have you tried any mindfulness or breathing exercises? These can be helpful tools for managing stress and anxiety.",
    "It might be beneficial to speak with a licensed counselor or therapist about this. Would you like me to help you find resources?",
  ]

  private getRandomResponse(): string {
    return this.responses[Math.floor(Math.random() * this.responses.length)]
  }

  async createSession(userId: string): Promise<ChatSession> {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const session: ChatSession = {
      id: sessionId,
      messages: [
        {
          id: `msg_${Date.now()}`,
          content:
            "Hello! I'm your AI mental health assistant. I'm here to provide support, resources, and a safe space to talk. How are you feeling today?",
          role: "assistant",
          timestamp: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.sessions.set(sessionId, session)
    return session
  }

  async getSession(sessionId: string): Promise<ChatSession | null> {
    return this.sessions.get(sessionId) || null
  }

  async sendMessage(sessionId: string, content: string): Promise<ChatMessage> {
    const session = this.sessions.get(sessionId)
    if (!session) {
      throw new Error("Session not found")
    }

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      content,
      role: "user",
      timestamp: new Date(),
    }

    session.messages.push(userMessage)

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

    // Generate AI response
    const aiResponse: ChatMessage = {
      id: `msg_${Date.now()}_ai`,
      content: this.getRandomResponse(),
      role: "assistant",
      timestamp: new Date(),
    }

    session.messages.push(aiResponse)
    session.updatedAt = new Date()

    this.sessions.set(sessionId, session)
    return aiResponse
  }

  async getSessions(userId: string): Promise<ChatSession[]> {
    // In a real implementation, this would filter by userId
    return Array.from(this.sessions.values()).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  }
}

export const aiService = new AIService()
