"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function AboutHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="about-hero">
      <div className="container about-hero-grid">
        <div className="fade-up in">
          <span className="eyebrow">{copy.aboutPage.heroBadge}</span>
          <h1 style={{ marginTop: 18 }}>
            {copy.aboutPage.heroTitle[0]}<br/>
            <span className="accent">{copy.aboutPage.heroTitle[1]}</span><br/>
            {copy.aboutPage.heroTitle[2]}
          </h1>
          {copy.aboutPage.heroLede && (
            <p className="lede">{copy.aboutPage.heroLede}</p>
          )}
        </div>
        <div className="fade-up in">
          <div className="about-hero-photo">
            <img src="/assets/hero-truck.png" alt="Commercial truck on the open road" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutStory() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="story-grid">
          <div className="story-head">
            <span className="eyebrow">{copy.aboutPage.storyEyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.aboutPage.storyTitle}</h2>
          </div>
          <div>
            <div className="story-body">
              {copy.aboutPage.storyBody.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="story-pillars">
              {copy.aboutPage.pillars.map((p, i) => {
                const I = Icon[p.ico];
                return (
                  <div className="story-pillar" key={i}>
                    <span className="pico"><I width="18" height="18" /></span>
                    <div>
                      <div className="t">{p.t}</div>
                      <div className="d">{p.d}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutMissionVision() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="mv-split">
          <div className="mv-card">
            <span className="num">01</span>
            <span className="eyebrow">{copy.aboutPage.missionEyebrow}</span>
            <h3>{copy.aboutPage.missionTitle}</h3>
            {copy.aboutPage.missionBody && <p>{copy.aboutPage.missionBody}</p>}
            <div className="pill-row">
              {copy.aboutPage.missionPills.map((p) => <span className="pill" key={p}>{p}</span>)}
            </div>
          </div>
          <div className="mv-card dark">
            <span className="num">02</span>
            <span className="eyebrow">{copy.aboutPage.visionEyebrow}</span>
            <h3>{copy.aboutPage.visionTitle}</h3>
            {copy.aboutPage.visionBody && <p>{copy.aboutPage.visionBody}</p>}
            <div className="pill-row">
              {copy.aboutPage.visionPills.map((p) => <span className="pill" key={p}>{p}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutValues() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="values" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{copy.aboutPage.valuesEyebrow}</span>
          <h2 style={{ marginTop: 14 }}>{copy.aboutPage.valuesTitle}</h2>
        </div>
        <div className="values-grid">
          {copy.aboutPage.values.map((v, i) => {
            const I = Icon[v.ico];
            return (
              <div className="value-card" key={i}>
                <div className="v-num">{String(i + 1).padStart(2, "0")} · {v.t.toUpperCase()}</div>
                <div className="v-ico"><I width="24" height="24" /></div>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutCtaBanner() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="about-cta">
          <div>
            <h3>{copy.aboutPage.ctaTitle}</h3>
            <p>{copy.aboutPage.ctaBody}</p>
          </div>
          <div className="actions">
            <a className="btn btn-accent" href="/#quote">
              {copy.quote} <Icon.ArrowRight className="arrow" width="14" height="14" />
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
