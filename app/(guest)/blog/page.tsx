import Link from "next/link"
import { Calendar, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/lib/mock-data"

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Travel Blog</h1>
        <p className="max-w-3xl text-lg text-muted-foreground leading-relaxed">
          Discover travel tips, destination guides, and stories from Ghana and beyond
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Card key={post.id} className="overflow-hidden">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="h-48 w-full object-cover" />
            <CardContent className="pt-6">
              <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {post.category}
              </div>
              <h2 className="mb-3 text-xl font-semibold leading-tight text-pretty">{post.title}</h2>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">{post.excerpt}</p>
              <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="bg-transparent" asChild>
                <Link href={`/blog/${post.id}`}>Read More</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
