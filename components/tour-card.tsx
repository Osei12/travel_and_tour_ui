import Link from "next/link"
import { Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export interface TourCardProps {
  id: string
  name: string
  image: string
  location: string
  duration: string
  price: number
  description?: string
}

export function TourCard({ id, name, image, location, duration, price, description }: TourCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-2 right-2 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold">
          GHS {price.toLocaleString()}
        </div>
      </div>
      <CardContent className="space-y-3 pt-4">
        <h3 className="text-lg font-semibold leading-tight text-pretty">{name}</h3>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{duration}</span>
          </div>
        </div>
        {description && <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/tours/${id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
