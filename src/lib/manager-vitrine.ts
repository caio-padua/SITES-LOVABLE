import { z } from "zod";

// Public Manager endpoints only; no local persistence, sessions or credentials.
export const MANAGER_ORIGIN = "https://paxmed.com.br";
export const MANAGER_CONTACT_PANEL = `${MANAGER_ORIGIN}/vitrine-contatos`;
export const MANAGER_INVITE_PANEL = `${MANAGER_ORIGIN}/convites-paxmed`;

export const conviteSchema = z.object({
  nome: z.string().trim().min(3).max(120),
  email: z.string().trim().email().max(255),
  crm: z.string().trim().regex(/^\d{3,8}$/),
  uf: z.string().trim().regex(/^[A-Za-z]{2}$/),
  especialidade: z.string().trim().min(2).max(120),
  clinica: z.string().trim().max(160).optional().default(""),
  cidade: z.string().trim().min(2).max(120),
  mensagem: z.string().trim().max(1000).optional().default(""),
});

const protocoloSchema = z.string().regex(/^PXM-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
const statusSchema = z.object({
  found: z.literal(true),
  status: z.enum(["recebida", "em_analise", "aprovada", "lista_espera", "recusada"]),
  criadoEm: z.string(),
  atualizadoEm: z.string(),
});

async function postManager(path: string, data: unknown, send: typeof fetch): Promise<unknown> {
  const response = await send(`${MANAGER_ORIGIN}/api/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "omit",
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error("Manager indisponível");
  return response.json();
}

export type ContactPayload = {
  nome: string; email: string; telefone: string | null; clinica: string;
  especialidade: string; volume_protocolos: string | null; necessidade: string;
};

export async function enviarContato(data: ContactPayload, consentimento: boolean, send: typeof fetch = fetch) {
  if (consentimento !== true) throw new Error("Consentimento necessário");
  const result = await postManager("vitrine-contatos", {
    ...data, consentimento: true, source: "paxmed-homepage",
  }, send);
  z.object({ ok: z.literal(true) }).parse(result);
}

export async function solicitarConvite(data: z.input<typeof conviteSchema>, consentimento: boolean, send: typeof fetch = fetch) {
  if (consentimento !== true) throw new Error("Consentimento necessário");
  const parsed = conviteSchema.parse(data);
  const result = await postManager("vitrine-convites", {
    ...parsed, email: parsed.email.toLowerCase(), uf: parsed.uf.toUpperCase(), consentimento: true,
  }, send);
  return z.object({ ok: z.literal(true), protocolo: protocoloSchema }).parse(result);
}

export async function consultarConvite(data: { protocolo: string; email: string }, send: typeof fetch = fetch) {
  const query = z.object({
    protocolo: protocoloSchema,
    email: z.string().email().max(255),
  }).parse({ protocolo: data.protocolo.trim().toUpperCase(), email: data.email.trim().toLowerCase() });
  const result = await postManager("vitrine-convites/status", query, send);
  return z.union([z.object({ found: z.literal(false) }), statusSchema]).parse(result);
}