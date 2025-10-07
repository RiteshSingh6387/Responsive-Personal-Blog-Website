"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { BlogPost } from "@/lib/blog-data"
import { getPostById, initializeStorage } from "@/lib/blog-storage"
import { PostForm } from "@/components/post-form"

interface EditPostWrapperProps {
  postId: string
}

export function EditPostWrapper({ postId }: EditPostWrapperProps) {
  const router = useRouter()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeStorage()
    const foundPost = getPostById(postId)

    if (!foundPost) {
      router.push("/admin")
      return
    }

    setPost(foundPost)
    setLoading(false)
  }, [postId, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Loading post...</p>
      </div>
    )
  }

  if (!post) {
    return null
  }

  return <PostForm post={post} />
}
