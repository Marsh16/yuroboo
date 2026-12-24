import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { InstagramIcon, LineIcon, ShopeeIcon } from "@/components/Icons";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const title = "Yuroboo's Portfolio";
const description = "Portfolio website showcasing my work as a Tech Developer";

export const metadata: Metadata = {
  metadataBase: new URL("https://yuroboo.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: title },
  twitter: { card: "summary_large_image" },
};

const social = [
  { name: "Line", href: "https://line.me/ti/p/7KuOuTib5B", Icon: LineIcon },
  { name: "Instagram", href: "https://www.instagram.com/yuro.boo/", Icon: InstagramIcon },
  { name: "Shopee", href: "https://shopee.co.id/yuro_boo", Icon: ShopeeIcon },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <span>© {new Date().getFullYear()} / Yuroboo</span>
          <div className="social">
            {social.map(({ name, href, Icon }) => (
              <a key={name} href={href} title={name} aria-label={name} target="_blank" rel="noreferrer">
                <Icon />
              </a>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
