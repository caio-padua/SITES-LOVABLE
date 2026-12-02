// ------------------------------------------------------------------
// /login/diag — triagem rápida para incidentes de autenticação.
// Não exige credenciais. Executa uma bateria mínima:
//   • VITE_API_BASE_URL configurada
//   • GET /api/health do api-server
//   • Presença de token / expiração local
//   • Estado do lockout local para um username
//   • Flags ativas
// Uso: cole o link para o suporte quando o CEO reportar falha.
// noindex — não é página pública.
// ------------------------------------------------------------------
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  getStoredToken,
  isTokenExpired,
  newRequestId,
  REQUEST_ID_HEADER,
} from "@/lib/auth-session";
import { checkLockout } from "@/lib/login-lockout";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { TechnicalShell, TechnicalRow, technicalExplanation } from "@/components/TechnicalShell";
import { getFlags } from "@/lib/feature-flags";

export const Route = createFileRoute("/login_/diag")({
  head: () => ({
    meta: [
      { title: "Diagnóstico de Login — PAXMED" },
      { name: "description", content: "Diagnóstico interno de autenticação PAXMED." },
      { property: "og:title", content: "Diagnóstico de Login — PAXMED" },
      { property: "og:description", content: "Diagnóstico interno de autenticação PAXMED." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: LoginDiagPage,
});

type Row = { name: string; ok: boolean; detail: string };

function LoginDiagPage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [running, setRunning] = useState(false);
  const [username, setUsername] = useState("");

  async function run() {
    setRunning(true);
    const out: Row[] = [];
    const apiBase =
      (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, "") ||
      (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
      "";
    out.push({
      name: "VITE_API_BASE_URL",
      ok: !!apiBase,
      detail: apiBase || "não configurada",
    });

    if (apiBase) {
      const requestId = newRequestId();
      const t0 = performance.now();
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(`${apiBase}/api/health`, {
          headers: { Accept: "application/json", [REQUEST_ID_HEADER]: requestId },
          signal: controller.signal,
          cache: "no-store",
        });
        clearTimeout(timer);
        const dur = Math.round(performance.now() - t0);
        out.push({
          name: "GET /api/health",
          ok: res.ok,
          detail: `HTTP ${res.status} · ${dur}ms · req=${requestId.slice(0, 8)}`,
        });
      } catch (err) {
        const dur = Math.round(performance.now() - t0);
        out.push({
          name: "GET /api/health",
          ok: false,
          detail: `${(err as Error)?.name === "AbortError" ? "timeout" : "erro de rede"} · ${dur}ms · req=${requestId.slice(0, 8)}`,
        });
      }
    }

    const token = getStoredToken();
    out.push({
      name: "Token local",
      ok: !!token && !isTokenExpired(token),
      detail: token ? (isTokenExpired(token) ? "expirado" : "válido") : "ausente",
    });

    if (username.trim()) {
      const st = checkLockout(username);
      out.push({
        name: `Lockout (${username.trim()})`,
        ok: !st.locked,
        detail: st.locked
          ? `bloqueado · ${Math.ceil(st.remainingMs / 1000)}s restantes`
          : `livre · ${st.attemptsRemaining} tentativas`,
      });
    }

    const flags = getFlags();
    out.push({
      name: "Flags",
      ok: true,
      detail: Object.entries(flags)
        .map(([k, v]) => `${k}=${v}`)
        .join(" · "),
    });

    out.push({
      name: "User-Agent",
      ok: true,
      detail: typeof navigator !== "undefined" ? navigator.userAgent : "n/a",
    });

    setRows(out);
    setRunning(false);
  }

  useEffect(() => {
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TechnicalShell section="diagnostico" title="Diagnóstico de acesso" description="Uma visão das configurações e da sessão deste navegador para entender por que uma entrada pode falhar, sem solicitar sua senha.">
      <div className="technical-toolbar flex flex-wrap items-end gap-4 border-y border-border py-5">
        <label className="flex-1 min-w-0"><span className="block text-sm font-medium mb-2">Usuário · opcional</span><input value={username} onChange={e => setUsername(e.target.value)} placeholder="Nome usado para entrar" className="w-full rounded border border-input bg-background px-3 py-2.5 text-sm" /></label>
        <Button onClick={() => void run()} disabled={running}><RefreshCw className={running ? "animate-spin" : ""} />{running ? "Verificando…" : "Verificar acesso"}</Button>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Informar o usuário permite consultar o bloqueio temporário de tentativas neste dispositivo.</p>
      <section className="technical-panel mt-6" aria-label="Resultados do diagnóstico" aria-live="polite"><h2 className="technical-panel-title">Configuração e sessão</h2>{(rows ?? []).map(r => <TechnicalRow key={r.name} name={r.name} detail={r.detail} explanation={technicalExplanation(r.name)} ok={r.ok} />)}{rows === null && <p className="py-8 text-muted-foreground">Consultando as informações…</p>}</section>
      <p className="mt-6 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">O código req identifica uma consulta para localizar seus registros técnicos. Compartilhe somente as informações necessárias com a equipe responsável; nunca envie senha ou chave de sessão.</p>
    </TechnicalShell>
  );
}
