"use client"

import type { BlogPost } from "@/lib/blog-data"
import { useRouter } from "next/navigation"
import { deletePost } from "@/lib/blog-storage"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface PostListProps {
  posts: BlogPost[]
  onPostsChange?: () => void
}

export function PostList({ posts, onPostsChange }: PostListProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) {
      return
    }

    setDeletingId(id)
    deletePost(id)
    setDeletingId(null)

    if (onPostsChange) {
      onPostsChange()
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Title</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Category</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Date</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Read Time</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">{post.title}</div>
                  <div className="text-sm text-muted-foreground line-clamp-1">{post.excerpt}</div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{post.category}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{post.date}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{post.readTime}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/admin/edit/${post.id}`)}
                      className="text-xs"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(post.id)}
                      disabled={deletingId === post.id}
                      className="text-xs text-destructive hover:text-destructive"
                    >
                      {deletingId === post.id ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
