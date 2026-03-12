"use client"

import { Instagram, Youtube, Music, Mail, Phone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/dannyglamoficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  youtube: "https://youtube.com/@dannyglamoficial?si=hfG2GrUnNvA4R_Kb",
  spotify: "https://open.spotify.com/intl-es/artist/6j2JmrseoDZjoHi42cDrIu?si=j_RXrx2UQqypy6poAuIBrA",
}

const socialCards = [
  {
    name: "Instagram",
    handle: "@dannyglamoficial",
    icon: Instagram,
    url: SOCIAL_LINKS.instagram,
    color: "from-[#833AB4] via-[#FD1D1D] to-[#F77737]",
  },
  {
    name: "YouTube",
    handle: "@dannyglamoficial",
    icon: Youtube,
    url: SOCIAL_LINKS.youtube,
    color: "from-[#FF0000] to-[#CC0000]",
  },
  {
    name: "Spotify",
    handle: "Danny Glam",
    icon: Music,
    url: SOCIAL_LINKS.spotify,
    color: "from-[#1DB954] to-[#179443]",
  },
]

export function ContactSection() {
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
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-card"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Conecta</span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl tracking-[0.05em] text-foreground mt-2">
            CONTACTO
          </h2>
          <div className="w-16 h-[2px] bg-primary mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Social Cards */}
          <div className="flex flex-col gap-4">
            <h3 className="font-[var(--font-bebas)] text-2xl tracking-[0.1em] text-foreground mb-2">
              REDES SOCIALES
            </h3>
            {socialCards.map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-5 bg-secondary/50 border border-border rounded-sm hover:border-primary/40 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center shrink-0`}>
                  <social.icon size={20} className="text-[#f0f0f0]" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-sm">{social.name}</p>
                  <p className="text-muted-foreground text-xs tracking-wider">{social.handle}</p>
                </div>
                <svg
                  className="ml-auto text-muted-foreground/40 group-hover:text-primary transition-colors"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>

          {/* Booking Info */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h3 className="font-[var(--font-bebas)] text-2xl tracking-[0.1em] text-foreground">
              CONTRATACIONES PARA EVENTOS
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Disponible para shows en vivo, eventos privados, festivales y
              colaboraciones musicales. Para contrataciones y propuestas
              profesionales, contacta a traves de los siguientes medios:
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <a
                href="https://wa.me/message"
                className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors"
              >
                <Phone size={18} className="text-primary" />
                <span className="text-sm tracking-wider">WhatsApp - Contrataciones</span>
              </a>
              <a
                href="mailto:contacto@dannyglam.com"
                className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors"
              >
                <Mail size={18} className="text-primary" />
                <span className="text-sm tracking-wider">contacto@dannyglam.com</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors"
              >
                <Instagram size={18} className="text-primary" />
                <span className="text-sm tracking-wider">DM en Instagram</span>
              </a>
            </div>

            {/* Services */}
            <div className="mt-6 p-6 bg-secondary/50 border border-border rounded-sm">
              <h4 className="font-[var(--font-bebas)] text-xl tracking-[0.1em] text-primary mb-4">
                SERVICIOS
              </h4>
              <ul className="flex flex-col gap-2">
                {[
                  "Shows en vivo y presentaciones",
                  "Eventos privados y corporativos",
                  "Festivales y conciertos",
                  "Colaboraciones musicales",
                  "Apariciones especiales",
                ].map((service) => (
                  <li key={service} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
