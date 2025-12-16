import Link from "next/link"
import { ArrowRight, Check, Star, MessageSquare, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { InputGroup, InputGroupInput, InputGroupButton } from "@/components/ui/input-group"
import { TourCardEnhanced } from "@/components/tour-card-enhanced"
import { TestimonialSlider } from "@/components/testimonial-slider"
import { StatsSection } from "@/components/stats-section"
import { tours, testimonials } from "@/lib/mock-data"

export default function HomePage() {
  const featuredTours = tours.slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[700px] items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/ghana-beach-paradise.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/40 via-background/60 to-secondary/30 backdrop-blur-[2px]" />

        <div className="container relative z-10 mx-auto px-4 py-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Experience Authentic Ghana</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-balance md:text-6xl lg:text-7xl">
            Discover the Beauty
            <br />
            of <span className="text-primary">Ghana</span>
          </h1>

          <p className="mb-8 text-lg text-foreground/80 md:text-xl max-w-2xl mx-auto text-balance leading-relaxed">
            Explore stunning landscapes, rich cultural heritage, and unforgettable adventures across the jewel of West
            Africa
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="shadow-lg">
              <Link href="/tours">
                Explore Tours
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="backdrop-blur-sm bg-background/50">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <StatsSection />
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Popular Destinations
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Featured Tours</h2>
            <p className="text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Hand-picked experiences showcasing the best of Ghana
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map((tour) => (
              <TourCardEnhanced key={tour.id} {...tour} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/tours">View All Tours</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gradient-to-br from-muted/50 via-background to-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Why Choose Ghana Tours</h2>
            <p className="text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              We're committed to providing exceptional travel experiences
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 transition-all hover:shadow-lg hover:border-primary/50">
              <CardContent className="flex flex-col items-center pt-8 pb-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/5">
                  <Check className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Expert Guides</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Knowledgeable local guides who bring Ghana's history and culture to life
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 transition-all hover:shadow-lg hover:border-secondary/50">
              <CardContent className="flex flex-col items-center pt-8 pb-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 ring-4 ring-secondary/5">
                  <Star className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Premium Quality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Carefully curated tours with attention to comfort, safety, and authenticity
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 transition-all hover:shadow-lg hover:border-accent/50">
              <CardContent className="flex flex-col items-center pt-8 pb-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 ring-4 ring-accent/10">
                  <MessageSquare className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">24/7 Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Round-the-clock customer support before, during, and after your tour
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Testimonials
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">What Our Travelers Say</h2>
            <p className="text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Real experiences from real travelers
            </p>
          </div>
          <div className="mx-auto max-w-4xl">
            <TestimonialSlider testimonials={testimonials} />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-secondary py-16 text-primary-foreground md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Stay Updated</h2>
          <p className="mb-8 text-primary-foreground/90 text-balance max-w-2xl mx-auto leading-relaxed">
            Subscribe to our newsletter for exclusive deals, travel tips, and destination guides
          </p>
          <div className="mx-auto max-w-md">
            <InputGroup>
              <InputGroupInput
                type="email"
                placeholder="Enter your email"
                className="bg-background text-foreground h-12"
              />
              <InputGroupButton variant="secondary" className="h-12 px-6">
                Subscribe
              </InputGroupButton>
            </InputGroup>
          </div>
        </div>
      </section>
    </div>
  )
}
