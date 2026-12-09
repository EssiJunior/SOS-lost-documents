import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Contact</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <ContactForm />
        <ContactInfo />
      </div>
    </>
  );
}
