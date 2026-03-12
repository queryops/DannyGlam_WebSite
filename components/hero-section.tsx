import Image from "next/image"
import { Instagram, Youtube, Music } from "lucide-react"

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/dannyglamoficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  youtube: "https://youtube.com/@dannyglamoficial?si=hfG2GrUnNvA4R_Kb",
  spotify: "https://open.spotify.com/intl-es/artist/6j2JmrseoDZjoHi42cDrIu?si=j_RXrx2UQqypy6poAuIBrA",
}

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-end justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/danny1.png-5UTWc8h7kfP6rVeSC53Zud7btl3DTV.jpeg"
          alt="Danny Glam - Artista Urbano"
          fill
          className="object-cover object-top"
          priority
          quality={90}
        />
        {/* Dark overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        {/* Gold glow effect at bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] animate-glow-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24">
        <div className="flex flex-col items-center text-center">
          {/* Genre tags */}
          <div className="flex items-center gap-3 mb-6">
            {["Reggaeton", "Rap", "Afrobeat"].map((genre) => (
              <span
                key={genre}
                className="text-xs tracking-[0.2em] uppercase text-primary/80 border border-primary/30 px-3 py-1 rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Name */}
          <h1 className="font-[var(--font-bebas)] text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-none tracking-[0.1em] text-foreground text-balance">
            DANNY
            <span className="block text-primary">GLAM</span>
          </h1>

          <p className="mt-4 text-muted-foreground text-sm md:text-base tracking-[0.15em] uppercase max-w-md">
            Artista Urbano Colombiano
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-8">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors duration-300"
              aria-label="Instagram de Danny Glam"
            >
              <Instagram size={20} />
              <span className="text-xs tracking-wider uppercase hidden sm:inline">Instagram</span>
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors duration-300"
              aria-label="YouTube de Danny Glam"
            >
              <Youtube size={20} />
              <span className="text-xs tracking-wider uppercase hidden sm:inline">YouTube</span>
            </a>
            <a
              href={SOCIAL_LINKS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors duration-300"
              aria-label="Spotify de Danny Glam"
            >
              <Music size={20} />
              <span className="text-xs tracking-wider uppercase hidden sm:inline">Spotify</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 mt-8">
            <a
              href={SOCIAL_LINKS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-3 text-sm tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-colors duration-300 rounded-sm"
            >
              Escuchar Ahora
            </a>
            <a
              href="#contact"
              className="border border-foreground/30 text-foreground px-8 py-3 text-sm tracking-[0.2em] uppercase font-semibold hover:border-primary hover:text-primary transition-colors duration-300 rounded-sm"
            >
              Contrataciones
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}
