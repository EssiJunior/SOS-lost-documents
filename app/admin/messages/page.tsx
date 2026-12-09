import type { Metadata } from "next";
import { MessagesTable } from "@/components/admin/MessagesTable";

export const metadata: Metadata = { title: "Messages" };

/** Messages received from the contact page. */
export default function MessagesPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Messages</h1>
      <MessagesTable />
    </>
  );
}
