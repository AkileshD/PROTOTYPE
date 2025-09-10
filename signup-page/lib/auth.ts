// Mock authentication system for development
// In production, this would integrate with Supabase Auth

export interface User {
  id: string
  email: string
  role: "student" | "counsellor" | "therapist" | "volunteer" | "admin"
  firstName?: string
  lastName?: string
  profilePicture?: string
  isVerified: boolean
  createdAt: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Mock user data for development
const mockUsers: User[] = [
  {
    id: "1",
    email: "student@example.com",
    role: "student",
    firstName: "Alex",
    lastName: "Student",
    isVerified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    email: "counsellor@example.com",
    role: "counsellor",
    firstName: "Sarah",
    lastName: "Counsellor",
    isVerified: true,
    createdAt: new Date().toISOString(),
  },
]

class AuthService {
  private storageKey = "mental-health-auth"

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null

    try {
      const stored = localStorage.getItem(this.storageKey)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  }

  async signUp(
    email: string,
    password: string,
    role: User["role"],
  ): Promise<{ user: User | null; error: string | null }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const existingUser = mockUsers.find((u) => u.email === email)
    if (existingUser) {
      return { user: null, error: "User already exists with this email" }
    }

    // Create new user
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      isVerified: false,
      createdAt: new Date().toISOString(),
    }

    // Store in localStorage
    localStorage.setItem(this.storageKey, JSON.stringify(newUser))

    return { user: newUser, error: null }
  }

  async signIn(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Find user
    const user = mockUsers.find((u) => u.email === email)
    if (!user) {
      return { user: null, error: "Invalid email or password" }
    }

    // Store in localStorage
    localStorage.setItem(this.storageKey, JSON.stringify(user))

    return { user, error: null }
  }

  async signOut(): Promise<void> {
    localStorage.removeItem(this.storageKey)
  }

  async updateProfile(updates: Partial<User>): Promise<{ user: User | null; error: string | null }> {
    const currentUser = this.getCurrentUser()
    if (!currentUser) {
      return { user: null, error: "Not authenticated" }
    }

    const updatedUser = { ...currentUser, ...updates }
    localStorage.setItem(this.storageKey, JSON.stringify(updatedUser))

    return { user: updatedUser, error: null }
  }
}

export const authService = new AuthService()
