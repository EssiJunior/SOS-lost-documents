"use client";

import { useNotifications } from "./NotificationProvider";
import type { NotificationOptions } from "./types";

const SAMPLES: NotificationOptions[] = [
  { variant: "success", from: "SOS-Pièces", role: "Déclaration", body: "Votre déclaration est enregistrée.\nRéférence : SOS-PERTE-20261209-K7Q2M" },
  { variant: "info", from: "Agent Mballa", role: "Rapprochement", body: "Une pièce retrouvée correspond à votre déclaration. Nous vérifions.", href: "/services?tab=track" },
  { variant: "warning", from: "SOS-Pièces", role: "Écart à vérifier", body: "Le lieu de naissance diffère entre les deux déclarations." },
  { variant: "error", from: "SOS-Pièces", body: "Envoi impossible. Vérifiez votre connexion puis réessayez." },
];

/** TEMPORARY: buttons to preview the notification centre. Remove once real features use notify(). */
export function NotificationDemo() {
  const { notify } = useNotifications();

  // Same rhythm as the reference site: notifications arrive one after another.
  const playSequence = () => {
    let delay = 0;
    SAMPLES.slice(0, 3).forEach((s, i) => {
      delay += [300, 2000, 4000][i];
      setTimeout(() => notify(s), delay);
    });
  };

  const btn =
    "rounded-full border border-neutral-300 px-4 py-2 text-sm font-bold hover:border-primary hover:text-secondary dark:border-neutral-700 dark:hover:text-primary";

  return (
    <div className="flex flex-wrap gap-2">
      {SAMPLES.map((s) => (
        <button key={s.variant} type="button" onClick={() => notify(s)} className={btn}>
          {s.variant}
        </button>
      ))}
      <button type="button" onClick={playSequence} className={btn}>
        séquence
      </button>
    </div>
  );
}
