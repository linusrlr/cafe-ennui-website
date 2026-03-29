import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cafe Bar Ennui | Restaurant & Bar in Ludwigsburg",
  description:
    "Cafe Bar Ennui – Genuss mit Stil mitten in Ludwigsburg. Frühstück, Pasta, Bowls, Burger und mehr. Seit Jahrzehnten eine feste Größe in der Fußgängerzone.",
  keywords: [
    "Café Ludwigsburg",
    "Frühstück Ludwigsburg",
    "Restaurant Ludwigsburg",
    "Cafe Ennui",
    "Brunch Ludwigsburg",
    "Pasta",
    "Bowls",
  ],
  openGraph: {
    title: "Cafe Bar Ennui | Ludwigsburg",
    description: "Genuss mit Stil – Mitten in Ludwigsburg",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
