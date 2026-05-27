"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function PaymentsHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  // Subtle parallax — translates the banner image at ~18% of scroll speed.
  // Same pattern as the Contact page banner for consistency.
  React.useEffect(() => {
    const el = document.querySelector(".payments-hero-banner .banner-image");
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
    <section className="contact-hero-banner payments-hero-banner">
      <div className="banner-image" aria-hidden="true">
        <div className="banner-zoom">
          <img src="/assets/payments-hero.png" alt="" />
        </div>
      </div>
      <div className="banner-overlay" aria-hidden="true"></div>
      <div className="banner-light" aria-hidden="true"></div>
      <div className="container banner-content fade-up in">
        <span className="eyebrow">{copy.paymentsPage.heroBadge}</span>
        <h1>
          {copy.paymentsPage.heroTitle[0]}<br/>
          <span className="accent">{copy.paymentsPage.heroTitle[1]}</span><br/>
          {copy.paymentsPage.heroTitle[2]}
        </h1>
        {copy.paymentsPage.heroLede && (
          <p className="banner-lede">{copy.paymentsPage.heroLede}</p>
        )}
      </div>
    </section>
  );
}

export function PaymentsCheckout() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  const [tab, setTab] = useState(0);
  const [card, setCard] = useState("");
  const [name, setName] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [zip, setZip] = useState("");
  const [policy, setPolicy] = useState("");
  // Amount is the single source of truth for both the summary card and the
  // submit button label. Default is blank so the page doesn't show a
  // pre-filled value the customer didn't choose.
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // Strip everything except digits and a single decimal, cap at 2 decimals.
  const sanitizeAmount = (v) => {
    let s = String(v).replace(/[^0-9.]/g, "");
    // Only one decimal point
    const firstDot = s.indexOf(".");
    if (firstDot !== -1) {
      s = s.slice(0, firstDot + 1) + s.slice(firstDot + 1).replace(/\./g, "");
      // Cap decimals to 2
      const [whole, frac] = s.split(".");
      s = whole + "." + (frac || "").slice(0, 2);
    }
    // Strip leading zeros except "0" / "0.xx"
    if (s.length > 1 && s[0] === "0" && s[1] !== ".") s = s.replace(/^0+/, "") || "0";
    return s;
  };

  // Pretty US currency for display in summary + button.
  const formatUSD = (val) => {
    const n = Number(val);
    if (!isFinite(n) || n <= 0) return "$0.00";
    return n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const amountValue = Number(amount);
  const isValidAmount = isFinite(amountValue) && amountValue > 0;
  const amountDisplay = isValidAmount ? formatUSD(amountValue) : "$0.00";

  // Build the submit label dynamically. Falls back to a neutral copy when
  // the entered amount isn't valid. The "Pay" stem is pulled from the
  // existing translation and stripped of any hardcoded amount.
  const payVerb = (copy.payments.form.submit || "Pay").replace(/\$[\d,]+(\.\d{2})?/, "").trim() || "Pay";
  const submitLabel = isValidAmount
    ? `${payVerb.split(" ")[0]} ${amountDisplay}`
    : (window.FleetroI18n && window.FleetroI18n.get() === "es"
        ? "Ingrese un monto para continuar"
        : "Enter amount to continue");

  const formatCard = (v) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  /* Robust expiration-date formatter. Accepts only digits, auto-inserts
     " / " between month and year, validates the month (01–12), and
     clamps to 5 visible characters ("MM / YY"). */
  const formatExp = (raw) => {
    const digits = String(raw).replace(/\D/g, "").slice(0, 4);
    if (digits.length === 0) return "";
    let mm = digits.slice(0, 2);
    // Auto-correct invalid month digit-by-digit:
    //   first digit > 1 → prepend "0" so "5" becomes "05"
    //   two digits with month > 12 → cap at "12"
    if (mm.length === 1 && Number(mm) > 1) mm = "0" + mm;
    if (mm.length === 2) {
      if (Number(mm) === 0) mm = "01";
      if (Number(mm) > 12) mm = "12";
    }
    const yy = digits.slice(2, 4);
    if (digits.length <= 2) {
      // Show "MM / " hint as soon as the month is complete so the user
      // visually understands the next two digits go to the year.
      return mm.length === 2 ? mm + " / " : mm;
    }
    return mm + " / " + yy;
  };
  /* Format helpers for the form inputs themselves — the decorative
     glass card preview was removed; the secure payment field is the
     sole place that sees card digits (Stripe Element in production). */

  /* ------------------------------------------------------------------
     Validation. A required-field check runs continuously to drive the
     Pay button's disabled state. Inline error messages only appear
     AFTER the customer first tries to submit (or blurs a specific
     field), so the form doesn't yell at them while they're still
     filling things out. */
  const [attempted, setAttempted] = useState(false);
  const [touched, setTouched] = useState({});
  const markTouched = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const cardDigits = card.replace(/\D/g, "");
  const expDigits = exp.replace(/\D/g, "");

  // Is the expiration date a complete, in-the-future MM/YY?
  const isValidExp = (() => {
    if (expDigits.length !== 4) return false;
    const mm = Number(expDigits.slice(0, 2));
    const yy = Number(expDigits.slice(2, 4));
    if (mm < 1 || mm > 12) return false;
    const now = new Date();
    const curYY = now.getFullYear() % 100;
    const curMM = now.getMonth() + 1;
    if (yy < curYY) return false;
    if (yy === curYY && mm < curMM) return false;
    return true;
  })();

  // Card payment: every field must be valid. Bank tab is a placeholder.
  const validations = {
    amount:  isValidAmount,
    policy:  policy.trim().length > 0,
    name:    tab !== 0 || name.trim().length > 0,
    card:    tab !== 0 || cardDigits.length >= 13,
    exp:     tab !== 0 || isValidExp,
    cvc:     tab !== 0 || /^\d{3,4}$/.test(cvc),
    zip:     tab !== 0 || zip.trim().length >= 3,
  };
  const isFormValid = Object.values(validations).every(Boolean);

  // Show an error under a field when the user has touched it OR tried to submit.
  const errFor = (k) => {
    if (validations[k]) return null;
    if (!attempted && !touched[k]) return null;
    const f = copy.payments.form;
    if (k === "amount") return f.errorAmount || f.errorRequired;
    if (k === "card")   return cardDigits.length === 0 ? f.errorRequired : f.errorCard;
    if (k === "exp")    return expDigits.length === 0 ? f.errorRequired : f.errorExp;
    if (k === "cvc")    return cvc.length === 0 ? f.errorRequired : f.errorCvc;
    return f.errorRequired;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    if (!isFormValid) return;
    if (submitting || done) return; // prevent double-submit
    setSubmitting(true);
    // This is where the Stripe call would fire. The amount sent must be the
    // exact same `amountValue` rendered in the button — guaranteed by single
    // state binding.
    //   stripe.confirmCardPayment(secret, { payment_method: { card, ... } })
    //     with amount = Math.round(amountValue * 100)  // cents
    // On success: reset state. On failure: keep customer data and show error.
    setTimeout(() => {
      try {
        /* Simulated success — replace with real Stripe response handling. */
        setSubmitting(false);
        setDone(true);
        // Reset every field so the form is ready for a new payment.
        setAmount("");
        setPolicy("");
        setName("");
        setCard("");
        setExp("");
        setCvc("");
        setZip("");
        setAttempted(false);
        setTouched({});
        setTab(0);
        // Auto-clear the success banner after a moment so the form
        // returns to its idle state.
        setTimeout(() => setDone(false), 5000);
      } catch (err) {
        setSubmitting(false);
        setDone(false);
        // Real implementation: surface a payment error banner here.
      }
    }, 1500);
  };

  return (
    <section className="payments-checkout" id="checkout">
      <div className="container">
        <div className="checkout-grid">

          {/* LEFT: invoice summary + glass card preview */}
          <aside className="checkout-summary fade-up in">
            <div className="summary-card">
              <span className="eyebrow">{copy.paymentsPage.summaryEyebrow}</span>
              <div className="summary-total">
                <div className="t-lbl">{copy.paymentsPage.summaryTotalLbl}</div>
                <div className="t-val">{amountDisplay}</div>
                <div className="t-sub">USD</div>
              </div>
              <ul className="summary-rows">
                {copy.paymentsPage.summaryRows.map((r) => (
                  <li key={r.lbl}>
                    <span className="rl">{r.lbl}</span>
                    <span className="rv">{r.val}</span>
                  </li>
                ))}
                {/* Dynamic payment reference — populated from the form's
                    "Payment Reference" field. Falls back to "—" so the
                    summary never looks broken when the customer hasn't
                    typed anything yet. */}
                <li>
                  <span className="rl">{copy.paymentsPage.summaryInvoiceLabel}</span>
                  <span className="rv">{policy.trim() || "—"}</span>
                </li>
              </ul>
            </div>
          </aside>

          {/* RIGHT: payment form */}
          <div className="checkout-form fade-up in">
            <span className="eyebrow">{copy.paymentsPage.checkoutEyebrow}</span>
            <h2>{copy.paymentsPage.checkoutTitle}</h2>
            <p className="checkout-sub">{copy.paymentsPage.checkoutSub}</p>

            {/* Method tabs */}
            <div className="method-tabs" role="tablist">
              {copy.payments.tabs.map((t, i) => (
                <button
                  type="button" key={t}
                  role="tab"
                  aria-selected={tab === i}
                  className={tab === i ? "active" : ""}
                  onClick={() => setTab(i)}
                >
                  {i === 0 ? <Icon.Coins width="14" height="14" /> : <Icon.Building width="14" height="14" />}
                  {t}
                </button>
              ))}
            </div>

            <form className="fpay-form" onSubmit={onSubmit} noValidate aria-busy={submitting}>
              {done && (
                <div className="quote-banner is-success" role="status" aria-live="polite">
                  <span className="qb-ic"><Icon.Check width="14" height="14" /></span>
                  <span>{copy.payments.form.success}</span>
                </div>
              )}
              {/* Row 1 — Amount due + Payment Reference */}
              <div className="form-row-2">
                <div className="fld">
                  <label htmlFor="amount-input">{copy.payments.form.amount}</label>
                  <div className="amount-input">
                    <span className="ai-prefix" aria-hidden="true">$</span>
                    <input
                      id="amount-input"
                      type="text"
                      inputMode="decimal"
                      value={amount}
                      onChange={(e) => setAmount(sanitizeAmount(e.target.value))}
                      onBlur={(e) => {
                        markTouched("amount")();
                        const n = Number(e.target.value);
                        if (isFinite(n) && n > 0) setAmount(n.toFixed(2));
                      }}
                      placeholder="0.00"
                      aria-invalid={!!errFor("amount")}
                    />
                  </div>
                  {errFor("amount") && <p className="fld-error">{errFor("amount")}</p>}
                </div>
                <div className="fld">
                  <label>{copy.payments.form.policy}</label>
                  <input
                    value={policy}
                    onChange={(e) => setPolicy(e.target.value)}
                    onBlur={markTouched("policy")}
                    placeholder="e.g. INV-2026-00481"
                    aria-invalid={!!errFor("policy")}
                  />
                  {errFor("policy") && <p className="fld-error">{errFor("policy")}</p>}
                </div>
              </div>

              {tab === 0 ? (
                <>
                  {/* Row 2 — Cardholder name */}
                  <div className="fld">
                    <label>{copy.payments.form.name}</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={markTouched("name")}
                      placeholder="Miguel Ramírez"
                      autoComplete="cc-name"
                      aria-invalid={!!errFor("name")}
                    />
                    {errFor("name") && <p className="fld-error">{errFor("name")}</p>}
                  </div>

                  {/* Row 3 — Card number */}
                  <div className="fld">
                    <label>{copy.payments.form.card}</label>
                    <input
                      value={card}
                      onChange={(e) => setCard(formatCard(e.target.value))}
                      onBlur={markTouched("card")}
                      placeholder="1234 1234 1234 1234"
                      autoComplete="cc-number"
                      inputMode="numeric"
                      aria-invalid={!!errFor("card")}
                    />
                    {errFor("card") && <p className="fld-error">{errFor("card")}</p>}
                  </div>

                  {/* Row 4 — MM/YY · CVC · Billing ZIP */}
                  <div className="form-row-3">
                    <div className="fld">
                      <label>{copy.payments.form.exp}</label>
                      <input
                        value={exp}
                        onChange={(e) => setExp(formatExp(e.target.value))}
                        onBlur={markTouched("exp")}
                        placeholder="MM / YY"
                        autoComplete="cc-exp"
                        inputMode="numeric"
                        aria-invalid={!!errFor("exp")}
                      />
                      {errFor("exp") && <p className="fld-error">{errFor("exp")}</p>}
                    </div>
                    <div className="fld">
                      <label>{copy.payments.form.cvc}</label>
                      <input
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        onBlur={markTouched("cvc")}
                        placeholder="CVC"
                        autoComplete="cc-csc"
                        inputMode="numeric"
                        aria-invalid={!!errFor("cvc")}
                      />
                      {errFor("cvc") && <p className="fld-error">{errFor("cvc")}</p>}
                    </div>
                    <div className="fld">
                      <label>{copy.payments.form.zip}</label>
                      <input
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        onBlur={markTouched("zip")}
                        placeholder="33101"
                        autoComplete="postal-code"
                        aria-invalid={!!errFor("zip")}
                      />
                      {errFor("zip") && <p className="fld-error">{errFor("zip")}</p>}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="fld">
                    <label>Account holder</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Miguel Ramírez" />
                  </div>
                  <div className="form-row-2">
                    <div className="fld">
                      <label>Routing number</label>
                      <input placeholder="123456789" inputMode="numeric" />
                    </div>
                    <div className="fld">
                      <label>Account number</label>
                      <input placeholder="••••••3201" inputMode="numeric" />
                    </div>
                  </div>
                </>
              )}

              {/* Row 5 — Submit */}
              <button
                type="submit"
                className={"checkout-pay " + (submitting ? "loading " : "") + (done ? "done" : "")}
                disabled={submitting || done || !isFormValid}
              >
                {done ? (
                  <><Icon.Check width="16" height="16" /> {copy.payments.form.success}</>
                ) : submitting ? (
                  <><span className="spinner" aria-hidden="true" /> {copy.payments.form.processing}</>
                ) : (
                  <>
                    {isValidAmount && <Icon.Shield width="16" height="16" />}
                    {submitLabel}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
