"use client";

import Image, { type StaticImageData } from "next/image";
import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import cafeteria from "@/images/cafeteria.webp";
import estudio from "@/images/estudio.webp";
import jugueteria from "@/images/jugueteria.webp";

const SLIDE_MS = 5500; // igual a la animación "fill" de globals.css

type Slide = {
  id: string;
  label: string;
  image: StaticImageData;
  alt: string;
  title: ReactNode;
  business: string;
};

const slides: Slide[] = [
  {
    id: "estudio",
    label: "Estudio",
    image: estudio,
    alt: "Una persona trabaja con su laptop frente a un ventanal con vista al mar",
    title: <>tu web,<br />tu mundo</>,
    business: "un estudio",
  },
  {
    id: "cafeteria",
    label: "Cafetería",
    image: cafeteria,
    alt: "Mesa de una cafetería con un café con leche, granos y una planta",
    title: <>tu web,<br />tu mundo</>,
    business: "una cafetería",
  },
  {
    id: "jugueteria",
    label: "Juguetería",
    image: jugueteria,
    alt: "Juguetes de madera, bloques y peluches sobre una mesa azul",
    title: (
      <>
        <span className="toy-red">tu</span> <span className="toy-yellow">web,</span>
        <br />
        <span className="toy-green">tu</span> mundo
      </>
    ),
    business: "una juguetería",
  },
];

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  // Se reproduce solo, salvo que la persona elija otra cosa o prefiera menos movimiento.
  const playing = choice ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [current, playing]);

  return (
    <>
      <header className={`bar gut bar-${slides[current].id}`}>
        <a href="#inicio" className="brand">
          Gonzalo Ponieman
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="#trabajos">Trabajos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section aria-label="tu web, tu mundo" className="hero">
        {slides.map((slide, i) => {
          const Title = i === 0 ? "h1" : "p";
          return (
            <div
              key={slide.id}
              className={`slide slide-${slide.id}`}
              data-on={i === current}
              aria-hidden={i !== current}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 820px) 1080px, 100vw"
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
              />
              {i === 0 && <div className="veil" aria-hidden="true" />}
              <div className="txt gut">
                <Title className="slide-title">{slide.title}</Title>
                <p className="slide-copy">
                  Hago webs con la personalidad de cada negocio. Así podría verse la de{" "}
                  {slide.business}.
                </p>
                <a href="#contacto" className="slide-cta">
                  Quiero mi web
                </a>
              </div>
            </div>
          );
        })}
      </section>

      <div role="group" aria-label="Cambiar el estilo del banner" className="switcher">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`switch switch-${slide.id}`}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            {slide.label}
            <span className="fill" data-on={i === current} data-run={i === current && playing} />
          </button>
        ))}
        <button
          type="button"
          className="play"
          aria-label={playing ? "Pausar el banner" : "Reproducir el banner"}
          onClick={() => setChoice(!playing)}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
            <path d={playing ? "M3 2h4v14H3zM11 2h4v14h-4z" : "M4 2l12 7-12 7z"} fill="currentColor" />
          </svg>
        </button>
      </div>
    </>
  );
}
