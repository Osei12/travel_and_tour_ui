"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const galleryImages = [
  { id: 1, url: "/canopy-walkway-rainforest.jpg", title: "Kakum Canopy Walk" },
  { id: 2, url: "/cape-coast-castle-ghana.jpg", title: "Cape Coast Castle" },
  { id: 3, url: "/african-elephants-safari.jpg", title: "Mole Safari" },
  { id: 4, url: "/accra-ghana-city.jpg", title: "Accra City" },
  { id: 5, url: "/waterfall-tropical-hiking.jpg", title: "Wli Waterfalls" },
  { id: 6, url: "/ghana-cultural-crafts-kente.jpg", title: "Kente Weaving" },
]

export default function GalleryManagement() {
  const [images] = useState(galleryImages)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gallery Management</h1>
          <p className="text-muted-foreground">Manage website gallery images</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload New Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="imageTitle">Image Title</Label>
              <Input id="imageTitle" placeholder="e.g., Beautiful Sunset at Cape Coast" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="imageFile">Upload Image</Label>
              <Input id="imageFile" type="file" accept="image/*" />
            </div>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Upload Image
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gallery Images ({images.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((image) => (
              <div key={image.id} className="group relative overflow-hidden rounded-lg border bg-card">
                <div className="relative aspect-video">
                  <Image src={image.url || "/placeholder.svg"} alt={image.title} fill className="object-cover" />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium line-clamp-1">{image.title}</p>
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
