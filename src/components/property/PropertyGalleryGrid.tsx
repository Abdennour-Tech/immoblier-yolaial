import { useState } from "react"
import { Grid, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/shared/Modal"

interface PropertyGalleryGridProps {
  images: string[]
  title: string
}

export function PropertyGalleryGrid({ images, title }: PropertyGalleryGridProps) {
  const [showModal, setShowModal] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  // Ensure we have 5 images for the grid, filling with the last image if necessary
  const displayImages = [...images]
  while (displayImages.length < 5) {
    displayImages.push(displayImages[displayImages.length - 1] || "/images/placeholder.jpg")
  }

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden group">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-[300px] md:h-[500px]">
          {/* Main Large Image */}
          <div className="md:col-span-2 md:row-span-2 h-full relative cursor-pointer" onClick={() => setShowModal(true)}>
            <img
              src={displayImages[0]}
              alt={`${title} - Photo 1`}
              className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          {/* Small Images */}
          {displayImages.slice(1, 5).map((img, idx) => (
            <div key={idx} className="hidden md:block h-full relative cursor-pointer" onClick={() => setShowModal(true)}>
              <img
                src={img}
                alt={`${title} - Photo ${idx + 2}`}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* View All Photos Button */}
        <Button
          onClick={() => setShowModal(true)}
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-slate-900 border border-slate-200 shadow-sm gap-2"
          variant="secondary"
        >
          <Grid className="w-4 h-4" />
          Afficher toutes les photos
        </Button>
      </div>

      {/* Gallery Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} fullScreen>
        <div className="flex flex-col h-full bg-black">
          {/* Modal Content - Carousel */}
          <div className="flex-1 relative flex items-center justify-center p-4 md:p-8">
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={images[activeImageIndex]}
              alt={`${title} - Photo ${activeImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnails row at bottom */}
          <div className="h-24 bg-black/50 p-4 flex items-center justify-center gap-2 overflow-x-auto shrink-0">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-20 h-16 rounded-md overflow-hidden flex-shrink-0 transition-all ${
                  activeImageIndex === idx ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-75"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  )
}
