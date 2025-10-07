export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  category: string
  image?: string
}

export const blogPosts: BlogPost[] = [
  {
    id: "the-art-of-minimalism",
    title: "The Art of Minimalism in Modern Design",
    excerpt:
      "Exploring how less can truly be more when it comes to creating meaningful digital experiences that resonate with users.",
    content: `Minimalism isn't just about removing elements—it's about finding the essence of what matters. In modern design, we're constantly battling between feature richness and simplicity.

The key is understanding that minimalism doesn't mean sacrificing functionality. Instead, it means being intentional about every element we include. Each component should serve a purpose, each word should carry meaning.

When we strip away the unnecessary, we create space for what truly matters. We allow our users to focus, to breathe, to engage with our content without distraction. This is the true art of minimalism—creating clarity through constraint.

In my years of designing digital experiences, I've learned that the most powerful designs are often the simplest. They don't shout for attention; they earn it through elegance and purpose.`,
    author: "Sarah Mitchell",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Design",
    image: "/minimalist-modern-design-abstract.jpg",
  },
  {
    id: "building-accessible-web",
    title: "Building an Accessible Web for Everyone",
    excerpt:
      "Why accessibility isn't just a feature—it's a fundamental responsibility we have as creators of digital experiences.",
    content: `Accessibility is often treated as an afterthought, a checklist item to complete before launch. But this perspective misses the point entirely. Accessibility is about people—real people who interact with our creations every day.

When we build accessible websites, we're not just following guidelines. We're opening doors, creating opportunities, and ensuring that everyone can participate in the digital world we're creating.

Consider this: over 1 billion people worldwide live with some form of disability. That's not a niche audience—that's a significant portion of humanity. And beyond permanent disabilities, we all experience temporary or situational limitations. A broken arm, bright sunlight on a screen, or simply aging all affect how we interact with technology.

The beautiful thing about accessible design is that it benefits everyone. Clear navigation helps all users find what they need. Readable text improves comprehension for everyone. Keyboard navigation makes interfaces more efficient for power users.

Building accessible experiences isn't harder—it just requires thinking differently from the start.`,
    author: "Sarah Mitchell",
    date: "2024-01-08",
    readTime: "7 min read",
    category: "Development",
    image: "/accessibility-inclusive-design-web.jpg",
  },
  {
    id: "power-of-typography",
    title: "The Power of Typography in Storytelling",
    excerpt: "How the right typeface can transform your message and create emotional connections with your readers.",
    content: `Typography is the voice of your content. Before a single word is read, the typeface speaks volumes about your message, your brand, and your values.

Think about the last time you read something that truly captivated you. Chances are, the typography played a silent but crucial role in that experience. The right font creates rhythm, establishes hierarchy, and guides the reader's eye through your narrative.

Serif fonts carry tradition and authority. Sans-serif fonts feel modern and clean. Display fonts make bold statements. Each choice tells a story before the story even begins.

But typography isn't just about choosing a pretty font. It's about understanding spacing, scale, and rhythm. It's about creating a visual hierarchy that guides readers naturally through your content. It's about ensuring readability across devices and contexts.

The most powerful typography is invisible—it serves the content without drawing attention to itself. Yet its absence would be immediately felt.`,
    author: "Sarah Mitchell",
    date: "2024-01-01",
    readTime: "6 min read",
    category: "Design",
    image: "/typography-letters-design-elegant.jpg",
  },
  {
    id: "future-of-web-development",
    title: "The Future of Web Development",
    excerpt: "Exploring emerging trends and technologies that are shaping how we build for the web in 2024 and beyond.",
    content: `Web development is evolving faster than ever. What was cutting-edge last year is standard practice today, and tomorrow's innovations are already taking shape in labs and beta releases around the world.

We're seeing a convergence of technologies that blur the lines between native and web applications. Progressive Web Apps continue to mature, offering app-like experiences without the friction of app stores. WebAssembly is bringing near-native performance to the browser, opening doors for applications we never thought possible on the web.

AI is becoming an integral part of the development process—not replacing developers, but augmenting our capabilities. From intelligent code completion to automated testing and optimization, AI tools are making us more productive and helping us focus on the creative aspects of our work.

But perhaps the most exciting trend is the renewed focus on web fundamentals. After years of increasing complexity, we're seeing a return to progressive enhancement, semantic HTML, and performance-first development. We're remembering that the web's greatest strength is its universality.

The future of web development isn't about chasing the newest framework—it's about building experiences that are fast, accessible, and resilient.`,
    author: "Sarah Mitchell",
    date: "2023-12-20",
    readTime: "8 min read",
    category: "Development",
    image: "/future-technology-web-development-code.jpg",
  },
  {
    id: "creative-process",
    title: "Finding Inspiration in the Creative Process",
    excerpt: "A personal reflection on where ideas come from and how to nurture creativity in our daily work.",
    content: `Creativity isn't a lightning bolt that strikes randomly. It's a muscle we develop through practice, curiosity, and intentional cultivation.

I've learned that inspiration rarely comes when we're staring at a blank screen, willing it to appear. Instead, it emerges during walks, conversations, and moments of play. It comes from reading widely, exploring different disciplines, and allowing ourselves to be curious about the world.

The creative process is messy. It involves false starts, dead ends, and ideas that seem brilliant at midnight but questionable in the morning light. That's not just okay—it's essential. Every "failed" idea teaches us something and brings us closer to the solution that works.

One of my most valuable practices is keeping an idea journal. Not every entry is gold, but the act of capturing thoughts creates a repository of raw material to draw from. Ideas connect and combine in unexpected ways, forming new possibilities.

The key is creating space for creativity. Protecting time for exploration without immediate pressure to produce. Allowing ourselves to play, experiment, and occasionally fail. This is where the magic happens.`,
    author: "Sarah Mitchell",
    date: "2023-12-10",
    readTime: "5 min read",
    category: "Thoughts",
    image: "/creative-inspiration-art-process.jpg",
  },
]

export async function getAllPosts(): Promise<BlogPost[]> {
  const { getAllPostsFromServer } = await import("./blog-actions")
  return getAllPostsFromServer()
}

export async function getPostById(id: string): Promise<BlogPost | undefined> {
  const { getPostByIdFromServer } = await import("./blog-actions")
  return getPostByIdFromServer(id)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category)
}
