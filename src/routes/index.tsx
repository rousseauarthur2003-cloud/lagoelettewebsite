import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import bodyHtml from "@/goelette/body.html?raw";
import jsonLd from "@/goelette/jsonld.json";
import { initGoelette } from "@/goelette/init";
import "@/goelette/goelette.css";

const TITLE =
  "La Goëlette — Restaurant & brasserie à L'Aiguillon-sur-Mer (Vendée)";
const DESCRIPTION =
  "La Goëlette, brasserie familiale au cœur de L'Aiguillon-sur-Mer : huîtres n°3 de L'Aiguillon, noix de Saint-Jacques, poissons, viandes, burgers, camembert rôti, desserts maison, menu du jour à 19,90 €. Réservation au 02 51 27 64 88.";
const OG_DESCRIPTION =
  "Une escale gourmande au cœur de L'Aiguillon-sur-Mer. Huîtres, Saint-Jacques, poissons, viandes, burgers et desserts maison. Ambiance familiale.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { name: "geo.placename", content: "L'Aiguillon-sur-Mer, Vendée" },
      { name: "geo.region", content: "FR-PDL" },
      { property: "og:type", content: "restaurant" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:site_name", content: "La Goëlette" },
      {
        property: "og:title",
        content: "La Goëlette — Restaurant & brasserie à L'Aiguillon-sur-Mer",
      },
      { property: "og:description", content: OG_DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#131B41" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Lato:ital,wght@0,400;0,700;0,900;1,400&family=Parisienne&display=swap",
      },
    ],
    
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-C9HGQ6DHK6",
        async: true,
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-C9HGQ6DHK6');
        `,
      },
    ],
  }),
  component: Index,
});


function Index() {
  useEffect(() => {
    initGoelette();
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
