import Link from "next/link"
import { CalendarDays, Heart, MapPin, TrendingUp, Clock, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { userProfile, userBookings, tours } from "@/lib/mock-data"

export default function DashboardPage() {
  const upcomingBookings = userBookings.filter((b) => b.status === "confirmed").slice(0, 2)
  const recentActivity = [
    { action: "Booked", tour: "Kakum National Park Canopy Walk", date: "2 days ago" },
    { action: "Reviewed", tour: "Cape Coast Castle & Elmina", date: "1 week ago" },
    { action: "Added to favorites", tour: "Volta Region Waterfalls Tour", date: "2 weeks ago" },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Welcome back, {userProfile.name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your travels</p>
        </div>
        <Button size="lg" asChild>
          <Link href="/tours">Browse Tours</Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Trips</CardTitle>
            <CalendarDays className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProfile.upcomingTrips}</div>
            <p className="text-xs text-muted-foreground mt-1">Next trip in 15 days</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed Trips</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProfile.completedTrips}</div>
            <p className="text-xs text-muted-foreground mt-1">+2 from last month</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/10 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Saved Tours</CardTitle>
            <Heart className="h-4 w-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">Tours you favorited</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-muted-foreground/20 bg-gradient-to-br from-muted/50 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Membership</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProfile.membershipLevel}</div>
            <p className="text-xs text-muted-foreground mt-1">250 pts to Platinum</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Bookings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upcoming Bookings</CardTitle>
                <CardDescription>Your confirmed travel plans</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/bookings">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex gap-4 rounded-lg border-2 bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <div
                  className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-md bg-cover bg-center"
                  style={{ backgroundImage: `url(${booking.tourImage})` }}
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold leading-tight">{booking.tourName}</h4>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {new Date(booking.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0">
                      {booking.status}
                    </Badge>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">{booking.guests} guests</span>
                    <span className="font-semibold">${booking.totalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Profile Card */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 ring-4 ring-primary/10">
                  <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold">{userProfile.name}</h4>
                  <p className="text-sm text-muted-foreground">{userProfile.email}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Profile Completion</span>
                  <span className="font-medium">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>

              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/dashboard/profile">Edit Profile</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.action}</span>{" "}
                      <span className="text-muted-foreground">{activity.tour}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommended Tours */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recommended for You</CardTitle>
              <CardDescription>Based on your interests and past bookings</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/tours">Browse All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {tours.slice(0, 3).map((tour) => (
              <Link
                key={tour.id}
                href={`/tours/${tour.id}`}
                className="group rounded-lg border-2 bg-card transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div
                  className="h-40 w-full rounded-t-md bg-cover bg-center"
                  style={{ backgroundImage: `url(${tour.image})` }}
                />
                <div className="p-4">
                  <h4 className="font-semibold leading-tight group-hover:text-primary">{tour.name}</h4>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {tour.location}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <Badge variant="secondary">{tour.category}</Badge>
                    <span className="font-semibold text-primary">${tour.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
