"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function ServicesHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  React.useEffect(() => {
    const el = document.querySelector(".services-hero-banner .banner-image");
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const update = () => {
      const max = el.offsetHeight || 600;
      const y = Math.min(max * 0.6, Math.max(0, window.scrollY));
      el.style.setProperty("--parallax", (y * 0.18).toFixed(1) + "px");
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="contact-hero-banner services-hero-banner">
      <div className="banner-image" aria-hidden="true">
        <div className="banner-zoom">
          <img src="/assets/services-hero.png" alt="" />
        </div>
      </div>
      <div className="banner-overlay" aria-hidden="true"></div>
      <div className="banner-light" aria-hidden="true"></div>
      <div className="container banner-content fade-up in">
        <span className="eyebrow">{copy.servicesPage.heroBadge}</span>
        <h1>
          {copy.servicesPage.heroTitle[0]}<br/>
          <span className="accent">{copy.servicesPage.heroTitle[1]}</span><br/>
          {copy.servicesPage.heroTitle[2]}
        </h1>
        {copy.servicesPage.heroLede && (
          <p className="banner-lede">{copy.servicesPage.heroLede}</p>
        )}
      </div>
    </section>
  );
}

export function ServicesPillars() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="services-pillars">
      <div className="container">
        <div className="section-head services-section-head">
          <span className="eyebrow">{copy.servicesPage.pillarsEyebrow}</span>
          {copy.servicesPage.pillarsTitle && <h2>{copy.servicesPage.pillarsTitle}</h2>}
          {copy.servicesPage.pillarsBody && <p>{copy.servicesPage.pillarsBody}</p>}
        </div>
        <div className="pillars-grid">
          {copy.servicesPage.pillars.map((p, i) => {
            const I = Icon[p.ico];
            return (
              <div className="pillar-card" key={i}>
                <span className="ic"><I width="18" height="18" /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesInsurance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head services-section-head">
          <span className="eyebrow">{copy.servicesPage.insuranceEyebrow}</span>
          <h2>{copy.servicesPage.insuranceTitle}</h2>
          {copy.servicesPage.insuranceLede && <p>{copy.servicesPage.insuranceLede}</p>}
        </div>
        <div className="coverage-grid">
          {copy.coverage.items.map((it, i) => {
            const I = Icon[it.icon];
            return (
              <div className="card card-hover coverage-card" key={i}>
                <div className="ico-tile"><I width="22" height="22" /></div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesCompliance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="compliance">
          <div>
            <span className="eyebrow">{copy.servicesPage.complianceEyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.servicesPage.complianceTitle}</h2>
            {copy.servicesPage.complianceLede && <p className="lede">{copy.servicesPage.complianceLede}</p>}
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-on-dark" href="/contact">
                {copy.servicesPage.complianceCta || "Contact Fleetro"}
                <Icon.ArrowRight className="arrow" width="14" height="14" />
              </a>
            </div>
          </div>
          <div className="compliance-list">
            {copy.servicesPage.complianceItems.map((it, i) => {
              const I = Icon[it.ico];
              return (
                <a className="compliance-item" key={i} href="/contact">
                  <span className="ico"><I width="18" height="18" /></span>
                  <span>
                    <div className="title">{it.title}</div>
                    <div className="desc">{it.desc}</div>
                  </span>
                  <span className="chev"><Icon.Chevron width="18" height="18" /></span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesCoi() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  const INITIAL = {
    dot: "", phone: "", email: "",
    holderName: "", address: "", city: "", state: "", zip: "",
    sendEmail: "", attention: "",
    customerCopy: "",
  };
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [form, setForm] = useState(INITIAL);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const f = copy.servicesPage.coi.fields;

  // Lock background scroll while the modal is open
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape" && status !== "submitting") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, status]);

  const closeModal = () => {
    if (status === "submitting") return;
    setOpen(false);
    /* Clear any stale success/error banner state once the modal is dismissed
       so the next open starts fresh. Defer briefly so the close animation
       can play without the banner vanishing mid-frame. */
    window.setTimeout(() => setStatus("idle"), 250);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      /* Real implementation goes here, e.g.:
         const r = await fetch("/api/coi", { method: "POST", body: JSON.stringify(form) });
         if (!r.ok) throw new Error("submit_failed"); */
      await new Promise((res) => setTimeout(res, 1000));
      // Reset fields only after successful submit.
      setForm(INITIAL);
      setStatus("success");
      // Auto-clear banner so the form returns to its idle, ready-for-new-request state.
      window.setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      // On failure, KEEP the customer's input so they don't lose anything.
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const isSubmitting = status === "submitting";
  const showBanner = status === "success" || status === "error";
  const successCopy = copy.servicesPage.coi.sent;
  const errorCopy = copy.servicesPage.coi.error || "Something went wrong.";
  const submittingCopy = copy.servicesPage.coi.submitting || "Sending…";

  return (
    <section className="services-coi" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="coi-card">
          <div className="coi-card-text">
            <h2>{copy.servicesPage.coiTitle}</h2>
            <p>{copy.servicesPage.coiBody}</p>
          </div>
          <div className="coi-card-action">
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              <Icon.Doc width="14" height="14" />
              {copy.servicesPage.coiButton}
              <Icon.ArrowRight className="arrow" width="14" height="14" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="coi-modal-root" role="dialog" aria-modal="true" aria-labelledby="coi-modal-title">
          <div className="coi-backdrop" onClick={closeModal} aria-hidden="true" />
          <div className="coi-modal">
            <header className="coi-modal-head">
              <div>
                <span className="eyebrow">{copy.servicesPage.coiEyebrow}</span>
                <h3 id="coi-modal-title">{copy.servicesPage.coiModalTitle}</h3>
                <p>{copy.servicesPage.coiModalSub}</p>
              </div>
              <button type="button" className="coi-close" onClick={closeModal} aria-label="Close" disabled={isSubmitting}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </header>

            <form className="coi-form" onSubmit={submit} noValidate aria-busy={isSubmitting}>
              {showBanner && (
                <div
                  role="status"
                  aria-live="polite"
                  className={"quote-banner " + (status === "success" ? "is-success" : "is-error")}
                  style={{ marginBottom: 18 }}
                >
                  <span className="qb-ic">
                    {status === "success"
                      ? <Icon.Check width="14" height="14" />
                      : <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6.5"/><path d="M8 5v4M8 11.5v.01"/></svg>}
                  </span>
                  <span>{status === "success" ? successCopy : errorCopy}</span>
                </div>
              )}

              {/* Customer information */}
              <div className="coi-section">
                <div className="coi-section-title">{copy.servicesPage.coi.sectionCustomer}</div>
                <div className="coi-row coi-row-3">
                  <Field label={f.dot} required value={form.dot} onChange={set("dot")} placeholder="DOT 1234567" disabled={isSubmitting} />
                  <Field label={f.phone} required type="tel" value={form.phone} onChange={set("phone")} placeholder="(936) 297-5793" disabled={isSubmitting} />
                  <Field label={f.email} required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" disabled={isSubmitting} />
                </div>
              </div>

              {/* Certificate Holder */}
              <div className="coi-section">
                <div className="coi-section-title">{copy.servicesPage.coi.sectionHolder}</div>
                <div className="coi-row coi-row-1">
                  <Field label={f.holderName} required value={form.holderName} onChange={set("holderName")} placeholder="Acme Logistics LLC" disabled={isSubmitting} />
                </div>
                <div className="coi-row coi-row-1">
                  <Field label={f.address} value={form.address} onChange={set("address")} placeholder="500 Industrial Blvd" disabled={isSubmitting} />
                </div>
                <div className="coi-row coi-row-3">
                  <Field label={f.city} value={form.city} onChange={set("city")} placeholder="Atlanta" disabled={isSubmitting} />
                  <Field label={f.state} value={form.state} onChange={set("state")} placeholder="GA" disabled={isSubmitting} />
                  <Field label={f.zip} value={form.zip} onChange={set("zip")} placeholder="30301" disabled={isSubmitting} />
                </div>
              </div>

              {/* Send To */}
              <div className="coi-section">
                <div className="coi-section-title">{copy.servicesPage.coi.sectionSendTo}</div>
                <div className="coi-row coi-row-2">
                  <Field label={f.sendEmail} required type="email" value={form.sendEmail} onChange={set("sendEmail")} placeholder="recipient@company.com" disabled={isSubmitting} />
                  <Field label={f.attention} value={form.attention} onChange={set("attention")} placeholder="John Smith" disabled={isSubmitting} />
                </div>
              </div>

              {/* Optional */}
              <div className="coi-section">
                <div className="coi-section-title">{copy.servicesPage.coi.sectionOptional}</div>
                <div className="coi-row coi-row-1">
                  <Field label={f.customerCopy} type="email" value={form.customerCopy} onChange={set("customerCopy")} placeholder="your@email.com (optional)" disabled={isSubmitting} />
                </div>
              </div>

              <div className="coi-actions">
                <button type="button" className="btn btn-ghost" onClick={closeModal} disabled={isSubmitting}>
                  {copy.servicesPage.coi.cancel}
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting
                    ? (<><span className="quote-spinner" aria-hidden="true" /> {submittingCopy}</>)
                    : (<>{copy.servicesPage.coi.submit} <Icon.ArrowRight className="arrow" width="14" height="14" /></>)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export function Field({ label, required, type = "text", value, onChange, placeholder, disabled }) {
  return (
    <label className="coi-field">
      <span className="coi-label">
        {label}
        {required && <span className="coi-req" aria-hidden="true">*</span>}
      </span>
      <input type={type} required={required} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} />
    </label>
  );
}

export function ServicesCtaBanner() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="about-cta">
          <div>
            <h3>{copy.servicesPage.ctaTitle}</h3>
            <p>{copy.servicesPage.ctaBody}</p>
          </div>
          <div className="actions">
            <a className="btn btn-accent" href="/contact">
              Contact Fleetro <Icon.ArrowRight className="arrow" width="14" height="14" />
            </a>
            <a className="btn btn-ghost" href={"tel:" + copy.phoneRaw}>
              <Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
