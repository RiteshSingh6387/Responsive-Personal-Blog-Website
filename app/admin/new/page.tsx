import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import { AdminHeader } from "@/components/admin-header"
import { PostForm } from "@/components/post-form"

export default async function NewPostPage() {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Create New Post</h1>
          <p className="text-muted-foreground">Write and publish a new blog post</p>
        </div>

        <PostForm />
      </main>
    </div>
  )
}
