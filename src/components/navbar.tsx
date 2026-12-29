"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import desert from "../assets/theme-logo.jpg";
import sun from "../assets/navbar-sun.png";
import styles from "./navbar.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/services" },
  { label: "API", href: "/api" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {navigation.map(({ label, href }) => (
        <li key={href}>
          <Link href={href} prefetch={false} onNavigate={onNavigate}>
            {label}
          </Link>
        </li>
      ))}
    </>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  // The saved theme is applied before first paint by themeBootScript.

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;

    try {
      localStorage.setItem("inforisen-theme", theme);
    } catch {
      // The current page already has the selected theme.
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav
        aria-label="Main navigation"
        className={styles.nav}
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
      >
        <Link className={styles.brand} href="/" onNavigate={closeMenu}>
          Inforisen
        </Link>

        <ul className={styles.desktopLinks}>
          <NavigationLinks />
        </ul>

        <div className={styles.actions}>
          <Link
            className={styles.signIn}
            href="/signin"
            prefetch={false}
            onNavigate={closeMenu}
          >
            <span className={styles.lock} aria-hidden="true" />
            Sign In
          </Link>

          <Link
            className={styles.signUp}
            href="/signup"
            prefetch={false}
            onNavigate={closeMenu}
          >
            Sign Up
          </Link>

          <button
            aria-label="Toggle color theme"
            className={styles.themeButton}
            onClick={toggleTheme}
            type="button"
          >
            <span className={styles.themeTrack} aria-hidden="true">
              <Image
                className={styles.desert}
                src={desert}
                alt=""
                fill
                sizes="(min-width: 1560px) 56px, 40px"
              />
              <span className={styles.themeThumb}>
                <Image className={styles.sun} src={sun} alt="" unoptimized />
              </span>
            </span>
          </button>

          <button
            aria-controls={menuId}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuButton}
            type="button"
          >
            <span className={styles.menuIcon} aria-hidden="true" />
          </button>
        </div>

        <ul className={styles.mobileLinks} hidden={!menuOpen} id={menuId}>
          <NavigationLinks onNavigate={closeMenu} />
          <li>
            <Link href="/signin" prefetch={false} onNavigate={closeMenu}>
              Sign In
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
