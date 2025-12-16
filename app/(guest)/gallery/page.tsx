export default function GalleryPage() {
  const galleryImages = [
    { src: "/canopy-walkway-rainforest.jpg", alt: "Kakum Canopy Walk", category: "Adventure" },
    { src: "/cape-coast-castle-ghana.jpg", alt: "Cape Coast Castle", category: "Historical" },
    { src: "/african-elephants-safari.jpg", alt: "Mole National Park", category: "Wildlife" },
    { src: "/accra-ghana-city.jpg", alt: "Accra City", category: "Urban" },
    { src: "/waterfall-tropical-hiking.jpg", alt: "Volta Waterfalls", category: "Nature" },
    { src: "/ghana-cultural-crafts-kente.jpg", alt: "Traditional Crafts", category: "Cultural" },
    { src: "/ghana-beach-paradise.jpg", alt: "Ghana Beaches", category: "Beaches" },
    { src: "/ghana-festival-cultural-celebration.jpg", alt: "Cultural Festival", category: "Cultural" },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Gallery</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-balance">
          Explore the beauty of Ghana through our collection of stunning photographs from tours and destinations across
          the country
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <div key={index} className="group relative overflow-hidden rounded-xl">
            <img
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="text-white">
                <p className="mb-1 text-sm font-medium">{image.category}</p>
                <p className="text-lg font-semibold">{image.alt}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
