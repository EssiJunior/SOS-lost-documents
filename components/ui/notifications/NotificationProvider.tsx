"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { NotificationCard } from "./NotificationCard";
import { CloseIcon } from "./NotificationIcons";
import type { NotificationItem, NotificationOptions, NotificationsApi } from "./types";

/** The whole centre hides itself after this long without hover or focus. */
const AUTO_HIDE_MS = 10_000;
/** Must match the centre's fade-out transition (duration-300). */
const FADE_MS = 300;

interface State {
  sent: NotificationItem[]; // everything sent this visit (the "more" tab brings these back)
  shown: NotificationItem[]; // currently in the centre, oldest first
  dismissing: boolean; // centre is fading out
}

const NotificationsContext = createContext<NotificationsApi | null>(null);

/**
 * "Notification Center" fixed at the top-right, as a stack of glass cards.
 * Mounted once in app/layout.tsx.
 */
export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("notifications");
  const [state, setState] = useState<State>({ sent: [], shown: [], dismissing: false });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const nextKey = useRef(0);
  const { sent, shown, dismissing } = state;

  const notify = useCallback((options: NotificationOptions) => {
    const item = { ...options, key: ++nextKey.current };
    setState((s) => ({ sent: [...s.sent, item], shown: [...s.shown, item], dismissing: false }));
    return item.key;
  }, []);

  const dismiss = useCallback((key: number) => {
    setState((s) => ({ ...s, shown: s.shown.filter((n) => n.key !== key) }));
  }, []);

  const clearAll = useCallback(() => setState((s) => ({ ...s, dismissing: true })), []);

  const reopen = useCallback(() => {
    setState((s) => ({ ...s, shown: s.sent.map((n) => ({ ...n, key: ++nextKey.current })) }));
  }, []);

  // Auto-hide: restarts on every change, paused while hovered or focused.
  useEffect(() => {
    if (shown.length === 0 || hovered || focused) return;
    const t = setTimeout(clearAll, AUTO_HIDE_MS);
    return () => clearTimeout(t);
  }, [shown, hovered, focused, clearAll]);

  // Empty the centre once its fade-out has finished.
  useEffect(() => {
    if (!dismissing) return;
    const t = setTimeout(() => setState((s) => ({ ...s, shown: [], dismissing: false })), FADE_MS);
    return () => clearTimeout(t);
  }, [dismissing]);

  const api = useMemo(() => ({ notify, dismiss, clearAll }), [notify, dismiss, clearAll]);

  return (
    <NotificationsContext value={api}>
      {children}
      {/* Always mounted so screen readers announce cards as they are added. */}
      <div aria-live="polite">
        {shown.length > 0 && (
          <section
            aria-label={t("title")}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
            }}
            className={`fixed isolate right-4 top-4 z-50 flex w-[382px] max-w-[calc(100vw-2rem)] flex-col gap-2 transition-[opacity,translate] duration-300 motion-reduce:transition-none ${
              dismissing ? "translate-x-6 opacity-0" : ""
            }`}
          >
            <header className="flex items-center justify-between gap-4 px-1">
              <p className="text-base font-bold leading-5 text-ink [text-shadow:0_1px_3px_var(--paper)]">{t("title")}</p>
              <button
                type="button"
                onClick={clearAll}
                aria-label={t("closeAll")}
                className="flex size-5 items-center justify-center text-ink opacity-85 hover:opacity-100 focus-visible:opacity-100"
              >
                <CloseIcon />
              </button>
            </header>

            {/* Soft coloured lights behind the stack: the glass cards blur them. */}
            <div aria-hidden className="pointer-events-none absolute inset-x-8 top-14 bottom-10 -z-10">
              <span className="notification-aurora-light -left-2 top-0 size-40 bg-(--glass-glow-1)" />
              <span className="notification-aurora-light right-0 top-1/3 size-44 bg-(--glass-glow-2) [animation-delay:-3s]" />
              <span className="notification-aurora-light bottom-0 left-1/3 size-36 bg-(--glass-glow-3) [animation-delay:-6s]" />
            </div>

            <ul className="flex flex-col gap-2">
              {shown.map((item) => (
                <NotificationCard key={item.key} item={item} onDismiss={() => dismiss(item.key)} />
              ))}
              {shown.length < sent.length && (
                <li className="relative z-0 -mt-3.5">
                  <button
                    type="button"
                    onClick={reopen}
                    aria-label={t("showAll")}
                    className="notification-glass-tab mx-auto block h-[18px] w-[calc(100%-16px)] rounded-b-2xl"
                  />
                </li>
              )}
            </ul>
          </section>
        )}
      </div>
    </NotificationsContext>
  );
}

/** `const { notify } = useNotifications(); notify({ from: "SOS-Pièces", body: "…" })` */
export function useNotifications(): NotificationsApi {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used inside <NotificationProvider>");
  return ctx;
}
