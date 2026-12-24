"use client";

import { type FormEvent, useState } from "react";
import { sendMessage } from "@/app/actions";

const socials = [
  { name: "Instagram", handle: "@poniemangon", url: "https://www.instagram.com/poniemangon" },
  { name: "X", handle: "@poniemangon", url: "https://x.com/poniemangon" },
  {
    name: "LinkedIn",
    handle: "Gonzalo Ponieman",
    url: "https://www.linkedin.com/in/gonzalo-ponieman-a9a353347/",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"writing" | "sending" | "error" | "sent">("writing");
  const [who, setWho] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nombre = String(data.get("nombre"));
    setStatus("sending");
    try {
      const { ok } = await sendMessage({
        nombre,
        email: String(data.get("email")),
        mensaje: String(data.get("mensaje")),
      });
      setWho(nombre);
      setStatus(ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="contact gut">
      <div className="wrap">
        <div className="two contact-grid">
          <div>
            <h2>Contame cómo es tu mundo</h2>
            <p className="contact-intro">
              De qué es tu negocio, qué tiene que hacer la web y si hay alguna que te guste. Con
              eso alcanza para empezar.
            </p>
          </div>
          {status === "sent" ? (
            <div role="status" className="sent">
              <p className="sent-title">Mensaje enviado</p>
              <p className="sent-copy">Gracias, {who}. Te respondo por mail.</p>
              <button type="button" onClick={() => setStatus("writing")}>
                Escribir otro mensaje
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" name="nombre" required maxLength={100} autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="mensaje">¿Qué web necesitás?</label>
                <textarea id="mensaje" name="mensaje" required maxLength={5000} rows={5} />
              </div>
              {status === "error" && (
                <p role="alert" className="form-error">
                  No se pudo enviar el mensaje. Probá de nuevo o escribime por Instagram.
                </p>
              )}
              <button type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Enviando…" : "Enviar mensaje"}
              </button>
            </form>
          )}
        </div>
        <div className="social" role="group" aria-label="Mis redes">
          {socials.map((social) => (
            <a key={social.name} href={social.url}>
              <span className="social-name">{social.name}</span>
              <span className="social-handle">{social.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
