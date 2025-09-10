// Mock resource service for mental health resources
// In production, this would integrate with a real database

export interface Resource {
  id: string
  title: string
  description: string
  content: string
  resourceType: "article" | "video" | "audio" | "document" | "link"
  category: string
  tags: string[]
  authorId: string
  authorName: string
  isPublished: boolean
  viewCount: number
  createdAt: Date
  updatedAt: Date
  imageUrl?: string
  externalUrl?: string
}

export interface ResourceCategory {
  id: string
  name: string
  description: string
  color: string
}

class ResourceService {
  private resources: Map<string, Resource> = new Map()
  private categories: ResourceCategory[] = [
    {
      id: "anxiety",
      name: "Anxiety & Stress",
      description: "Resources for managing anxiety and stress",
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: "depression",
      name: "Depression",
      description: "Support and guidance for depression",
      color: "bg-purple-100 text-purple-700",
    },
    {
      id: "mindfulness",
      name: "Mindfulness & Meditation",
      description: "Practices for mindfulness and meditation",
      color: "bg-green-100 text-green-700",
    },
    {
      id: "relationships",
      name: "Relationships",
      description: "Building healthy relationships",
      color: "bg-pink-100 text-pink-700",
    },
    {
      id: "self-care",
      name: "Self-Care",
      description: "Self-care practices and wellness",
      color: "bg-orange-100 text-orange-700",
    },
    {
      id: "crisis",
      name: "Crisis Support",
      description: "Emergency resources and crisis support",
      color: "bg-red-100 text-red-700",
    },
  ]

  constructor() {
    this.initializeMockData()
  }

  private initializeMockData() {
    const mockResources: Omit<Resource, "id" | "createdAt" | "updatedAt">[] = [
      {
        title: "Understanding Anxiety: A Comprehensive Guide",
        description: "Learn about the different types of anxiety disorders and effective coping strategies.",
        content: "Anxiety is a natural response to stress, but when it becomes overwhelming...",
        resourceType: "article",
        category: "anxiety",
        tags: ["anxiety", "coping", "mental health"],
        authorId: "admin1",
        authorName: "Dr. Sarah Johnson",
        isPublished: true,
        viewCount: 245,
        imageUrl: "/anxiety-support-illustration.jpg",
      },
      {
        title: "5-Minute Breathing Exercise for Stress Relief",
        description: "A quick guided breathing exercise to help reduce stress and anxiety.",
        content: "This simple breathing technique can be done anywhere...",
        resourceType: "audio",
        category: "mindfulness",
        tags: ["breathing", "stress relief", "meditation"],
        authorId: "admin1",
        authorName: "Dr. Sarah Johnson",
        isPublished: true,
        viewCount: 189,
        imageUrl: "/meditation-breathing.png",
      },
      {
        title: "Building Resilience in Difficult Times",
        description: "Strategies for developing emotional resilience and bouncing back from challenges.",
        content: "Resilience is not about avoiding difficulties, but learning how to navigate them...",
        resourceType: "video",
        category: "self-care",
        tags: ["resilience", "emotional health", "coping"],
        authorId: "counsellor1",
        authorName: "Michael Chen",
        isPublished: true,
        viewCount: 156,
        imageUrl: "/resilience-strength-illustration.jpg",
      },
      {
        title: "Healthy Communication in Relationships",
        description: "Learn effective communication techniques for stronger, healthier relationships.",
        content: "Good communication is the foundation of any healthy relationship...",
        resourceType: "article",
        category: "relationships",
        tags: ["communication", "relationships", "conflict resolution"],
        authorId: "therapist1",
        authorName: "Dr. Emily Rodriguez",
        isPublished: true,
        viewCount: 203,
        imageUrl: "/healthy-communication-illustration.jpg",
      },
      {
        title: "Crisis Helpline Numbers",
        description: "Important contact information for mental health crisis support.",
        content: "If you're in crisis, please reach out for help immediately...",
        resourceType: "document",
        category: "crisis",
        tags: ["crisis", "emergency", "helpline"],
        authorId: "admin1",
        authorName: "Platform Admin",
        isPublished: true,
        viewCount: 89,
        imageUrl: "/crisis-support-helpline.jpg",
      },
      {
        title: "Managing Depression: Daily Strategies",
        description: "Practical daily strategies for managing depression symptoms.",
        content: "Depression affects everyone differently, but there are proven strategies...",
        resourceType: "article",
        category: "depression",
        tags: ["depression", "daily habits", "self-help"],
        authorId: "therapist1",
        authorName: "Dr. Emily Rodriguez",
        isPublished: true,
        viewCount: 167,
        imageUrl: "/depression-support-daily-habits.jpg",
      },
    ]

    mockResources.forEach((resource, index) => {
      const id = `resource_${index + 1}`
      const fullResource: Resource = {
        ...resource,
        id,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last 7 days
      }
      this.resources.set(id, fullResource)
    })
  }

  async getResources(filters?: {
    category?: string
    resourceType?: string
    tags?: string[]
    search?: string
    published?: boolean
  }): Promise<Resource[]> {
    let resources = Array.from(this.resources.values())

    if (filters) {
      if (filters.published !== undefined) {
        resources = resources.filter((r) => r.isPublished === filters.published)
      }
      if (filters.category) {
        resources = resources.filter((r) => r.category === filters.category)
      }
      if (filters.resourceType) {
        resources = resources.filter((r) => r.resourceType === filters.resourceType)
      }
      if (filters.tags && filters.tags.length > 0) {
        resources = resources.filter((r) => filters.tags!.some((tag) => r.tags.includes(tag)))
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        resources = resources.filter(
          (r) =>
            r.title.toLowerCase().includes(searchLower) ||
            r.description.toLowerCase().includes(searchLower) ||
            r.tags.some((tag) => tag.toLowerCase().includes(searchLower)),
        )
      }
    }

    return resources.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async getResource(id: string): Promise<Resource | null> {
    const resource = this.resources.get(id)
    if (resource) {
      // Increment view count
      resource.viewCount += 1
      this.resources.set(id, resource)
    }
    return resource || null
  }

  async createResource(resource: Omit<Resource, "id" | "createdAt" | "updatedAt" | "viewCount">): Promise<Resource> {
    const id = `resource_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const newResource: Resource = {
      ...resource,
      id,
      viewCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.resources.set(id, newResource)
    return newResource
  }

  async updateResource(id: string, updates: Partial<Resource>): Promise<Resource | null> {
    const resource = this.resources.get(id)
    if (!resource) return null

    const updatedResource = {
      ...resource,
      ...updates,
      id, // Ensure ID doesn't change
      updatedAt: new Date(),
    }

    this.resources.set(id, updatedResource)
    return updatedResource
  }

  async deleteResource(id: string): Promise<boolean> {
    return this.resources.delete(id)
  }

  getCategories(): ResourceCategory[] {
    return this.categories
  }

  async getResourcesByAuthor(authorId: string): Promise<Resource[]> {
    return Array.from(this.resources.values())
      .filter((r) => r.authorId === authorId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }
}

export const resourceService = new ResourceService()
