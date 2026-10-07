import type { Client } from "@/types/auth";
import { db, newId } from "../store";

export function findOrCreateClient(organization: string, contactName: string, email: string, phone: string): Client {
  const existing = db.clients.find((c) => c.email.toLowerCase() === email.toLowerCase());
  if (existing) return existing;

  const client: Client = {
    id: newId("client"),
    organization,
    contactName,
    email,
    phone,
    createdAt: new Date().toISOString(),
  };
  db.clients.push(client);
  return client;
}
