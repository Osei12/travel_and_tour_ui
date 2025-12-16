import { Users, Target, Heart, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl text-balance">About Ghana Tours</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed text-balance">
            We're passionate about showcasing the beauty, culture, and heritage of Ghana to travelers from around the
            world.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2015, Ghana Tours began with a simple mission: to share the incredible experiences that
                  Ghana has to offer with visitors from across the globe. What started as a small operation with just a
                  few local guides has grown into one of Ghana's most trusted tour operators.
                </p>
                <p>
                  Over the years, we've welcomed thousands of travelers who have explored Ghana's rich history, vibrant
                  culture, stunning landscapes, and warm hospitality. Our team of expert guides are all Ghanaian natives
                  who are deeply passionate about their country and committed to providing authentic, meaningful
                  experiences.
                </p>
                <p>
                  Today, we offer a diverse range of tours from historical journeys through Cape Coast and Elmina to
                  wildlife safaris in Mole National Park, cultural experiences in Kumasi, and adventure tours through
                  the Volta Region.
                </p>
              </div>
            </div>
            <div>
              <img
                src="/ghana-cultural-crafts-kente.jpg"
                alt="Ghana Culture"
                className="h-full w-full rounded-xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Mission & Vision</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To create unforgettable travel experiences that connect people with Ghana's rich heritage, natural
                  beauty, and vibrant culture while supporting local communities and promoting sustainable tourism.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                  <Heart className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be West Africa's leading tour operator, recognized for exceptional service, authentic experiences,
                  and our commitment to showcasing Ghana as a premier tourist destination to the world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Why Travel With Us</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground leading-relaxed text-balance">
              We're committed to delivering exceptional experiences that go beyond typical tourism
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Local Expertise</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All our guides are native Ghanaians with deep knowledge of local history and culture
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-2 font-semibold">Award Winning</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Recognized as one of Ghana's top tour operators for five consecutive years
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  <Heart className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mb-2 font-semibold">Sustainable Tourism</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We support local communities and promote environmentally responsible travel
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Small Groups</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Intimate tour groups ensure personalized attention and authentic experiences
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center md:grid-cols-4">
            <div>
              <p className="mb-2 text-4xl font-bold">10+</p>
              <p className="text-primary-foreground/80">Years Experience</p>
            </div>
            <div>
              <p className="mb-2 text-4xl font-bold">50+</p>
              <p className="text-primary-foreground/80">Tour Packages</p>
            </div>
            <div>
              <p className="mb-2 text-4xl font-bold">15K+</p>
              <p className="text-primary-foreground/80">Happy Travelers</p>
            </div>
            <div>
              <p className="mb-2 text-4xl font-bold">98%</p>
              <p className="text-primary-foreground/80">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
