import Link from "next/link"
import { Heart, MapPin, Clock, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { tours } from "@/lib/mock-data"

export default function FavoritesPage() {
  // Mock favorites - take first 4 tours
  const favoriteTours = tours.slice(0, 4)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <p className="text-muted-foreground mt-1">Tours you've saved for later</p>
        </div>
        <Badge variant="secondary" className="h-8 px-4">
          {favoriteTours.length} saved
        </Badge>
      </div>

      {favoriteTours.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {favoriteTours.map((tour) => (
            <Card
              key={tour.id}
              className="group overflow-hidden border-2 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <div className="relative">
                <div
                  className="h-56 w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url(${tour.image})` }}
                />
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute right-4 top-4 h-10 w-10 rounded-full shadow-lg"
                >
                  <Heart className="h-5 w-5 fill-destructive text-destructive" />
                </Button>
                <Badge className="absolute bottom-4 left-4">{tour.category}</Badge>
              </div>

              <CardContent className="p-6">
                <h3 className="mb-3 text-xl font-semibold leading-tight group-hover:text-primary">{tour.name}</h3>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {tour.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="text-lg font-bold text-primary">${tour.price}</span>
                    <span className="text-muted-foreground">per person</span>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-sm text-muted-foreground leading-relaxed">{tour.description}</p>

                <div className="mt-6 flex gap-2">
                  <Button className="flex-1" asChild>
                    <Link href={`/booking?tour=${tour.id}`}>Book Now</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/tours/${tour.id}`}>Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-2">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">No Favorites Yet</h3>
            <p className="mb-6 text-sm text-muted-foreground text-balance max-w-sm">
              Start exploring and save tours you love for easy access later
            </p>
            <Button asChild>
              <Link href="/tours">Browse Tours</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
