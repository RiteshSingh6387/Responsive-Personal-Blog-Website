"use client"

import { useRouter } from "next/navigation"
import { logout } from "@/lib/auth"
import { Button } from "@/components/ui/button"

export function AdminHeader() {
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/")
    router.refresh()
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <a href="/admin" className="font-serif text-xl font-bold text-foreground">
              Admin Panel
            </a>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </a>
              <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                View Site
              </a>
            </nav>
          </div>

          <Button onClick={handleLogout} variant="outline" size="sm">
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
