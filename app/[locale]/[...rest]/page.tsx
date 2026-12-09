import { notFound } from "next/navigation";

/** Catch-all: unknown paths render the localised not-found page. */
export default function CatchAll() {
  notFound();
}
