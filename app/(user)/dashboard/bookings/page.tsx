import Link from "next/link"
import { CalendarDays, MapPin, Users, Download, MoreVertical, Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { userBookings } from "@/lib/mock-data"

export default function BookingsPage() {
  const confirmedBookings = userBookings.filter((b) => b.status === "confirmed")
  const pendingBookings = userBookings.filter((b) => b.status === "pending")
  const pastBookings = [] // Mock empty for now

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Bookings</h1>
        <p className="text-muted-foreground mt-1">Manage all your tour reservations</p>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="upcoming">Upcoming ({confirmedBookings.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingBookings.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({pastBookings.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {confirmedBookings.map((booking) => (
            <Card key={booking.id} className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div
                    className="h-48 w-full overflow-hidden rounded-lg bg-cover bg-center lg:h-40 lg:w-64 lg:flex-shrink-0"
                    style={{ backgroundImage: `url(${booking.tourImage})` }}
                  />

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <Badge variant="secondary">{booking.status}</Badge>
                          <span className="text-sm text-muted-foreground">Booking ID: {booking.id}</span>
                        </div>
                        <h3 className="text-xl font-semibold">{booking.tourName}</h3>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download Receipt
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">
                            {new Date(booking.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Guests</p>
                          <p className="font-medium">{booking.guests} people</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Booked on</p>
                          <p className="font-medium">
                            {new Date(booking.bookingDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Total Price</p>
                          <p className="text-lg font-bold text-primary">${booking.totalPrice}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" asChild>
                        <Link href={`/tours/${booking.tourId}`}>View Tour</Link>
                      </Button>
                      <Button size="sm" variant="outline">
                        Contact Support
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending" className="mt-6 space-y-4">
          {pendingBookings.map((booking) => (
            <Card key={booking.id} className="border-2 border-amber-200 hover:border-amber-300 transition-all">
              <CardContent className="p-6">
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div
                    className="h-48 w-full overflow-hidden rounded-lg bg-cover bg-center lg:h-40 lg:w-64 lg:flex-shrink-0"
                    style={{ backgroundImage: `url(${booking.tourImage})` }}
                  />

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <Badge variant="outline" className="border-amber-500 text-amber-700">
                            {booking.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">Booking ID: {booking.id}</span>
                        </div>
                        <h3 className="text-xl font-semibold">{booking.tourName}</h3>
                        <p className="mt-1 text-sm text-amber-700">Payment pending - Complete your booking</p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">
                            {new Date(booking.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Guests</p>
                          <p className="font-medium">{booking.guests} people</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Total Price</p>
                          <p className="text-lg font-bold text-primary">${booking.totalPrice}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button size="sm">Complete Payment</Button>
                      <Button size="sm" variant="outline">
                        Cancel Booking
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          <Card className="border-2">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <CalendarDays className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">No Past Bookings</h3>
              <p className="mb-6 text-sm text-muted-foreground text-balance max-w-sm">
                Your completed trips will appear here once you've traveled
              </p>
              <Button asChild>
                <Link href="/tours">Browse Tours</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
