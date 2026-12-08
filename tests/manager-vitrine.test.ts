import { expect, test } from "bun:test";
import { enviarContato, solicitarConvite, consultarConvite, MANAGER_CONTACT_PANEL, MANAGER_INVITE_PANEL } from "../src/lib/manager-vitrine";

const contact = { nome: "Teste integração", email: "migration@example.invalid", telefone: null, clinica: "Clínica teste", especialidade: "Integrativa", volume_protocolos: null, necessidade: "Solicitação de integração" };
const invite = { nome: "Teste integração", email: "MIGRATION@example.invalid", crm: "12345", uf: "sp", especialidade: "Integrativa", cidade: "São Paulo" };
function transport(body: unknown, status = 200) {
  const calls: { url: string; data: Record<string, unknown> }[] = [];
  const send: typeof fetch = Object.assign(async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), data: JSON.parse(String(init?.body)) as Record<string, unknown> });
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  }, { preconnect: () => {} });
  return { calls, send };
}

test("contatos chegam exclusivamente ao Manager com consentimento", async () => {
  const { calls, send } = transport({ ok: true });
  await enviarContato(contact, true, send);
  expect(calls).toEqual([{ url: "https://paxmed.com.br/api/vitrine-contatos", data: { ...contact, consentimento: true, source: "paxmed-homepage" } }]);
});
test("não envia contato sem consentimento", async () => {
  const { calls, send } = transport({ ok: true });
  await expect(enviarContato(contact, false, send)).rejects.toThrow();
  expect(calls).toHaveLength(0);
});
for (const [name, body, status] of [["falha HTTP", { ok: true }, 503], ["recusa", { ok: false }, 200], ["resposta sem confirmação", {}, 200]] as const) {
  test(`contato não confirma ${name}`, async () => {
    await expect(enviarContato(contact, true, transport(body, status).send)).rejects.toThrow();
  });
}
test("convite usa protocolo emitido exclusivamente pelo Manager", async () => {
  const { calls, send } = transport({ ok: true, protocolo: "PXM-ABCD-2345" }, 201);
  const result = await solicitarConvite(invite, true, send);
  expect(result.protocolo).toBe("PXM-ABCD-2345");
  expect(calls[0]?.url).toBe("https://paxmed.com.br/api/vitrine-convites");
  expect(calls[0]?.data['email']).toBe("migration@example.invalid");
  expect(calls[0]?.data['uf']).toBe("SP");
  expect(calls[0]?.data['consentimento']).toBe(true);
});
test("convite sem consentimento não sai da tela", async () => {
  const { calls, send } = transport({ ok: true });
  await expect(solicitarConvite(invite, false, send)).rejects.toThrow();
  expect(calls).toHaveLength(0);
});
test("convite não inventa protocolo quando o Manager falha", async () => {
  await expect(solicitarConvite(invite, true, transport({ ok: true }).send)).rejects.toThrow();
});
test("consulta exige protocolo e email juntos no Manager", async () => {
  const { calls, send } = transport({ found: true, status: "recebida", criadoEm: "2026-12-08T00:00:00Z", atualizadoEm: "2026-12-08T00:00:00Z" });
  const result = await consultarConvite({ protocolo: "pxm-abcd-2345", email: "MIGRATION@example.invalid" }, send);
  expect(result.found).toBe(true);
  expect(calls).toEqual([{ url: "https://paxmed.com.br/api/vitrine-convites/status", data: { protocolo: "PXM-ABCD-2345", email: "migration@example.invalid" } }]);
});
test("falha de consulta não é confundida com protocolo inexistente", async () => {
  await expect(consultarConvite({ protocolo: "PXM-ABCD-2345", email: "migration@example.invalid" }, transport({}, 503).send)).rejects.toThrow();
});
test("painéis são externos e não concedem acesso administrativo", () => {
  expect(MANAGER_CONTACT_PANEL).toBe("https://paxmed.com.br/vitrine-contatos");
  expect(MANAGER_INVITE_PANEL).toBe("https://paxmed.com.br/convites-paxmed");
});
