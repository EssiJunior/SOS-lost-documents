import type { ContactMessage } from "@/types/contact";

export async function createContactMessage(input: Pick<ContactMessage, "fullName" | "email" | "subject" | "message">): Promise<ContactMessage> {
  void input;
  throw new Error("Not implemented");
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  throw new Error("Not implemented");
}
