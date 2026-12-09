"use server";

/** Error codes only: the form translates them (footer.form.errors). */
export type NewsletterError = "invalid-name" | "invalid-email" | "consent" | "failed";
export type NewsletterResult = { ok: true } | { ok: false; error: NewsletterError };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Footer "Restez informé" sign-up. Validates on the server.
 * TODO(data): persist the subscriber (lib/data) and send the confirmation email.
 * Until then nothing is stored, even though the form shows its thank-you state.
 */
export async function subscribeNewsletter(formData: FormData): Promise<NewsletterResult> {
  const name = String(formData.get("full_name") ?? "").trim().replace(/\s+/g, " ");
  const email = String(formData.get("email") ?? "").trim();
  if (!name || name.length > 200) return { ok: false, error: "invalid-name" };
  if (email.length > 254 || !EMAIL.test(email)) return { ok: false, error: "invalid-email" };
  if (formData.get("consent") !== "on") return { ok: false, error: "consent" };
  return { ok: true };
}
