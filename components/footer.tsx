import { Instagram, Youtube, Music } from "lucide-react"

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/dannyglamoficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  youtube: "https://youtube.com/@dannyglamoficial?si=hfG2GrUnNvA4R_Kb",
  spotify: "https://open.spotify.com/intl-es/artist/6j2JmrseoDZjoHi42cDrIu?si=j_RXrx2UQqypy6poAuIBrA",
}

export function Footer() {
  return (
    <footer className="relative py-12 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Branding */}
          <div className="text-center md:text-left">
            <span className="font-[var(--font-bebas)] text-3xl tracking-[0.2em] text-primary">
              DANNY GLAM
            </span>
            <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mt-1">
              Artista Urbano Colombiano
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            {["Inicio", "Sobre Mi", "Musica", "Galeria", "Contacto"].map((link) => (
              <a
                key={link}
                href={`#${link === "Inicio" ? "hero" : link === "Sobre Mi" ? "about" : link.toLowerCase()}`}
                className="text-xs tracking-wider uppercase text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Spotify"
            >
              <Music size={18} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground/60 tracking-wider">
            &copy; {new Date().getFullYear()} Danny Glam. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
