import { Users, Award, MapPin, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Happy Travelers",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years Experience",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: MapPin,
    value: "50+",
    label: "Tour Destinations",
    color: "text-accent-foreground",
    bgColor: "bg-accent/20",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Average Rating",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export function StatsSection() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="text-center">
            <CardContent className="flex flex-col items-center pt-6">
              <div className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full ${stat.bgColor}`}>
                <Icon className={`h-7 w-7 ${stat.color}`} />
              </div>
              <p className="mb-1 text-3xl font-bold md:text-4xl">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
