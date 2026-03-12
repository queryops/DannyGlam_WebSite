"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const photos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/danny1.png-5UTWc8h7kfP6rVeSC53Zud7btl3DTV.jpeg",
    alt: "Danny Glam con bomber jacket y gorra azul",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto1-tV7agbdvenvHQvAnDsjb8NkA1v9rHd.jpeg",
    alt: "Danny Glam en evento con backdrop de musica",
    span: "",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto2-nEDvcOxOwRVzVgvD6csInq24pv727c.jpeg",
    alt: "Danny Glam haciendo gesto de silencio con luces neon",
    span: "",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto-SDb1QJ7YSvWKWPZ7XoZ8Bbnqho9j84.jpeg",
    alt: "Danny Glam con hoodie y luz azul mirando su telefono",
    span: "md:col-span-2",
  },
]

export function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Portafolio</span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl tracking-[0.05em] text-foreground mt-2">
            GALERIA
          </h2>
          <div className="w-16 h-[2px] bg-primary mt-4" />
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-sm ${photo.span} transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className={`relative ${photo.span.includes("row-span-2") ? "aspect-square" : "aspect-[4/5]"}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-xs tracking-[0.2em] uppercase text-primary">
                    Danny Glam
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
