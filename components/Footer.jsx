"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }

export function Footer() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  const f = copy.footer;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand footer-brand-link" href="/" aria-label="Fleetro">
              <img className="footer-brand-logo" src="assets/fleetro-logo-footer.png" alt="Fleetro · Commercial Trucking Solutions" />
            </a>
            <p className="footer-brand-text">{f.tagline}</p>
          </div>

          <div>
            <h4>{f.navTitle}</h4>
            <ul>
              {f.navLinks.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{f.servicesTitle}</h4>
            <ul>
              {f.servicesLinks.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{f.contactTitle}</h4>
            <ul>
              <li><a href={"tel:" + copy.phoneRaw}>{f.contactPhone}</a></li>
              <li><a href={"mailto:" + f.contactEmail}>{f.contactEmail}</a></li>
              {f.contactHours && <li className="footer-meta">{f.contactHours}</li>}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{f.copyright}</span>
          {f.legalLinks && f.legalLinks.length > 0 && (
            <div className="legal-links">
              {f.legalLinks.map(l => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
