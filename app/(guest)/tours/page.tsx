"use client"

import { useState } from "react"
import { Search, Filter } from "lucide-react"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { TourCardEnhanced } from "@/components/tour-card-enhanced"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { tours } from "@/lib/mock-data"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

export default function ToursPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState("all")

  const categories = ["all", "Adventure", "Cultural", "Historical", "Wildlife"]

  const filteredTours = tours.filter((tour) => {
    const matchesSearch =
      tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || tour.category === selectedCategory

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "low" && tour.price < 500) ||
      (priceRange === "medium" && tour.price >= 500 && tour.price < 1500) ||
      (priceRange === "high" && tour.price >= 1500)

    return matchesSearch && matchesCategory && matchesPrice
  })

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || priceRange !== "all"

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          All Destinations
        </div>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Explore Our Tours</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Browse our collection of carefully curated tours across Ghana. From cultural experiences to wildlife
          adventures, find your perfect journey.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex-1">
            <InputGroup>
              <InputGroupInput
                type="text"
                placeholder="Search tours by name, location, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <Search className="h-4 w-4" />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Filter className="h-4 w-4" />
            <span>Filters:</span>
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="low">Under GHS 500</SelectItem>
              <SelectItem value="medium">GHS 500 - 1,500</SelectItem>
              <SelectItem value="high">Above GHS 1,500</SelectItem>
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setPriceRange("all")
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <Badge variant="secondary">{filteredTours.length}</Badge>{" "}
          {filteredTours.length === 1 ? "tour" : "tours"}
        </p>
      </div>

      {/* Tours Grid */}
      {filteredTours.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <TourCardEnhanced key={tour.id} {...tour} />
          ))}
        </div>
      ) : (
        <Empty className="min-h-[400px] border">
          <EmptyHeader>
            <EmptyMedia>
              <Search className="h-12 w-12" />
            </EmptyMedia>
            <EmptyTitle>No tours found</EmptyTitle>
            <EmptyDescription>
              {hasActiveFilters
                ? "Try adjusting your search or filters to find what you're looking for"
                : "No tours available at the moment. Please check back later."}
            </EmptyDescription>
          </EmptyHeader>
          {hasActiveFilters && (
            <EmptyContent>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setPriceRange("all")
                }}
              >
                Clear All Filters
              </Button>
            </EmptyContent>
          )}
        </Empty>
      )}
    </div>
  )
}
