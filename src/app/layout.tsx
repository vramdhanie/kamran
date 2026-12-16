import type { Metadata } from "next";
import { Cinzel, Crimson_Pro } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-cinzel" });
const crimson = Crimson_Pro({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kamranramdhanie.com"),
  title: {
    default: "Kamran — The Quest Log",
    template: "%s · Kamran's Quest Log",
  },
  description: "Short stories by Kamran. Each story is a quest — new quests appear as they are written.",
  openGraph: {
    type: "website",
    title: "Kamran — The Quest Log",
    description: "Short stories by Kamran. Each story is a quest.",
    url: "https://kamranramdhanie.com",
    siteName: "Kamran's Quest Log",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${crimson.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-gold/15 p-7 text-center text-sm text-dim">
          kamranramdhanie.com — stories by Kamran
        </footer>
      </body>
    </html>
  );
}
