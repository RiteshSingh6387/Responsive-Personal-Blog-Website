"use server"

import { revalidatePath } from "next/cache"
import type { BlogPost } from "./blog-data"
import { blogPosts } from "./blog-data"

// In-memory storage (in a real app, this would be a database)
let posts = [...blogPosts]

export async function createPost(post: Omit<BlogPost, "id">) {
  const id = post.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  const newPost: BlogPost = {
    ...post,
    id,
  }

  posts.unshift(newPost)
  revalidatePath("/")
  revalidatePath("/admin")

  return { success: true, id }
}

export async function updatePost(id: string, post: Omit<BlogPost, "id">) {
  const index = posts.findIndex((p) => p.id === id)

  if (index === -1) {
    return { success: false, error: "Post not found" }
  }

  posts[index] = { ...post, id }
  revalidatePath("/")
  revalidatePath("/admin")
  revalidatePath(`/post/${id}`)

  return { success: true }
}

export async function deletePost(id: string) {
  posts = posts.filter((p) => p.id !== id)
  revalidatePath("/")
  revalidatePath("/admin")

  return { success: true }
}

export async function getAllPostsFromServer() {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getPostByIdFromServer(id: string) {
  return posts.find((post) => post.id === id)
}
