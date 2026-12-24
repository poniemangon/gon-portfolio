"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import bookinest from "@/images/bookinest.jpg";
import ubicaba from "@/images/ubicaba.jpg";

type Work = {
  id: string;
  tab: string;
  name: string;
  image?: StaticImageData;
  alt?: string;
  description: string;
  stack: string;
  url: string;
  linkText: string;
};

const works: Work[] = [
  {
    id: "ubicaba",
    tab: "ubicaba.com",
    name: "UbiCABA",
    image: ubicaba,
    alt: "Pantalla de inicio de UbiCABA con el mapa del día y los modos de juego",
    description:
      "Juego para poner a prueba cuánto conocés Buenos Aires: te da una esquina y la tenés que marcar en el mapa. Más de 1.000 usuarios y 300.000 visitas.",
    stack: "Hecha con React, Supabase y servicios de mapas",
    url: "https://ubicaba.com",
    linkText: "Visitar ubicaba.com",
  },
  {
    id: "bookinest",
    tab: "bookinest.com",
    name: "Bookinest",
    image: bookinest,
    alt: "Pantalla de inicio de Bookinest con tres chicos mostrando sus cuentos personalizados",
    description:
      "Tienda de cuentos personalizados para chicos de 0 a 8 años. Elegís el cuento, lo personalizás y ves cómo queda antes de comprarlo.",
    stack: "Hecha con WordPress, WooCommerce y un plugin a medida",
    url: "https://bookinest.com",
    linkText: "Visitar bookinest.com",
  },
  {
    // TODO: falta la captura (image + alt) y contar para qué es en una o dos frases.
    id: "frankies",
    tab: "Frankie's Gin",
    name: "Frankie's Gin",
    description: "El sitio web de Frankie's Gin.",
    stack: "Hecha con PHP, Laravel y JavaScript",
    url: "https://frankiesgin.infinityfree.io/",
    linkText: "Visitar Frankie's Gin",
  },
];

export default function Works() {
  const [open, setOpen] = useState(0);

  return (
    <section id="trabajos" className="works gut">
      <div className="wrap">
        <h2>Mis trabajos</h2>
        <p className="deskhint">
          Pasá el mouse por cada solapa para ver para qué es y con qué está hecha.
        </p>
        <p className="taphint">Tocá cada solapa para ver para qué es y con qué está hecha.</p>
        <div className="panels">
          {works.map((work, i) => (
            <article
              key={work.id}
              className={`panel panel-${work.id}`}
              data-on={i === open}
              onMouseEnter={() => setOpen(i)}
              onClick={() => setOpen(i)}
            >
              <button
                type="button"
                className="tab"
                aria-expanded={i === open}
                onFocus={() => setOpen(i)}
              >
                {work.tab}
              </button>
              <div className="card">
                {work.image ? (
                  <Image
                    className="shot"
                    src={work.image}
                    alt={work.alt ?? ""}
                    sizes="(max-width: 820px) 100vw, 900px"
                  />
                ) : (
                  <div className="shot shot-empty">Captura de {work.name}</div>
                )}
                <div className="strip">
                  <h3>{work.name}</h3>
                  <div className="more">
                    <p>{work.description}</p>
                    <div>
                      <p>{work.stack}</p>
                      <a href={work.url}>{work.linkText}</a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
