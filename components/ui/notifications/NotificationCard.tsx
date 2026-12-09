"use client";

import { Link } from "@/i18n/navigation";
import { CloseIcon, NotificationIcon } from "./NotificationIcons";
import type { NotificationItem, NotificationVariant } from "./types";

const BADGE: Record<NotificationVariant, string> = {
  success: "bg-success text-white",
  error: "bg-red-600 text-white",
  warning: "bg-amber-500 text-white",
  info: "bg-secondary text-white",
};

/**
 * One glass card. Fades in from the right when mounted; the dismiss button
 * appears on the top-left corner on hover / keyboard focus.
 */
export function NotificationCard({ item, onDismiss }: { item: NotificationItem; onDismiss: () => void }) {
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
          {role && <span className="min-w-0 truncate text-secondary dark:text-[#9cc7ec]">{role}</span>}
        </p>
        <p className="text-[15px] leading-[20px] whitespace-pre-line">{body}</p>
      </div>
      <span className="absolute right-2 top-3 text-[11px] leading-[14px]">maintenant</span>
    </>
  );

  const contentClass =
    "flex items-start gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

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
        aria-label={`Fermer : ${from}`}
        className="absolute -left-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border border-[#dadada] bg-white text-black opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none dark:border-white/20 dark:bg-neutral-800 dark:text-white"
      >
        <CloseIcon className="size-2.5" />
      </button>
    </li>
  );
}
