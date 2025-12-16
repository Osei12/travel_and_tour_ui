import Link from "next/link"
import { MapPin, Clock, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemMedia, ItemTitle } from "@/components/ui/item"

interface TourCardEnhancedProps {
  id: string
  name: string
  description: string
  image: string
  price: number
  duration: string
  location: string
  category: string
  rating?: number
}

export function TourCardEnhanced({
  id,
  name,
  description,
  image,
  price,
  duration,
  location,
  category,
  rating = 4.8,
}: TourCardEnhancedProps) {
  return (
    <Item variant="outline" className="group overflow-hidden transition-all hover:shadow-lg">
      <ItemMedia className="relative h-64 overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <Badge className="bg-background/90 backdrop-blur-sm text-foreground border-border">{category}</Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-background/90 backdrop-blur-sm px-2 py-1">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span className="text-xs font-medium">{rating}</span>
        </div>
      </ItemMedia>
      <ItemContent className="p-5">
        <ItemTitle className="mb-2 text-xl font-bold leading-tight text-pretty">{name}</ItemTitle>
        <ItemDescription className="mb-4 line-clamp-2 text-sm leading-relaxed">{description}</ItemDescription>
        <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>
      </ItemContent>
      <ItemFooter className="flex items-center justify-between border-t p-5">
        <div>
          <p className="text-xs text-muted-foreground">From</p>
          <p className="text-2xl font-bold">GHS {price.toLocaleString()}</p>
        </div>
        <ItemActions>
          <Button asChild size="sm">
            <Link href={`/tours/${id}`}>View Details</Link>
          </Button>
        </ItemActions>
      </ItemFooter>
    </Item>
  )
}
