"use server";

/** Admin-only actions. Each one must call verifySession() first. */

export async function runMatching() {
  throw new Error("Not implemented");
}

export async function reviewMatchAction(formData: FormData) {
  void formData;
  throw new Error("Not implemented");
}

export async function updateDeclarationStatusAction(formData: FormData) {
  void formData;
  throw new Error("Not implemented");
}
