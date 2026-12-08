import type { Metadata } from "next";
import { MessagesTable } from "@/components/admin/messages-table";

export const metadata: Metadata = { title: "Messages" };

/** Messages received from the contact page. */
export default function MessagesPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Messages</h1>
      <MessagesTable />
    </>
  );
}
