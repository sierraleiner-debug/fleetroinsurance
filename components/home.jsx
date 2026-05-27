"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function Hero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text reveal in">
          <span className="eyebrow">{copy.heroBadge}</span>
          <h1 style={{ marginTop: 18 }}>
            {copy.heroTitle[0]}<br/>
            {copy.heroTitle[1]}<br/>
            <span className="accent">{copy.heroTitle[2]}</span>
          </h1>
          <p className="lede">{copy.heroLede}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#quote">{copy.quote} <Icon.ArrowRight className="arrow" width="14" height="14" /></a>
            <a className="btn btn-ghost" href={"tel:" + copy.phoneRaw}><Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}</a>
          </div>
          <div className="hero-features">
            <div className="hero-feature"><Icon.Bolt /><span>{copy.heroFeatures[0]}</span></div>
            <div className="hero-feature"><Icon.Headset /><span>{copy.heroFeatures[1]}</span></div>
            <div className="hero-feature"><Icon.Coins /><span>{copy.heroFeatures[2]}</span></div>
          </div>
        </div>
        <div className="hero-visual reveal in">
          <div className="hero-photo">
            <img src="/assets/hero-truck.png" alt="Class 8 truck on the open road at sunrise" />
            {copy.heroStateChips.length > 0 && (
              <div className="state-chips">
                {copy.heroStateChips.map((c, i) => <span className="state-chip" key={i}>{c}</span>)}
              </div>
            )}
            <div className="floating-card">
              <span className="pill"><Icon.Headset width="18" height="18"/></span>
              <div>
                <div className="ttl">{copy.heroFloatTitle}</div>
                <div className="val">{copy.heroFloatVal}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Coverage() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{copy.coverage.eyebrow}</span>
          <h2 style={{ marginTop: 14 }}>{copy.coverage.title}</h2>
          <p>{copy.coverage.lede}</p>
        </div>
        <div className="coverage-grid">
          {copy.coverage.items.map((it, i) => {
            const I = Icon[it.icon];
            return (
              <div className="card card-hover coverage-card" key={i}>
                <div className="ico-tile"><I width="22" height="22" /></div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
                <span className="learn">Learn more <Icon.ArrowRight /></span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Compliance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="compliance" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="compliance">
          <div>
            <span className="eyebrow">{copy.compliance.eyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.compliance.title}</h2>
            <p className="lede">{copy.compliance.lede}</p>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-on-dark" href="#quote">Get started <Icon.ArrowRight className="arrow" width="14" height="14" /></a>
            </div>
          </div>
          <div className="compliance-list">
            {copy.compliance.items.map((it, i) => {
              const I = Icon[it.ico];
              return (
                <a className="compliance-item" key={i} href="#">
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

export function Process() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="process">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{copy.process.eyebrow}</span>
          <h2 style={{ marginTop: 14 }}>{copy.process.title}</h2>
          <p>{copy.process.lede}</p>
        </div>
        <div className="process-grid">
          {copy.process.steps.map((s, i) => (
            <div className="process-step" key={i}>
              <div className="num"><span>STEP {s.num}</span><span className="dot"/></div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteCTA() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  /* Form state machine — string status keeps the JSX simple. */
  const INITIAL = { mc: "", name: "", phone: "", units: "1", service: "Commercial Truck Insurance" };
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      /* Submit the lead. Replace this with your real API call when ready.
         Important: only reset the form AFTER a successful response — if it
         throws, we keep the user's input intact so they don't lose data. */
      await new Promise((res) => setTimeout(res, 900));
      // Example real call:
      //   const r = await fetch("/api/quote", { method: "POST", body: JSON.stringify(form) });
      //   if (!r.ok) throw new Error("submit_failed");
      setForm(INITIAL);
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const isSubmitting = status === "submitting";
  const showBanner = status === "success" || status === "error";
  const successCopy = copy.cta.form.success || "Your quote request has been submitted.";
  const errorCopy   = copy.cta.form.error   || "Something went wrong. Please try again.";
  const submittingCopy = copy.cta.form.submitting || "Sending…";

  return (
    <section id="quote">
      <div className="container">
        <div className="quote-cta">
          <div>
            <span className="eyebrow">{copy.cta.eyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.cta.title}</h2>
            <p className="lede">{copy.cta.lede}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
              {copy.cta.benefits.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--accent-soft)", color: "var(--accent-ink)", display: "grid", placeItems: "center" }}>
                    <Icon.Check width="14" height="14" />
                  </span>
                  <span style={{ fontWeight: 500, color: "var(--navy)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <form className="quote-form" onSubmit={onSubmit} noValidate aria-busy={isSubmitting}>
            {showBanner && (
              <div
                role="status"
                aria-live="polite"
                className={"quote-banner " + (status === "success" ? "is-success" : "is-error")}
              >
                <span className="qb-ic">
                  {status === "success"
                    ? <Icon.Check width="14" height="14" />
                    : <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6.5"/><path d="M8 5v4M8 11.5v.01"/></svg>}
                </span>
                <span>{status === "success" ? successCopy : errorCopy}</span>
              </div>
            )}

            <div className="fld">
              <label>{copy.cta.form.name}</label>
              <input value={form.name} onChange={set("name")} placeholder="Miguel Ramírez" required disabled={isSubmitting} />
            </div>
            <div className="row-2">
              <div className="fld">
                <label>{copy.cta.form.mc}</label>
                <input value={form.mc} onChange={set("mc")} placeholder="MC 1234567" disabled={isSubmitting} />
              </div>
              <div className="fld">
                <label>{copy.cta.form.phone}</label>
                <input value={form.phone} onChange={set("phone")} placeholder="(936) 297-5793" required disabled={isSubmitting} />
              </div>
            </div>
            <div className="row-2">
              <div className="fld">
                <label>{copy.cta.form.units}</label>
                <select value={form.units} onChange={set("units")} disabled={isSubmitting}>
                  <option>1</option><option>2-5</option><option>6-10</option><option>11-25</option><option>26-50</option><option>50+</option>
                </select>
              </div>
              <div className="fld">
                <label>{copy.cta.form.service}</label>
                <select value={form.service} onChange={set("service")} disabled={isSubmitting}>
                  <option>Commercial Truck Insurance</option>
                  <option>New Venture</option>
                  <option>Fleet Coverage</option>
                  <option>Cargo Insurance</option>
                  <option>Physical Damage</option>
                  <option>DOT & MC Filings</option>
                  <option>Permits</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary submit" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? (<><span className="quote-spinner" aria-hidden="true" /> {submittingCopy}</>)
                : (<>{copy.cta.form.submit} <Icon.ArrowRight className="arrow" width="14" height="14" /></>)}
            </button>
            <p className="tinytext">{copy.cta.form.finePrint}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
