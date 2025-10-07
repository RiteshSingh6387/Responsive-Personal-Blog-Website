import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8 text-balance">
              About Scribe
            </h1>

            <div className="space-y-6 text-foreground leading-relaxed">
              <p className="text-lg text-pretty">
                Welcome to Scribe, a simple and elegant space for sharing thoughts, stories, and ideas that matter.
              </p>

              <p className="text-pretty">
                This blog was created with the belief that great writing deserves great presentation. Every element has
                been carefully considered to create a reading experience that's both beautiful and distraction-free.
              </p>

              <p className="text-pretty">
                Whether you're here to explore design principles, dive into development techniques, or simply enjoy
                thoughtful writing, I hope you find something that resonates with you.
              </p>

              <div className="pt-8 border-t border-border mt-12">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">About the Author</h2>
                <p className="text-pretty">
                  Sarah Mitchell is a designer and developer passionate about creating accessible, beautiful digital
                  experiences. With over a decade of experience in the field, she writes about the intersection of
                  design, technology, and human experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
