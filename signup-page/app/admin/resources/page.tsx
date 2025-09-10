"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BookOpen,
  Video,
  Headphones,
  FileText,
  ExternalLink,
  Plus,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Save,
  X,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { resourceService, type Resource, type ResourceCategory } from "@/lib/resource-service"

const resourceTypeIcons = {
  article: BookOpen,
  video: Video,
  audio: Headphones,
  document: FileText,
  link: ExternalLink,
}

export default function AdminResourcesPage() {
  const { user } = useAuth()
  const [resources, setResources] = useState<Resource[]>([])
  const [categories, setCategories] = useState<ResourceCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<Resource | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState("")

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    resourceType: "article" as Resource["resourceType"],
    category: "",
    tags: "",
    isPublished: true,
    externalUrl: "",
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [resourcesData, categoriesData] = await Promise.all([
        resourceService.getResources(),
        resourceService.getCategories(),
      ])
      setResources(resourcesData)
      setCategories(categoriesData)
    } catch (error) {
      console.error("Error loading resources:", error)
      setMessage("Error loading resources")
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      content: "",
      resourceType: "article",
      category: "",
      tags: "",
      isPublished: true,
      externalUrl: "",
    })
    setEditingResource(null)
  }

  const handleEdit = (resource: Resource) => {
    setEditingResource(resource)
    setFormData({
      title: resource.title,
      description: resource.description,
      content: resource.content,
      resourceType: resource.resourceType,
      category: resource.category,
      tags: resource.tags.join(", "),
      isPublished: resource.isPublished,
      externalUrl: resource.externalUrl || "",
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    if (!formData.title || !formData.description || !formData.category) {
      setMessage("Please fill in all required fields")
      return
    }

    setIsSaving(true)
    setMessage("")

    try {
      const resourceData = {
        title: formData.title,
        description: formData.description,
        content: formData.content,
        resourceType: formData.resourceType,
        category: formData.category,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        isPublished: formData.isPublished,
        externalUrl: formData.externalUrl || undefined,
        authorId: user?.id || "unknown",
        authorName: user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.email || "Unknown",
      }

      if (editingResource) {
        await resourceService.updateResource(editingResource.id, resourceData)
        setMessage("Resource updated successfully!")
      } else {
        await resourceService.createResource(resourceData)
        setMessage("Resource created successfully!")
      }

      await loadData()
      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      console.error("Error saving resource:", error)
      setMessage("Error saving resource")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resource?")) return

    try {
      await resourceService.deleteResource(id)
      await loadData()
      setMessage("Resource deleted successfully!")
    } catch (error) {
      console.error("Error deleting resource:", error)
      setMessage("Error deleting resource")
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
  }

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["admin", "counsellor", "therapist"]}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["admin", "counsellor", "therapist"]}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Navigation currentPath="/admin" />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Resource Management</h1>
              <p className="text-gray-600">Create and manage mental health resources</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={resetForm}
                  className="mt-4 md:mt-0 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingResource ? "Edit Resource" : "Create New Resource"}</DialogTitle>
                  <DialogDescription>
                    {editingResource
                      ? "Update the resource information below."
                      : "Fill in the details to create a new resource."}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Resource title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resourceType">Type *</Label>
                      <Select
                        value={formData.resourceType}
                        onValueChange={(value: Resource["resourceType"]) =>
                          setFormData({ ...formData, resourceType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="article">Article</SelectItem>
                          <SelectItem value="video">Video</SelectItem>
                          <SelectItem value="audio">Audio</SelectItem>
                          <SelectItem value="document">Document</SelectItem>
                          <SelectItem value="link">External Link</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Brief description of the resource"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="Full content or summary"
                      rows={5}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tags">Tags</Label>
                      <Input
                        id="tags"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        placeholder="tag1, tag2, tag3"
                      />
                    </div>
                  </div>

                  {formData.resourceType === "link" && (
                    <div className="space-y-2">
                      <Label htmlFor="externalUrl">External URL</Label>
                      <Input
                        id="externalUrl"
                        type="url"
                        value={formData.externalUrl}
                        onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                        placeholder="https://example.com"
                      />
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="published"
                      checked={formData.isPublished}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPublished: checked })}
                    />
                    <Label htmlFor="published">Publish immediately</Label>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isSaving}>
                    <Save className="h-4 w-4 mr-2" />
                    {isSaving ? "Saving..." : editingResource ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {message && (
            <Alert className="mb-6">
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {/* Resources Table */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle>All Resources ({resources.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {resources.map((resource) => {
                      const TypeIcon = resourceTypeIcons[resource.resourceType]
                      const category = categories.find((c) => c.id === resource.category)

                      return (
                        <TableRow key={resource.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{resource.title}</div>
                              <div className="text-sm text-gray-500 truncate max-w-xs">{resource.description}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <TypeIcon className="h-4 w-4 text-gray-500" />
                              <span className="capitalize">{resource.resourceType}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={category?.color || "bg-gray-100 text-gray-700"}>
                              {category?.name || resource.category}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={resource.isPublished ? "default" : "secondary"}>
                              {resource.isPublished ? "Published" : "Draft"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-3 w-3 text-gray-500" />
                              <span>{resource.viewCount}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(resource.createdAt)}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(resource)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(resource.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>

              {resources.length === 0 && (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">No resources yet</h3>
                  <p className="text-gray-500">Create your first resource to get started.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
}
