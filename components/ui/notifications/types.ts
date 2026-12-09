export type NotificationVariant = "success" | "error" | "warning" | "info";

export interface NotificationOptions {
  /** Sender line, in bold (e.g. "SOS-Pièces", "Agent Mballa"). */
  from: string;
  /** Accent text after the sender, truncated if too long (e.g. "Rapprochement"). */
  role?: string;
  /** Message. Line breaks (\n) are kept. */
  body: string;
  /** Avatar image URL (36×36). Without one, a variant icon is shown. */
  avatar?: string;
  /** Picks the fallback icon and its colour. Default "info". */
  variant?: NotificationVariant;
  /** Makes the whole card a link. */
  href?: string;
}

export interface NotificationItem extends NotificationOptions {
  key: number;
}

export interface NotificationsApi {
  /** Add a notification to the centre; returns its key. */
  notify: (options: NotificationOptions) => number;
  dismiss: (key: number) => void;
  /** Fade the whole centre out, then empty it. */
  clearAll: () => void;
}
