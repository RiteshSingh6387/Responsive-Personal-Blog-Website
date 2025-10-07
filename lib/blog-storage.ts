"use client"

import type { BlogPost } from "./blog-data"
import { blogPosts } from "./blog-data"

const STORAGE_KEY = "blog_posts"

function notifyPostsUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("postsUpdated"))
  }
}

export function initializeStorage() {
  if (typeof window === "undefined") return

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogPosts))
  }
}

export function getAllPostsFromStorage(): BlogPost[] {
  if (typeof window === "undefined") return blogPosts

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    initializeStorage()
    return blogPosts
  }

  try {
    return JSON.parse(stored)
  } catch {
    return blogPosts
  }
}

function savePostsToStorage(posts: BlogPost[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
  notifyPostsUpdated()
  // Force a full reload so all pages reflect the latest local database immediately
  setTimeout(() => {
    try {
      window.location.reload()
    } catch {}
  }, 0)
}

export function createPost(post: Omit<BlogPost, "id">): { success: boolean; id: string } {
  const posts = getAllPostsFromStorage()

  const base = post.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  let candidate = base || "post"
  let n = 2
  // Ensure unique id
  const exists = (id: string) => posts.some((p) => p.id === id)
  while (exists(candidate)) {
    candidate = `${base}-${n++}`
  }

  const newPost: BlogPost = {
    ...post,
    id: candidate,
  }

  posts.unshift(newPost)
  savePostsToStorage(posts)

  return { success: true, id: candidate }
}

export function updatePost(id: string, post: Omit<BlogPost, "id">): { success: boolean; error?: string } {
  const posts = getAllPostsFromStorage()
  const index = posts.findIndex((p) => p.id === id)

  if (index === -1) {
    return { success: false, error: "Post not found" }
  }

  posts[index] = { ...post, id }
  savePostsToStorage(posts)

  return { success: true }
}

export function deletePost(id: string): { success: boolean } {
  const posts = getAllPostsFromStorage()
  const filtered = posts.filter((p) => p.id !== id)
  savePostsToStorage(filtered)

  return { success: true }
}

export function getPostByIdFromStorage(id: string): BlogPost | undefined {
  const posts = getAllPostsFromStorage()
  return posts.find((post) => post.id === id)
}

export const getPostById = getPostByIdFromStorage
