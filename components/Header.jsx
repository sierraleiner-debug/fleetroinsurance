"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }

/* Header — App Router variant. The page passes its slug via currentPage;
   language toggle reads/writes the shared I18nProvider context. */
export function Header({ currentPage = "home" }) {
  const { lang, setLang } = useLanguage();
  const copy = getCopy(lang);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Always absolute so links work from any page
  const slugs = ["/", "/services", "/payments", "/contact", "/about"];
  // Map currentPage → active nav index (order: home, services, payments, contact, about)
  const pageIdx = { home: 0, services: 1, payments: 2, contact: 3, about: 4 };
  const activeIdx = pageIdx[currentPage] ?? 0;

  return (
    <header className={"site-header " + (scrolled ? "scrolled" : "")}>
      <div className="container nav">
        <div className="nav-left">
          <a className="brand" href="/" aria-label="Fleetro">
            <img className="brand-logo" src="assets/fleetro-logo.png" alt="Fleetro" />
          </a>
          <nav className="nav-links">
            {copy.nav.map((n, i) => (
              <a key={n} className={"nav-link " + (i === activeIdx ? "active" : "")} href={slugs[i]}>{n.toUpperCase()}</a>
            ))}
          </nav>
        </div>
        <div className="nav-right">
          <div className="lang-toggle" role="tablist" aria-label="Language">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
          </div>
          <a className="btn btn-primary" href={currentPage === "home" ? "#quote" : "/#quote"}>
            {copy.quote}
            <Icon.ArrowRight className="arrow" width="14" height="14" />
          </a>
          <button className="menu-btn" aria-label="Menu"><Icon.Menu width="20" height="20" /></button>
        </div>
      </div>
    </header>
  );
}
