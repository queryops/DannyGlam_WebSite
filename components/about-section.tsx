"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Trayectoria</span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl tracking-[0.05em] text-foreground mt-2">
            SOBRE MI
          </h2>
          <div className="w-16 h-[2px] bg-primary mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className={`relative aspect-[3/4] max-h-[600px] transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto-SDb1QJ7YSvWKWPZ7XoZ8Bbnqho9j84.jpeg"
              alt="Danny Glam en sesion de fotos con luz azul"
              fill
              className="object-cover rounded-sm"
            />
            <div className="absolute inset-0 border border-primary/20 rounded-sm" />
            {/* Decorative corner */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-primary" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-primary" />
          </div>

          {/* Bio Text */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div>
              <h3 className="font-[var(--font-bebas)] text-3xl tracking-[0.1em] text-primary mb-2">
                HISTORIA
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Danny Glam es un artista urbano colombiano que ha forjado su camino en la
                industria musical con una propuesta fresca que fusiona reggaeton, rap y afrobeat.
                Originario de Colombia, su sonido representa la autenticidad de la calle combinada
                con una vision artistica premium que lo distingue en la escena latina.
              </p>
            </div>

            <div>
              <h3 className="font-[var(--font-bebas)] text-3xl tracking-[0.1em] text-primary mb-2">
                ENFOQUE
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Con un estilo unico que combina lo mejor del urban latino, Danny Glam se enfoca
                en crear musica que conecta con las emociones y experiencias de su generacion.
                Su sonido va desde las bases del reggaeton hasta experimentaciones con afrobeat
                y rap, siempre manteniendo su esencia autentica y callejera.
              </p>
            </div>

            <div>
              <h3 className="font-[var(--font-bebas)] text-3xl tracking-[0.1em] text-primary mb-2">
                TRAYECTORIA
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Desde sus inicios, Danny Glam ha trabajado incansablemente para posicionarse en
                la escena musical urbana. Con lanzamientos como Moschino, Voodoo, Bambina y SAL,
                ha demostrado su versatilidad y compromiso con la musica de calidad. Su marca
                personal y estetica visual lo han convertido en un artista integral, reconocido
                tanto por su talento musical como por su presencia escenica.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-6 border-t border-border">
              <div className="text-center">
                <span className="font-[var(--font-bebas)] text-3xl text-primary">COL</span>
                <p className="text-xs tracking-wider uppercase text-muted-foreground mt-1">Origen</p>
              </div>
              <div className="text-center">
                <span className="font-[var(--font-bebas)] text-3xl text-primary">4+</span>
                <p className="text-xs tracking-wider uppercase text-muted-foreground mt-1">Singles</p>
              </div>
              <div className="text-center">
                <span className="font-[var(--font-bebas)] text-3xl text-primary">3</span>
                <p className="text-xs tracking-wider uppercase text-muted-foreground mt-1">Generos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
