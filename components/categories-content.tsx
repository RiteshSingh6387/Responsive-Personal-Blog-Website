"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog-card"
import { getAllPostsFromStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/lib/blog-data"

export function CategoriesContent() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadPosts = () => {
      const allPosts = getAllPostsFromStorage()
      setPosts(allPosts)
      setIsLoading(false)
    }

    loadPosts()

    const handleStorageChange = () => {
      loadPosts()
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("postsUpdated", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("postsUpdated", handleStorageChange)
    }
  }, [])

  // Group posts by category
  const categories = posts.reduce(
    (acc, post) => {
      if (!acc[post.category]) {
        acc[post.category] = []
      }
      acc[post.category].push(post)
      return acc
    },
    {} as Record<string, typeof posts>,
  )

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading categories...</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-12 text-balance">
              Browse by Category
            </h1>

            {Object.keys(categories).length > 0 ? (
              <div className="space-y-16">
                {Object.entries(categories).map(([category, categoryPosts]) => (
                  <section key={category}>
                    <h2 className="font-serif text-3xl font-bold text-foreground mb-8">{category}</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                      {categoryPosts.map((post) => (
                        <BlogCard key={post.id} post={post} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No posts yet. Create your first post in the admin panel!</p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
