"use client";

import { useSyncExternalStore } from "react";

const cities = [
  { name: "Buenos Aires", timeZone: "America/Argentina/Buenos_Aires" },
  { name: "Ciudad de México", timeZone: "America/Mexico_City" },
  { name: "Nueva York", timeZone: "America/New_York" },
  { name: "Madrid", timeZone: "Europe/Madrid" },
];

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

// Solo cambia una vez por minuto, así que solo re-renderiza una vez por minuto.
const currentMinute = () => Math.floor(Date.now() / 60_000);

export default function WorldClocks() {
  // La página se genera en el build: la hora recién se conoce en el navegador.
  const minute = useSyncExternalStore<number | null>(subscribe, currentMinute, () => null);

  return (
    <div role="group" aria-label="Hora actual en distintas ciudades" className="clocks">
      {cities.map(({ name, timeZone }) => (
        <div key={name} className="clock">
          <span>{name}</span>
          <span className="clock-time">
            {minute === null
              ? "--:--"
              : new Intl.DateTimeFormat("es-AR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hourCycle: "h23",
                  timeZone,
                }).format(minute * 60_000)}
          </span>
        </div>
      ))}
    </div>
  );
}
