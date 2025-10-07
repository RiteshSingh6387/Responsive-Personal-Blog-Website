"use client"

import { useState, useEffect } from "react"
import type { BlogPost } from "@/lib/blog-data"
import { getAllPostsFromStorage, initializeStorage } from "@/lib/blog-storage"
import { PostList } from "@/components/post-list"

export function AdminDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  const loadPosts = () => {
    initializeStorage()
    const allPosts = getAllPostsFromStorage()
    setPosts(allPosts)
    setLoading(false)
  }

  useEffect(() => {
    loadPosts()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Loading posts...</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-1">Total Posts</h2>
            <p className="text-3xl font-bold text-primary">{posts.length}</p>
          </div>
          <a
            href="/admin/new"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create New Post
          </a>
        </div>
      </div>

      <PostList posts={posts} onPostsChange={loadPosts} />
    </>
  )
}
