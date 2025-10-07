import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import { AdminHeader } from "@/components/admin-header"
import { EditPostWrapper } from "@/components/edit-post-wrapper"

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect("/admin/login")
  }

  const { id } = await params

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Edit Post</h1>
          <p className="text-muted-foreground">Update your blog post</p>
        </div>

        <EditPostWrapper postId={id} />
      </main>
    </div>
  )
}
