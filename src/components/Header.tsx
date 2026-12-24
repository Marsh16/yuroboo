"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GridIcon, HomeIcon } from "./Icons";

const links = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/work", label: "Catalog", Icon: GridIcon },
];

export function Header() {
  const pathname = usePathname();

  return (
    <>
      <div className="header-fade" />
      <header className="header">
        <Link href="/" className="logo" aria-label="Yuroboo home">
          <Image src="/images/logo.png" width={61} height={48} alt="" priority />
        </Link>
        <nav className="nav">
          {links.map(({ href, label, Icon }) => (
            <Link key={href} href={href} aria-label={label} aria-current={pathname === href ? "page" : undefined}>
              <Icon />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
