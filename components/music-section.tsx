"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

const SPOTIFY_URL = "https://open.spotify.com/intl-es/artist/6j2JmrseoDZjoHi42cDrIu?si=j_RXrx2UQqypy6poAuIBrA"

const tracks = [
  { title: "Moschino", type: "Single", year: "2024" },
  { title: "Voodoo", type: "Single", year: "2024" },
  { title: "Bambina", type: "Single", year: "2023" },
  { title: "SAL", type: "Single", year: "2023" },
]

export function MusicSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="music"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-card"
    >
      {/* Subtle Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Discografia</span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl tracking-[0.05em] text-foreground mt-2">
            MUSICA
          </h2>
          <div className="w-16 h-[2px] bg-primary mt-4" />
        </div>

        {/* Track List */}
        <div className="flex flex-col gap-0">
          {tracks.map((track, index) => (
            <a
              key={track.title}
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between py-6 border-b border-border hover:border-primary/40 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="flex items-center gap-6">
                <span className="font-[var(--font-bebas)] text-2xl text-muted-foreground/40 group-hover:text-primary transition-colors w-8">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-[var(--font-bebas)] text-2xl md:text-3xl tracking-[0.08em] text-foreground group-hover:text-primary transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-xs tracking-wider uppercase text-muted-foreground">
                    {track.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground hidden sm:inline">{track.year}</span>
                <ExternalLink
                  size={16}
                  className="text-muted-foreground/40 group-hover:text-primary transition-colors"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Spotify Embed */}
        <div className={`mt-16 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <iframe
            src="https://open.spotify.com/embed/artist/6j2JmrseoDZjoHi42cDrIu?utm_source=generator&theme=0"
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-lg"
            title="Danny Glam en Spotify"
          />
        </div>

        {/* CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href={SPOTIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1DB954] text-[#080808] px-8 py-3 text-sm tracking-[0.2em] uppercase font-semibold hover:bg-[#1ed760] transition-colors duration-300 rounded-full"
          >
            Escuchar en Spotify
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
