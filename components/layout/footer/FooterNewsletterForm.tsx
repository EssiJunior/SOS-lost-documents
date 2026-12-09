"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RetroButton } from "@/components/ui/RetroButton";
import { subscribeNewsletter } from "@/lib/actions/newsletter";

type FieldKey = "name" | "email";
type FieldState = "idle" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS: {
  key: FieldKey;
  name: string;
  label: string;
  placeholder: string;
  type: string;
  autoComplete: string;
  valid: (v: string) => boolean;
}[] = [
  { key: "name", name: "full_name", label: "Nom complet", placeholder: "Nom complet", type: "text", autoComplete: "name", valid: (v) => { const t = v.trim(); return t.length > 0 && t.length <= 200; } },
  { key: "email", name: "email", label: "Email", placeholder: "Email", type: "email", autoComplete: "email", valid: (v) => { const t = v.trim(); return t.length <= 254 && EMAIL.test(t); } },
];

const MESSAGES = {
  "invalid-name": "Indiquez votre nom complet.",
  "invalid-email": "Indiquez une adresse email valide.",
  consent: "Cochez la case pour vous inscrire.",
  early: "Formulaire envoyé trop vite. Veuillez réessayer.",
  failed: "Une erreur est survenue. Veuillez réessayer.",
} as const;

/** Anti-bot: humans take longer than this to fill the form. */
const MIN_FILL_MS = 5000;
const THANKS = ["Merci", "!"];

function SuccessIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M8.75 12.25l2.25 2.25 4.25-4.5" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9.25" fill="currentColor" fillOpacity={0.1} />
      <path d="M12 7.5v5" />
      <circle cx="12" cy="16" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Footer sign-up form ("Restez informé"), with the reference's validation states and thank-you animation. */
export function FooterNewsletterForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const inputs = useRef<Partial<Record<FieldKey, HTMLInputElement | null>>>({});
  const touched = useRef<Record<FieldKey, boolean>>({ name: false, email: false });
  const mountedAt = useRef(0);
  const [states, setStates] = useState<Record<FieldKey, FieldState>>({ name: "idle", email: "idle" });
  const [consentInvalid, setConsentInvalid] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState<string | null>(null);

  // Time origin shared with event.timeStamp (performance.now()).
  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  const check = (field: (typeof FIELDS)[number]) => {
    const ok = field.valid(inputs.current[field.key]?.value ?? "");
    setStates((s) => ({ ...s, [field.key]: ok ? "success" : touched.current[field.key] ? "error" : "idle" }));
    return ok;
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    setMessage(null);

    let firstInvalid: (typeof FIELDS)[number] | undefined;
    for (const field of FIELDS) {
      touched.current[field.key] = true;
      if (!check(field)) firstInvalid ??= field;
    }
    if (firstInvalid) return inputs.current[firstInvalid.key]?.focus();
    if (!consentRef.current?.checked) {
      setConsentInvalid(true);
      setMessage(MESSAGES.consent);
      return consentRef.current?.focus();
    }
    if (e.timeStamp - mountedAt.current < MIN_FILL_MS) return setMessage(MESSAGES.early);

    setStatus("sending");
    let result: Awaited<ReturnType<typeof subscribeNewsletter>>;
    try {
      result = await subscribeNewsletter(new FormData(formRef.current!));
    } catch {
      result = { ok: false, error: "failed" };
    }
    if (result.ok) {
      setStatus("sent");
      setTimeout(() => noteRef.current?.focus({ preventScroll: true }), 1200);
      return;
    }
    setStatus("idle");
    setMessage(MESSAGES[result.error]);
    if (result.error === "invalid-name" || result.error === "invalid-email") {
      const key: FieldKey = result.error === "invalid-name" ? "name" : "email";
      setStates((s) => ({ ...s, [key]: "error" }));
      inputs.current[key]?.focus();
    }
    if (result.error === "consent") setConsentInvalid(true);
  }

  const sending = status === "sending";

  return (
    <div className="site-footer__form" data-sent={status === "sent" ? "" : undefined}>
      <form ref={formRef} className="site-footer__fields" onSubmit={onSubmit} noValidate aria-busy={sending || undefined} inert={status === "sent"}>
        {FIELDS.map((field, i) => (
          <div key={field.key} className="site-footer__field" data-state={states[field.key]} data-anim="field" style={{ "--i": i } as React.CSSProperties}>
            <label htmlFor={`footer-${field.key}`} className="sr-only">
              {field.label}
            </label>
            <input
              ref={(el) => {
                inputs.current[field.key] = el;
              }}
              id={`footer-${field.key}`}
              name={field.name}
              type={field.type}
              required
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              aria-invalid={states[field.key] === "error" || undefined}
              className="site-footer__input"
              onBlur={() => {
                if (inputs.current[field.key]?.value) touched.current[field.key] = true;
                check(field);
              }}
              onInput={() => states[field.key] !== "idle" && check(field)}
            />
            <span className="site-footer__icon site-footer__icon--success">
              <SuccessIcon />
            </span>
            <span className="site-footer__icon site-footer__icon--error">
              <ErrorIcon />
            </span>
          </div>
        ))}

        <div className="site-footer__consent" data-anim="field" style={{ "--i": 2 } as React.CSSProperties}>
          <input
            ref={consentRef}
            id="footer-consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={consentInvalid || undefined}
            onChange={() => setConsentInvalid(false)}
            className="site-footer__checkbox"
          />
          <label htmlFor="footer-consent" className="site-footer__consent-label">
            J&apos;accepte de recevoir des emails de SOS-Pièces et la{" "}
            <Link href="/legal/privacy" className="site-footer__consent-link">
              Politique de confidentialité
            </Link>
            .
          </label>
        </div>

        {message && (
          <p className="site-footer__message" role="alert">
            {message}
          </p>
        )}

        <RetroButton type="submit" disabled={sending} className="site-footer__submit" data-anim="field" style={{ "--i": 3 } as React.CSSProperties}>
          {sending ? "Envoi…" : "S'inscrire"}
        </RetroButton>
      </form>

      <div ref={noteRef} className="site-footer__note" tabIndex={-1} aria-live="polite">
        {status === "sent" && <span className="sr-only">Inscription confirmée. Merci !</span>}
        <p className="site-footer__thanks" aria-hidden>
          {THANKS.map((word, i) => (
            <span key={word} className="site-footer__word-mask">
              <span className="site-footer__word" style={{ "--i": i } as React.CSSProperties}>
                {word}
              </span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
