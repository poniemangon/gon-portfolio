"use server";

export type ContactMessage = { nombre: string; email: string; mensaje: string };

export async function sendMessage(input: ContactMessage): Promise<{ ok: boolean }> {
  // Una server action es un endpoint público: no confiar en los tipos.
  const nombre = String(input?.nombre ?? "").replace(/\s+/g, " ").trim();
  const email = String(input?.email ?? "").trim();
  const mensaje = String(input?.mensaje ?? "").trim();

  if (
    !nombre || nombre.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 ||
    !mensaje || mensaje.length > 5000
  ) {
    return { ok: false };
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("Formulario: faltan RESEND_API_KEY o CONTACT_TO_EMAIL (ver .env.example)");
    return { ok: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        reply_to: email,
        subject: `Portfolio: mensaje de ${nombre}`,
        text: `${mensaje}\n\n${nombre} <${email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Formulario: Resend respondió", res.status, await res.text());
    return { ok: res.ok };
  } catch (error) {
    console.error("Formulario: no se pudo enviar", error);
    return { ok: false };
  }
}
