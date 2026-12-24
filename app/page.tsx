import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import WorldClocks from "@/components/WorldClocks";
import Works from "@/components/Works";

export default function Home() {
  return (
    <div id="inicio" className="page">
      <Hero />
      <main>
        <section className="anywhere gut">
          <div className="wrap two">
            <div>
              <h2>trabajo donde sea, cuando sea</h2>
              <p>
                Vivo en Buenos Aires y trabajo a distancia. No importa dónde esté tu negocio ni a
                qué hora se te ocurra la idea: escribime.
              </p>
              <a href="#contacto" className="anywhere-cta">
                Quiero mi web
              </a>
            </div>
            <WorldClocks />
          </div>
        </section>
        <Works />
        <Contact />
      </main>
      <footer className="footer gut">
        <div className="wrap">
          <span>© 2026 Gonzalo Ponieman, Buenos Aires</span>
          <a href="#inicio">Volver arriba</a>
        </div>
      </footer>
    </div>
  );
}
