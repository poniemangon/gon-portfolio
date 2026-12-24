import type { Metadata } from "next";
import { Gloock, Jost, Onest, Titan_One } from "next/font/google";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });
const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock" });
const titan = Titan_One({ subsets: ["latin"], weight: "400", variable: "--font-titan" });

export const metadata: Metadata = {
  title: "Gonzalo Ponieman | tu web, tu mundo",
  description:
    "Hago webs con la personalidad de cada negocio. Vivo en Buenos Aires y trabajo a distancia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${onest.variable} ${jost.variable} ${gloock.variable} ${titan.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
