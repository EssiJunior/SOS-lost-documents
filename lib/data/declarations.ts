import type { Declaration, DeclarationInput, DeclarationKind, DeclarationStatus } from "@/types/declaration";

export interface DeclarationFilters {
  kind?: DeclarationKind;
  status?: DeclarationStatus;
  documentType?: string;
  city?: string;
  query?: string; // reference or holder name
}

export async function createDeclaration(input: DeclarationInput): Promise<Declaration> {
  void input;
  throw new Error("Not implemented");
}

export async function getDeclarationByReference(reference: string): Promise<Declaration | null> {
  void reference;
  throw new Error("Not implemented");
}

export async function listDeclarations(filters?: DeclarationFilters): Promise<Declaration[]> {
  void filters;
  throw new Error("Not implemented");
}

export async function updateDeclarationStatus(id: string, status: DeclarationStatus): Promise<void> {
  void id;
  void status;
  throw new Error("Not implemented");
}
