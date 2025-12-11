"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

interface GallerySectionProps {
  id: string
  title: string
  isActive: boolean
}

const galleryImages = [
  {
    url: "/images/1763655431812.jpg",
    alt: "Portrait sportif",
  },
  {
    url: "/images/1763655431875.jpg",
    alt: "Portrait",
  },
  {
    url: "/images/1-20-2829-29.webp",
    alt: "Portrait",
  },
  {
    url: "/images/1-20-2828-29-1.webp",
    alt: "Portrait sportif",
  },
  {
    url: "/images/1-20-2833-29.webp",
    alt: "Portrait sportif",
  },
  {
    url: "/images/1-20-2865-29.webp",
    alt: "Portrait sportif",
  },
  {
    url: "/images/1-20-2824-29.webp",
    alt: "Portrait",
  },
  {
    url: "/images/1763655431800.jpg",
    alt: "Portrait sportif",
  },
  {
    url: "/images/1-20-289-29-2.webp",
    alt: "Portrait",
  },
  {
    url: "/images/1-20-2855-29.webp",
    alt: "Portrait sportif",
  },
]

export default function GallerySection({ id, title, isActive }: GallerySectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationFrameId: number
    let scrollPosition = 0

    const scroll = () => {
      scrollPosition += 0.5
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0
      }
      scrollContainer.scrollLeft = scrollPosition
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section id={id} className="relative h-screen w-full snap-start flex flex-col justify-center overflow-hidden">
      <motion.h2
        className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight px-8 md:px-16 lg:px-24 mb-12 gradient-text"
        initial={{ opacity: 0, y: 50 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="relative"
      >
        <div ref={scrollRef} className="flex gap-6 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
          {/* Duplicate images for seamless loop */}
          {[...galleryImages, ...galleryImages].map((image, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-[280px] h-[360px] md:w-[320px] md:h-[420px] rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-orange-500/10">
                <img
                  src={image.url || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/30 opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white font-medium text-lg">{image.alt}</p>
                </div>
              </div>

              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/30 to-amber-500/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>

        <div className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-black via-black/50 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-black via-black/50 to-transparent pointer-events-none" />
      </motion.div>
    </section>
  )
}
