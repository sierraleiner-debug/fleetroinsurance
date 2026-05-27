"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

export function ContactHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="contact-hero">
      <div className="container contact-hero-grid">
        <div className="fade-up in">
          <span className="eyebrow">{copy.contactPage.heroBadge}</span>
          <h1 style={{ marginTop: 18 }}>
            {copy.contactPage.heroTitle[0]}<br/>
            <span className="accent">{copy.contactPage.heroTitle[1]}</span><br/>
            {copy.contactPage.heroTitle[2]}
          </h1>
          {copy.contactPage.heroLede && (
            <p className="lede">{copy.contactPage.heroLede}</p>
          )}
          <div className="hero-ctas" style={{ marginTop: copy.contactPage.heroLede ? 32 : 28 }}>
            <a className="btn btn-primary" href={"tel:" + copy.phoneRaw}>
              <Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}
            </a>
            <a className="btn btn-ghost" href="#message">
              <Icon.Mail width="14" height="14" /> {copy.contactPage.emailCta}
            </a>
          </div>
        </div>
        <div className="fade-up in">
          <div className="contact-hero-photo-card">
            <img src="/assets/contact-hero.png" alt="Connect with the Fleetro team" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFormPanel() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  /* Same submit lifecycle as the home QuoteCTA — idle → submitting → success/error.
     On success the form is reset and a banner appears; on error we keep the data so
     the customer doesn't have to retype anything. */
  const INITIAL = { name: "", phone: "", email: "", company: "", dot: "", subject: "", message: "" };
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      /* Drop in a real API call here, e.g.:
         const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
         if (!r.ok) throw new Error("submit_failed"); */
      await new Promise((res) => setTimeout(res, 900));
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
  const successCopy = copy.contact.form.success || "Your message has been submitted.";
  const errorCopy   = copy.contact.form.error   || "Something went wrong. Please try again.";
  const submittingCopy = copy.contact.form.submitting || "Sending…";

  return (
    <section id="message" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-form-panel">
          <div className="contact-form-side">
            <span className="eyebrow">{copy.contactPage.formCol.eyebrow}</span>
            <h2 style={{ marginTop: 14, fontSize: "clamp(24px, 2.4vw, 30px)" }}>{copy.contactPage.formCol.title}</h2>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)", marginTop: 8 }}>{copy.contactPage.formCol.sub}</p>

            <form className="cf-form" onSubmit={onSubmit} noValidate aria-busy={isSubmitting}>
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

              <div className="row-2">
                <div className="fld">
                  <label>{copy.contact.form.name}</label>
                  <input required value={form.name} onChange={set("name")} placeholder="Miguel Ramírez" disabled={isSubmitting} />
                </div>
                <div className="fld">
                  <label>{copy.contact.form.phone}</label>
                  <input required value={form.phone} onChange={set("phone")} placeholder="(936) 297-5793" disabled={isSubmitting} />
                </div>
              </div>
              <div className="row-2">
                <div className="fld">
                  <label>{copy.contact.form.email}</label>
                  <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" disabled={isSubmitting} />
                </div>
                <div className="fld">
                  <label>{copy.contact.form.company}</label>
                  <input value={form.company} onChange={set("company")} placeholder="RM Transportes LLC" disabled={isSubmitting} />
                </div>
              </div>
              <div className="row-2">
                <div className="fld">
                  <label>{copy.contact.form.dot}</label>
                  <input value={form.dot} onChange={set("dot")} placeholder="DOT 1234567" disabled={isSubmitting} />
                </div>
                <div className="fld">
                  <label>{copy.contact.form.subject}</label>
                  <input value={form.subject} onChange={set("subject")} placeholder="New venture insurance" disabled={isSubmitting} />
                </div>
              </div>
              <div className="fld">
                <label>{copy.contact.form.message}</label>
                <textarea value={form.message} onChange={set("message")} placeholder="Tell us about your operation, current coverage, and what you're looking for." disabled={isSubmitting} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%", height: 50, marginTop: 8 }} disabled={isSubmitting}>
                {isSubmitting
                  ? (<><span className="quote-spinner" aria-hidden="true" /> {submittingCopy}</>)
                  : (<>{copy.contact.form.submit} <Icon.ArrowRight className="arrow" width="14" height="14" /></>)}
              </button>
              <div className="safety-line">
                <Icon.Shield width="13" height="13" />
                Your information is safe with us.
              </div>
            </form>
          </div>

          <div className="contact-info-side">
            <span className="eyebrow">{copy.contactPage.infoCol.eyebrow}</span>
            {copy.contactPage.infoCol.cards.map((c, i) => {
              const I = Icon[c.ico];
              const isPhone = c.ico === "Phone";
              const isMail = c.ico === "Mail";
              const valEl = isPhone
                ? <a href={"tel:" + copy.phoneRaw} className="val">{c.val}</a>
                : isMail
                ? <a href={"mailto:" + c.val} className="val">{c.val}</a>
                : <div className="val">{c.val}</div>;
              return (
                <div className="contact-info-card" key={i}>
                  <div className="ic"><I width="20" height="20" /></div>
                  <div>
                    <div className="lbl">{c.lbl}</div>
                    {valEl}
                  </div>
                </div>
              );
            })}
            {copy.contactPage.infoCol.footnote && (
              <p className="contact-info-footnote">{copy.contactPage.infoCol.footnote}</p>
            )}
            <figure className="contact-team-image">
              <img src="/assets/support-team.png" alt="Fleetro customer support team" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFeatures() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-features">
          {copy.contactPage.features.map((f, i) => {
            const I = Icon[f.ico];
            return (
              <div className="contact-feature" key={i}>
                <div className="ico"><I width="20" height="20" /></div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactBanner() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="closing-banner">
          <span className="eyebrow">{copy.contactPage.mapEyebrow}</span>
          <h2>{copy.contactPage.mapTitle}</h2>
          <p>{copy.contactPage.mapBody}</p>
        </div>
      </div>
    </section>
  );
}
