"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useState, Suspense } from "react"
import { Calendar, Users, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { tours } from "@/lib/mock-data"

function BookingContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tourId = searchParams.get("tour")
  const tour = tours.find((t) => t.id === tourId)

  const [selectedDate, setSelectedDate] = useState("")
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)

  if (!tour) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg border border-dashed p-12 text-center">
          <h2 className="mb-4 text-2xl font-bold">No Tour Selected</h2>
          <p className="mb-6 text-muted-foreground">Please select a tour from our tours page to continue booking.</p>
          <Button onClick={() => router.push("/tours")}>Browse Tours</Button>
        </div>
      </div>
    )
  }

  const totalGuests = adults + children
  const childrenPrice = tour.price * 0.5
  const subtotal = adults * tour.price + children * childrenPrice
  const taxAmount = subtotal * 0.1
  const totalPrice = subtotal + taxAmount

  const handleContinue = () => {
    const bookingData = {
      tourId: tour.id,
      date: selectedDate,
      adults,
      children,
      totalPrice,
    }
    const queryString = new URLSearchParams({
      data: JSON.stringify(bookingData),
    }).toString()
    router.push(`/checkout?${queryString}`)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold">Complete Your Booking</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">Select your travel dates and number of guests</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tour Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Selected Tour</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <img
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.name}
                  className="h-24 w-32 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="mb-1 text-lg font-semibold">{tour.name}</h3>
                  <p className="text-sm text-muted-foreground">{tour.location}</p>
                  <p className="text-sm text-muted-foreground">{tour.duration}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Date Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Select Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="date">Travel Date</Label>
                <input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <p className="text-xs text-muted-foreground">Select your preferred travel date</p>
              </div>
            </CardContent>
          </Card>

          {/* Guest Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Number of Guests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Adults</p>
                  <p className="text-sm text-muted-foreground">Age 18+</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    disabled={adults <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-semibold">{adults}</span>
                  <Button variant="outline" size="icon" onClick={() => setAdults(adults + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Children</p>
                  <p className="text-sm text-muted-foreground">Age 0-17 (50% off)</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    disabled={children <= 0}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-semibold">{children}</span>
                  <Button variant="outline" size="icon" onClick={() => setChildren(children + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Price Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Adults ({adults}x)</span>
                  <span className="font-medium">GHS {(adults * tour.price).toLocaleString()}</span>
                </div>
                {children > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Children ({children}x)</span>
                    <span className="font-medium">GHS {(children * childrenPrice).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">GHS {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes & Fees (10%)</span>
                  <span className="font-medium">GHS {taxAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="mb-4 flex justify-between">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-lg font-bold">GHS {totalPrice.toLocaleString()}</span>
                </div>

                <Button className="w-full" size="lg" onClick={handleContinue} disabled={!selectedDate}>
                  Continue to Checkout
                </Button>

                {!selectedDate && (
                  <p className="mt-2 text-center text-xs text-muted-foreground">Please select a date to continue</p>
                )}
              </div>

              <div className="rounded-lg bg-muted/50 p-4 text-xs space-y-2">
                <p className="font-semibold">Booking Details:</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>
                    • {totalGuests} {totalGuests === 1 ? "guest" : "guests"}
                  </li>
                  <li>• {selectedDate ? new Date(selectedDate).toLocaleDateString() : "Date not selected"}</li>
                  <li>• Free cancellation up to 48 hours before</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <p>Loading booking details...</p>
          </div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  )
}
