"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog-card"
import { getAllPostsFromStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/lib/blog-data"

export function HomeContent() {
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
    // Custom event for same-tab updates
    window.addEventListener("postsUpdated", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("postsUpdated", handleStorageChange)
    }
  }, [])

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1)

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading posts...</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Thoughts, stories, and ideas
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                A collection of essays, reflections, and musings on design, development, and the creative process.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="border-b border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="mb-6">
                <span className="text-sm font-medium text-primary">Featured</span>
              </div>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                  <BlogCard post={featuredPost} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Recent Posts */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12">Recent Posts</h2>
            {recentPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {recentPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No posts yet. Create your first post in the admin panel!</p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
