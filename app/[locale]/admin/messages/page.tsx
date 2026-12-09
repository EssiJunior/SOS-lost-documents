import type { Metadata } from "next";
import { MessagesTable } from "@/components/admin/MessagesTable";

export const metadata: Metadata = { title: "Messages" };

/** Messages received from the contact page. */
export default function MessagesPage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Messages</h1>
      <MessagesTable />
    </>
  );
}
