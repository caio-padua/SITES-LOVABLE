import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Activity, Code2, GitBranch, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TechnicalShell({ title, description, section, children }: { title: string; description: string; section: "status" | "diagnostico" | "versoes"; children: ReactNode }) {
  return (
    <main className="paxmed-technical min-h-screen bg-background text-foreground">
      <header className="technical-header border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link to="/" className="technical-brand">PAXMED<span> / observatório técnico</span></Link>
          <Button variant="outline" size="sm" asChild><Link to="/">Voltar ao site <ArrowUpRight /></Link></Button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Telas técnicas" className="technical-nav flex flex-wrap gap-2">
          <Button variant={section === "status" ? "default" : "outline"} size="sm" asChild><Link to="/status" aria-current={section === "status" ? "page" : undefined}><Activity /> Serviços</Link></Button>
          <Button variant={section === "diagnostico" ? "default" : "outline"} size="sm" asChild><Link to="/login/diag" aria-current={section === "diagnostico" ? "page" : undefined}><Code2 /> Diagnóstico de acesso</Link></Button>
          <Button variant={section === "versoes" ? "default" : "outline"} size="sm" asChild><Link to="/releases" aria-current={section === "versoes" ? "page" : undefined}><GitBranch /> Versões</Link></Button>
        </nav>
        <div className="technical-heading mt-9 mb-8">
          <p className="font-mono text-xs text-muted-foreground mb-3">PAXMED / OPERAÇÕES / {section.toUpperCase()}</p>
          <h1 className="font-serif text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>
        </div>
        {children}
        <aside className="technical-panel mt-8" aria-label="Glossário técnico">
          <h2 className="technical-panel-title">Em palavras simples</h2>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {(section === "versoes" ? [
              ["Versão / release", "Conjunto de alterações agrupadas em uma etapa de evolução."],
              ["Commit", "Registro salvo de uma alteração no código, identificado por um código curto."],
              ["Changelog", "Histórico que descreve as mudanças entre registros ou versões."],
              ["Arquivo / caminho", "Parte do código e endereço da pasta onde ela está organizada."],
              ["Referência", "Versão destacada no histórico; não confirma a versão publicada."],
            ] : [
              ["API / backend", "Canal de comunicação com o servidor que processa as solicitações."],
              ["HTTP / ms", "Código de resposta da consulta e tempo em milissegundos."],
              ["Health check", "Consulta específica que verifica se uma parte do serviço responde."],
              ["Token / sessão", "Chave temporária que representa um acesso já realizado."],
              ["Lockout / flags", "Bloqueio temporário de tentativas e opções que habilitam recursos."],
              ["Request ID / req", "Identificador da consulta para encontrar o registro correspondente."],
            ]).map(([term, meaning]) => <div key={term}><dt className="font-medium text-sm">{term}</dt><dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{meaning}</dd></div>)}
          </dl>
          {section !== "versoes" && <div className="flex flex-wrap gap-5 mt-6 pt-4 border-t border-border text-xs"><span className="flex items-center gap-2"><span className="technical-indicator technical-success" />Consulta bem-sucedida</span><span className="flex items-center gap-2"><span className="technical-indicator technical-failure" />Consulta com falha ou informação ausente</span></div>}
        </aside>
        <footer className="mt-12 border-t border-border pt-5 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
          <span>PAXMED · Observatório técnico</span><span className="font-mono">&lt; / &gt; Disponibilidade · Acesso · Evolução</span>
        </footer>
      </div>
    </main>
  );
}

export function TechnicalRow({ name, detail, explanation, ok }: { name: string; detail: string; explanation: string; ok?: boolean }) {
  return (
    <div className="technical-row grid gap-2 border-b border-border py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6">
      <div className="min-w-0"><div className="flex items-center gap-2 font-medium">{ok !== undefined && <span className={`technical-indicator ${ok ? "technical-success" : "technical-failure"}`} />}<span>{name}</span></div><p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{explanation}</p></div>
      <div className="technical-value min-w-0 font-mono text-sm sm:text-right">{detail}</div>
    </div>
  );
}

export function technicalExplanation(name: string): string {
  if (name.includes("Home")) return "Confere se a página principal responde neste dispositivo.";
  if (name.includes("Login /")) return "Confere se a tela de entrada abre; não verifica usuário ou senha.";
  if (name.includes("Favicon")) return "Confere o pequeno ícone que identifica o site na aba do navegador.";
  if (name.includes("Health") || name.includes("/api/health")) return "Consulta o ponto de verificação do servidor; uma resposta não comprova todos os serviços.";
  if (name.includes("/api/brt")) return "Consulta o sinal de resposta do servidor do Manager, sem validar login ou formulários.";
  if (name.includes("CSS")) return "Confere se os estilos responsáveis pela aparência da página foram aplicados.";
  if (name.includes("JavaScript")) return "Mostra se o navegador executa as interações e informa sua conexão local.";
  if (name.includes("VITE_API")) return "Endereço configurado para a comunicação entre esta tela e o servidor.";
  if (name.includes("Token")) return "Confere a presença e a validade local da chave de sessão; não confirma aceitação pelo servidor.";
  if (name.includes("Lockout")) return "Mostra se novas tentativas de acesso estão temporariamente bloqueadas neste navegador.";
  if (name.includes("Flags")) return "Lista os recursos habilitados pela configuração atual.";
  if (name.includes("User-Agent")) return "Identifica o navegador e o dispositivo para ajudar a investigar diferenças de funcionamento.";
  if (/db|banco|database/i.test(name)) return "Mostra o resultado da consulta específica ao banco, não uma validação completa dos dados.";
  return "Resultado da verificação indicada; consulte o detalhe técnico para identificar a resposta obtida.";
}