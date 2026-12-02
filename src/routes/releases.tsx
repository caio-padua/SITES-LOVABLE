import { createFileRoute } from "@tanstack/react-router";
import { TechnicalShell } from "@/components/TechnicalShell";
import { releases } from "@/content/releases";
import generated from "@/content/releases.generated.json";

type GeneratedFile = { status: string; path: string };
type GeneratedRelease = {
  commit: string;
  date: string;
  title: string;
  messages: string[];
  files: GeneratedFile[];
};

const generatedReleases = (generated as { releases: GeneratedRelease[] }).releases.filter(
  (r) => !/^(changes|update|wip)\.?$/i.test(r.title.trim()),
);
const generatedAt = (generated as { generatedAt: string }).generatedAt;

// Keep the source history intact while presenting current terminology.
const releaseLabel = (value: string) => value
  .replace(/demonstração/gi, "experiência")
  .replace(/auto-teste/gi, "verificação automática")
  .replace(/\btestes\b/gi, "verificações")
  .replace(/\bteste\b/gi, "verificação");

const STATUS_LABEL: Record<string, string> = {
  A: "adicionado",
  M: "modificado",
  D: "removido",
  R: "renomeado",
  C: "copiado",
};
const STATUS_EXPLANATION: Record<string, string> = {
  A: "Um novo arquivo foi incluído.",
  M: "Um arquivo existente foi alterado.",
  D: "O arquivo saiu desta versão do código.",
  R: "O nome ou o local do arquivo mudou.",
  C: "Uma cópia do arquivo foi criada.",
};
const STATUS_COLOR: Record<string, string> = {
  A: "technical-file-added",
  M: "technical-file-modified",
  D: "technical-file-removed",
  R: "technical-file-renamed",
  C: "technical-file-copied",
};

function FileBadge({ code }: { code: string }) {
  return <span className="technical-file-badge" aria-label={`${code} — ${STATUS_LABEL[code] ?? "modificado"}`} title={STATUS_LABEL[code] ?? "modificado"}><span className="technical-file-letter">{code}</span><span aria-hidden className={`technical-file-swatch ${STATUS_COLOR[code] ?? STATUS_COLOR.M}`} /></span>;
}

export const Route = createFileRoute("/releases")({
  head: () => ({
    meta: [
      { title: "Releases — PAXMED" },
      { name: "description", content: "Histórico de versões e mudanças da plataforma PAXMED." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Releases — PAXMED" },
      { property: "og:description", content: "Changelog interno da plataforma PAXMED." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReleasesPage,
});

function ReleasesPage() {
  const [latest, ...older] = releases;

  return (
    <TechnicalShell section="versoes" title="Evolução da plataforma" description="O registro das mudanças no código: o que foi ajustado, quando e em quais arquivos. Uma alteração registrada não significa que ela já foi publicada.">
      <div className="release-history">
        {latest && (
          <section className="mb-10 rounded-lg border border-primary/40 bg-card/80 p-6 ">
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Referência
                </span>
                <h2 className="font-serif text-2xl text-foreground">{latest.version}</h2>
              </div>
              <time className="font-mono text-xs text-muted-foreground">{latest.date}</time>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{latest.title}</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              {latest.changes.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{releaseLabel(c)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ol className="relative space-y-6 border-l border-border/60 pl-6">
          {older.map((r) => (
            <li key={r.version} className="relative">
              <span className="absolute -left-[29px] top-2 inline-block h-2.5 w-2.5 rounded-full border border-border bg-background" />
              <div className="rounded-md border border-border/60 bg-card/50 p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-lg text-foreground">{r.version}</h3>
                  <time className="font-mono text-xs text-muted-foreground">{r.date}</time>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{r.title}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-foreground/90">
                  {r.changes.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1 inline-block h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                      <span>{releaseLabel(c)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-16">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl text-foreground">Registro automático do código</h2>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              gerado {new Date(generatedAt).toLocaleString("pt-BR")}
            </span>
          </div>
          <p className="mb-6 text-sm text-muted-foreground">
            Cada commit é um registro salvo no código. A lista abaixo reúne suas alterações e os arquivos envolvidos, para orientar a equipe responsável.
          </p>
          <div className="technical-file-legend mb-6" aria-label="Legenda das alterações de arquivos">
            <h3 className="font-medium text-sm mb-3">Legenda dos arquivos</h3>
            <p className="text-sm text-muted-foreground mb-4">Arquivo é uma parte do código. A letra e a cor indicam o que mudou, não um botão de ação.</p>
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(STATUS_LABEL).map(([code, label]) => <div key={code} className="flex items-center gap-3"><FileBadge code={code} /><div><dt className="capitalize text-sm font-medium">{label}</dt><dd className="text-xs text-muted-foreground">{STATUS_EXPLANATION[code]}</dd></div></div>)}</dl>
          </div>
          <ol className="space-y-4">
            {generatedReleases.map((r) => (
              <li
                key={r.commit}
                className="rounded-md border border-border/60 bg-card/40 p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-lg text-foreground">{releaseLabel(r.title)}</h3>
                  <div className="flex items-baseline gap-3">
                    <code className="font-mono text-[11px] text-muted-foreground">{r.commit}</code>
                    <time className="font-mono text-xs text-muted-foreground">{r.date}</time>
                  </div>
                </div>
                {r.messages.length > 1 && (
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    {r.messages.slice(1).map((m, i) => (
                      <li key={i}>• {releaseLabel(m)}</li>
                    ))}
                  </ul>
                )}
                {r.files.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Arquivos ({r.files.length})
                    </p>
                    <ul className="space-y-1">
                      {r.files.map((f) => {
                        const key = f.status[0] ?? "M";
                        return (
                          <li key={f.path} className="flex items-center gap-2 text-xs">
                            <FileBadge code={key} />
                            <code className="font-mono text-foreground">{f.path}</code>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </TechnicalShell>
  );
}