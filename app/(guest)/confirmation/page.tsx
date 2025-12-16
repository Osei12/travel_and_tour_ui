"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Suspense } from "react"
import { CheckCircle2, Download, Mail, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const bookingRef = searchParams.get("ref") || "GHXXXXXXX"

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        {/* Success Message */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10">
            <CheckCircle2 className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="mb-2 text-4xl font-bold">Booking Confirmed!</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Thank you for booking with Ghana Tours. Your adventure awaits!
          </p>
        </div>

        {/* Booking Reference */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="mb-2 text-sm text-muted-foreground">Your Booking Reference</p>
              <p className="mb-4 text-3xl font-bold tracking-wider">{bookingRef}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A confirmation email has been sent to your email address with all the booking details.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-8">
          <CardContent className="space-y-4 pt-6">
            <h2 className="text-xl font-semibold">What happens next?</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Confirmation Email</p>
                  <p className="text-muted-foreground leading-relaxed">
                    You'll receive a detailed confirmation email with your booking information and tour details.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Pre-Tour Information</p>
                  <p className="text-muted-foreground leading-relaxed">
                    We'll send you preparation tips and meeting point details 48 hours before your tour.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Download className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Mobile Ticket</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Download your mobile ticket from your confirmation email or access it from your bookings page.
                  </p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button className="flex-1" size="lg" asChild>
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent" size="lg" asChild>
            <Link href="/tours">Browse More Tours</Link>
          </Button>
        </div>

        {/* Support Info */}
        <div className="mt-8 rounded-lg bg-muted/50 p-6 text-center">
          <p className="mb-2 font-semibold">Need assistance?</p>
          <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
            Our support team is available 24/7 to help you with any questions.
          </p>
          <div className="flex flex-col items-center gap-2 text-sm">
            <a href="tel:+233123456789" className="text-primary hover:underline">
              +233 123 456 789
            </a>
            <a href="mailto:support@ghanatours.com" className="text-primary hover:underline">
              support@ghanatours.com
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <p>Loading confirmation...</p>
          </div>
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  )
}
