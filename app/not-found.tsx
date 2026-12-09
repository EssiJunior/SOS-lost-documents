import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1>Page introuvable</h1>
      <Link href="/" className="text-secondary underline dark:text-primary">Retour à l&apos;accueil</Link>
    </main>
  );
}
