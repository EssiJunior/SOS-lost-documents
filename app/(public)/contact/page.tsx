import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Contact</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <ContactForm />
        <ContactInfo />
      </div>
    </>
  );
}
