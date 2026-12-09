"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CloseIcon, NotificationIcon } from "./NotificationIcons";
import type { NotificationItem, NotificationVariant } from "./types";

// Theme tokens: -light backgrounds with -black icons stay ≥ 7:1 in both themes.
const BADGE: Record<NotificationVariant, string> = {
  success: "bg-mint-light text-mint-black",
  error: "bg-coral-light text-coral-black",
  warning: "bg-amber-light text-amber-black",
  info: "bg-signal-light text-signal-black",
};

/**
 * One glass card. Fades in from the right when mounted; the dismiss button
 * appears on the top-left corner on hover / keyboard focus.
 */
export function NotificationCard({ item, onDismiss }: { item: NotificationItem; onDismiss: () => void }) {
  const t = useTranslations("notifications");
  const { from, role, body, avatar, variant = "info", href } = item;

  const inner = (
    <>
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatars may be any external URL
        <img src={avatar} alt="" width={36} height={36} className="size-9 shrink-0 rounded-lg object-cover" />
      ) : (
        <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${BADGE[variant]}`}>
          <NotificationIcon variant={variant} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="flex items-baseline gap-1 pr-8 text-[15px] font-bold leading-[18px]">
          <span className="shrink-0 whitespace-nowrap">{from}</span>
          {role && <span className="min-w-0 truncate text-signal-dark">{role}</span>}
        </p>
        <p className="text-[15px] leading-[20px] whitespace-pre-line">{body}</p>
      </div>
      <span className="absolute right-2 top-3 text-[11px] leading-[14px]">{t("now")}</span>
    </>
  );

  const contentClass =
    "flex items-start gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

  return (
    <li className="notification-glass group relative z-[1] min-h-[71px] rounded-2xl py-3 pr-2 pl-3 animate-notification-in motion-reduce:animate-none">
      {href ? (
        <Link href={href} className={contentClass}>
          {inner}
        </Link>
      ) : (
        <div className={contentClass}>{inner}</div>
      )}
      <button
        type="button"
        onClick={onDismiss}
        aria-label={t("dismiss", { from })}
        className="absolute -left-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border border-grey-3 bg-paper text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <CloseIcon className="size-2.5" />
      </button>
    </li>
  );
}
