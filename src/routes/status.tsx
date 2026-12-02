import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { TechnicalShell, TechnicalRow, technicalExplanation } from "@/components/TechnicalShell";
import { summarizeHealth } from "@/lib/service-health";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Status — PAXMED" },
      { name: "description", content: "Página de status do site de vendas PAXMED." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Status — PAXMED" },
      { property: "og:description", content: "Verificação de disponibilidade do site PAXMED." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StatusPage,
});

function StatusPage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [timestamp, setTimestamp] = useState<string | null>(null);
  useEffect(() => {
    setTimestamp(new Date().toLocaleString("pt-BR"));
  }, []);

  type CheckResult = {
    name: string;
    ok: boolean;
    detail: string;
    ms?: number;
  };
  const [checks, setChecks] = useState<CheckResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [intervalSec, setIntervalSec] = useState(30);
  const [, setTick] = useState(0);
  const runningRef = useRef(false);
  const health = summarizeHealth(checks, running);
  const healthCopy = {
    unchecked: { title: "Status dos serviços", detail: "Execute a verificação para verificar os serviços deste dispositivo.", label: "Não verificado" },
    checking: { title: "Verificando serviços", detail: "As verificações estão em andamento.", label: "Verificando" },
    healthy: { title: "Verificações concluídas", detail: "As verificações executadas tiveram sucesso; isso não valida login nem envio de formulários.", label: "Verificado" },
    degraded: { title: "Verificações com falhas", detail: "Uma ou mais verificações falharam. Consulte os resultados abaixo.", label: "Falhas detectadas" },
  }[health];

  async function runSelfTest() {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);
    setChecks(null);
    const results: CheckResult[] = [];

    const targets: { name: string; url: string }[] = [
      { name: "Home /", url: "/" },
      { name: "Login /login", url: "/login" },
      { name: "Favicon", url: "/favicon.ico" },
    ];

    for (const t of targets) {
      const start = performance.now();
      try {
        const res = await fetch(t.url, { cache: "no-store" });
        const ms = Math.round(performance.now() - start);
        results.push({
          name: t.name,
          ok: res.ok,
          detail: `HTTP ${res.status}`,
          ms,
        });
      } catch (err) {
        results.push({
          name: t.name,
          ok: false,
          detail: `Falha de rede: ${(err as Error).message}`,
        });
      }
    }

    // Server-side health check (API + DB + assets)
    const hStart = performance.now();
    try {
      const res = await fetch("/api/public/health", { cache: "no-store" });
      const totalMs = Math.round(performance.now() - hStart);
      const body = (await res.json()) as {
        ok: boolean;
        checks: { name: string; ok: boolean; ms: number; detail: string }[];
      };
      results.push({
        name: "Health API",
        ok: res.ok,
        detail: `HTTP ${res.status}`,
        ms: totalMs,
      });
      for (const c of body.checks ?? []) {
        results.push({ name: `↳ ${c.name}`, ok: c.ok, detail: c.detail, ms: c.ms });
      }
    } catch (err) {
      results.push({
        name: "Health API",
        ok: false,
        detail: `Falha: ${(err as Error).message}`,
      });
    }

    // api-server PAXMED — endpoint público /api/brt (heartbeat do backend).
    const apiBase =
      (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, "") ||
      (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
      "";
    if (apiBase) {
      const bStart = performance.now();
      try {
        const res = await fetch(`${apiBase}/api/brt`, { cache: "no-store" });
        results.push({
          name: "api-server /api/brt",
          ok: res.ok,
          detail: `HTTP ${res.status}`,
          ms: Math.round(performance.now() - bStart),
        });
      } catch (err) {
        results.push({
          name: "api-server /api/brt",
          ok: false,
          detail: `Falha: ${(err as Error).message}`,
        });
      }
    } else {
      results.push({
        name: "api-server /api/brt",
        ok: false,
        detail: "VITE_API_BASE_URL não configurada",
      });
    }

    // Check that CSS actually applied (Tailwind loaded)
    try {
      const probe = document.createElement("div");
      probe.className = "hidden";
      document.body.appendChild(probe);
      const display = getComputedStyle(probe).display;
      document.body.removeChild(probe);
      results.push({
        name: "CSS / Tailwind",
        ok: display === "none",
        detail: display === "none" ? "estilos aplicados" : `display=${display}`,
      });
    } catch (err) {
      results.push({ name: "CSS / Tailwind", ok: false, detail: (err as Error).message });
    }

    // JS runtime + navigator info
    results.push({
      name: "JavaScript",
      ok: true,
      detail: `${navigator.onLine ? "online" : "OFFLINE"} • ${navigator.userAgent.split(") ")[0].slice(0, 60)}...`,
    });

    setChecks(results);
    setRunning(false);
    runningRef.current = false;
    setLastRefresh(new Date());
  }

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => {
      if (!runningRef.current) runSelfTest();
    }, intervalSec * 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRefresh, intervalSec]);

  useEffect(() => {
    if (!lastRefresh) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [lastRefresh]);

  const secondsAgo = lastRefresh
    ? Math.max(0, Math.floor((Date.now() - lastRefresh.getTime()) / 1000))
    : null;

  return (
    <TechnicalShell section="status" title="Saúde dos serviços" description="Uma leitura objetiva do que responde neste dispositivo. Consulte cada resultado antes de concluir que o sistema está disponível por completo.">
      <div className="technical-toolbar flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} className="accent-primary h-4 w-4" /> Atualização automática</label>
          <select aria-label="Intervalo de atualização" value={intervalSec} onChange={(e) => setIntervalSec(Number(e.target.value))} className="rounded border border-input bg-background px-3 py-2 text-sm">
            <option value={10}>A cada 10 segundos</option><option value={30}>A cada 30 segundos</option><option value={60}>A cada minuto</option><option value={300}>A cada 5 minutos</option>
          </select>
        </div>
        <Button onClick={runSelfTest} disabled={running}><RefreshCw className={running ? "animate-spin" : ""} />{running ? "Verificando…" : "Verificar serviços"}</Button>
      </div>
      <p className="text-sm text-muted-foreground mt-3">A atualização automática repete as mesmas consultas no intervalo escolhido.</p>
      <section className="technical-summary mt-8 border-l-2 border-primary pl-5 py-2" aria-live="polite">
        <span className="technical-status font-mono text-xs" data-health={health}>{healthCopy.label}</span>
        <h2 className="mt-2 font-serif text-2xl">{healthCopy.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{healthCopy.detail}</p>
        {lastRefresh && <p className="mt-3 font-mono text-xs text-muted-foreground">Atualizado às {lastRefresh.toLocaleTimeString("pt-BR")} · há {secondsAgo}s</p>}
      </section>
      <section className="technical-panel mt-8" aria-label="Contexto da verificação">
        <h2 className="technical-panel-title">Contexto da verificação</h2>
        <TechnicalRow name="Rota carregada" detail={pathname} explanation="É o endereço desta tela dentro do site." />
        <TechnicalRow name="Ambiente" detail={import.meta.env.MODE} explanation="Indica a configuração em execução; development identifica a prévia de desenvolvimento." />
        <TechnicalRow name="Página aberta em" detail={timestamp ?? "—"} explanation="Horário local em que esta página foi aberta, não o horário da última consulta." />
      </section>
      {checks && <section className="technical-panel mt-8" aria-label="Resultados das verificações"><h2 className="technical-panel-title">Leitura por serviço</h2><p className="text-sm text-muted-foreground mb-2">HTTP é o código de resposta; ms é o tempo em milissegundos. Um código 200 indica resposta bem-sucedida à consulta específica.</p>{checks.map(c => <TechnicalRow key={c.name} name={c.name} detail={`${c.detail}${typeof c.ms === "number" ? ` · ${c.ms}ms` : ""}`} explanation={technicalExplanation(c.name)} ok={c.ok} />)}</section>}
    </TechnicalShell>
  );
}
