import type { NotificationVariant } from "./types";

const PATHS: Record<NotificationVariant, string> = {
  success: "M5 12.5l4.5 4.5L19 7.5",
  error: "M7 7l10 10M17 7L7 17",
  warning: "M12 7v6m0 3.5v.5",
  info: "M12 11v6m0-9.5V8",
};

export function NotificationIcon({ variant }: { variant: NotificationVariant }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-5">
      <path d={PATHS[variant]} />
    </svg>
  );
}

export function CloseIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden className={className}>
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}
