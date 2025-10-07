import Link from "next/link"
import type { BlogPost } from "@/lib/blog-data"
import Image from "next/image"

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group">
      <Link href={`/post/${post.id}`} className="block">
        {post.image && (
          <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-lg bg-muted">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-primary">{post.category}</span>
            <span>•</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h2 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors text-balance">
            {post.title}
          </h2>

          <p className="text-muted-foreground leading-relaxed text-pretty">{post.excerpt}</p>

          <div className="flex items-center text-sm font-medium text-primary pt-2">
            Read more
            <svg
              className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </article>
  )
}
