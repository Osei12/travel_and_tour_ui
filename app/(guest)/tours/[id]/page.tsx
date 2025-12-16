import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Check,
  X,
  Clock,
  Users,
  Shield,
  Award,
  MessageSquare,
  Phone,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { tours, tourReviews } from "@/lib/mock-data";
import { ReviewCard } from "@/components/review-card";
import { WriteReviewForm } from "@/components/write-review-form";

export async function generateStaticParams() {
  return tours.map((tour) => ({
    id: tour.id,
  }));
}

export default async function TourDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tour = tours.find((t) => t.id === id);

  if (!tour) {
    notFound();
  }

  const reviews = tourReviews.filter((review) => review.tourId === id);
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Image */}
      <div className="relative mb-8 overflow-hidden rounded-xl">
        <img
          src={tour.image || "/placeholder.svg"}
          alt={tour.name}
          className="h-[500px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <Badge className="mb-3 bg-background/90 backdrop-blur-sm text-foreground border-border">
            {tour.category}
          </Badge>
          <h1 className="text-4xl font-bold text-white text-balance leading-tight drop-shadow-lg md:text-5xl">
            {tour.name}
          </h1>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Info */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-medium">{tour.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="font-medium">{tour.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Group Size</p>
                <p className="font-medium">Up to 15</p>
              </div>
            </div>
          </div>

          {/* Tour Overview */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Tour Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed text-muted-foreground">
                {tour.longDescription}
              </p>
            </CardContent>
          </Card>

          {/* Inclusions & Exclusions */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-2 border-secondary/50">
              <CardHeader className="bg-secondary/5">
                <CardTitle className="flex items-center gap-2 text-secondary">
                  <Check className="h-5 w-5" />
                  What's Included
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {tour.inclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 mt-0.5 text-secondary shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-destructive/30">
              <CardHeader className="bg-destructive/5">
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <X className="h-5 w-5" />
                  What's Not Included
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {tour.exclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <X className="h-5 w-5 mt-0.5 text-destructive/70 shrink-0" />
                      <span className="leading-relaxed text-muted-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Trust Indicators */}
          <Card className="border-2 bg-gradient-to-br from-muted/30 to-muted/10">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="mb-1 font-semibold">Safety First</h4>
                  <p className="text-xs text-muted-foreground">
                    All tours follow strict safety protocols
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="mb-1 font-semibold">Licensed Guides</h4>
                  <p className="text-xs text-muted-foreground">
                    Professional and certified tour guides
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="mb-1 font-semibold">Best Price</h4>
                  <p className="text-xs text-muted-foreground">
                    Guaranteed competitive pricing
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary" />
                    Reviews & Ratings
                  </CardTitle>
                  {reviews.length > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.round(averageRating)
                                ? "fill-primary text-primary"
                                : "fill-muted text-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-semibold">
                        {averageRating.toFixed(1)} ({reviews.length} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No reviews yet. Be the first to share your experience!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {reviews.slice(0, 3).map((review) => (
                      <ReviewCard
                        key={review.id}
                        userName={review.userName}
                        userAvatar={review.userAvatar}
                        rating={review.rating}
                        title={review.title}
                        comment={review.comment}
                        date={review.date}
                        helpful={review.helpful}
                        verified={review.verified}
                      />
                    ))}
                    {reviews.length > 3 && (
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                      >
                        View All {reviews.length} Reviews
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <WriteReviewForm tourName={tour.name} />
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20 border-2 shadow-lg">
            <CardContent className="p-6">
              <div className="mb-6 rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-4xl font-bold text-primary">
                  GHS {tour.price.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">per person</p>
              </div>

              <div className="mb-6 space-y-3 rounded-lg border p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{tour.duration}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <Badge variant="secondary">{tour.category}</Badge>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium">{tour.location}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full shadow-lg" size="lg" asChild>
                  <Link href={`/booking?tour=${tour.id}`}>
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Now
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  asChild
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>

              <Separator className="my-6" />

              <div className="rounded-lg bg-muted/50 p-4">
                <p className="font-semibold mb-2 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Need help?
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed mb-3">
                  Our travel experts are available 24/7 to assist you with your
                  booking.
                </p>
                <p className="text-sm font-medium">
                  <a
                    href="tel:+233123456789"
                    className="text-primary hover:underline flex items-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    +233 123 456 789
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Related Tours */}
      <div className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">You Might Also Like</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {tours
            .filter((t) => t.id !== tour.id && t.category === tour.category)
            .slice(0, 3)
            .map((relatedTour) => (
              <Item
                key={relatedTour.id}
                variant="outline"
                className="overflow-hidden transition-all hover:shadow-lg"
              >
                <ItemMedia className="h-48">
                  <img
                    src={relatedTour.image || "/placeholder.svg"}
                    alt={relatedTour.name}
                    className="h-full w-full object-cover"
                  />
                </ItemMedia>
                <ItemContent className="p-4">
                  <ItemTitle className="mb-2 text-lg font-semibold text-pretty leading-tight">
                    {relatedTour.name}
                  </ItemTitle>
                  <ItemDescription className="mb-4 text-sm text-muted-foreground">
                    {relatedTour.location}
                  </ItemDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">
                      GHS {relatedTour.price.toLocaleString()}
                    </span>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/tours/${relatedTour.id}`}>View</Link>
                    </Button>
                  </div>
                </ItemContent>
              </Item>
            ))}
        </div>
      </div>
    </div>
  );
}
