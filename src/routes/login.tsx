import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useLang, tr } from "@/contexts/LanguageContext";
import { LangSwitcher } from "@/components/LangSwitcher";
import {
  TOKEN_STORAGE_KEY,
  PROFILE_STORAGE_KEY,
  getStoredToken,
  isTokenExpired,
  clearSession,
  persistSession as persistSharedSession,
  logout as logoutSession,
  newRequestId,
  REQUEST_ID_HEADER,
  shortRequestId,
  type StoredProfessional,
} from "@/lib/auth-session";
import { ApiHealthBanner } from "@/components/ApiHealthBanner";
import {
  checkLockout,
  recordFailure,
  clearLockout,
  formatRemaining,
} from "@/lib/login-lockout";
import { getFlags } from "@/lib/feature-flags";
import atelierAsset from "@/assets/login-stamp-refined-desktop.png.asset.json";
import atelierMobileAsset from "@/assets/login-stamp-refined-mobile.png.asset.json";
const atelierUrl = atelierAsset.url;
const atelierMobileUrl = atelierMobileAsset.url;
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { LoginProfissional } from "@/components/paciente/LoginProfissional";
import { profissionalTextos, segurancaTextos } from "@/components/paciente/paciente.textos";

// ------------------------------------------------------------------
// Backend PAXMED (api-server) — autenticação de colaboradores.
// Sobrescreve o VITE_API_URL quando o domínio próprio entrar no ar.
// ------------------------------------------------------------------
// Unificado em VITE_API_BASE_URL (mesma variável usada pelo portão da vitrine).
// VITE_API_URL ainda é aceito como fallback para compatibilidade retroativa.
const API_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, "") ||
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
  "";
/** Sem VITE_API_BASE_URL definida, a tela opera em modo demonstração (nenhuma chamada de rede). */
const API_CONFIGURED = API_URL.length > 0;

type Professional = StoredProfessional;

function normalizeRole(role: string | undefined | null): string {
  if (!role) return "";
  return role
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Mapeia o `role` livre do banco para uma rota dentro do app clínico.
 * Se aparecerem novos papéis, cair no destino padrão `/` — nunca quebrar.
 * Ajuste os paths abaixo conforme as rotas reais do app.paxmed (domínio antigo).
 */
function roleToPath(role: string): string {
  const r = normalizeRole(role);
  if (!r) return "/";
  if (r.includes("recep")) return "/recepcao";
  if (r.includes("gerente") || r.includes("admin")) return "/gerencia";
  if (r.includes("financ")) return "/financeiro";
  if (r.includes("enferm")) return "/enfermagem";
  if (r.includes("medic") || r.includes("doutor") || r === "doctor") return "/clinico";
  return "/";
}

function persistSession(token: string, professional: Professional) {
  persistSharedSession(token, professional);
}

function readStoredToken(): string | null {
  return getStoredToken();
}

function clearStoredSession() {
  clearSession();
}

async function apiLogin(
  username: string,
  password: string,
): Promise<{ token: string; professional: Professional; requestId: string }> {
  const requestId = newRequestId();
  console.info(
    `[paxmed][auth] POST /api/collaborator/login → dispatch requestId=${requestId}`,
  );
  const res = await fetch(`${API_URL}/api/collaborator/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      [REQUEST_ID_HEADER]: requestId,
    },
    body: JSON.stringify({ username, password }),
  });
  // Se o servidor ecoar o header, prefere o valor autoritativo dele.
  const serverRequestId = res.headers.get(REQUEST_ID_HEADER) || requestId;
  const text = await res.text();
  let payload: any = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    /* body não-JSON */
  }
  if (!res.ok) {
    const message =
      (payload && typeof payload.error === "string" && payload.error) ||
      (res.status === 401
        ? "Usuário ou senha inválidos"
        : res.status === 400
          ? "Usuário e senha são obrigatórios"
          : `Falha na autenticação (HTTP ${res.status})`);
    const err = new Error(message) as Error & { status?: number; requestId?: string };
    err.status = res.status;
    err.requestId = serverRequestId;
    console.warn(
      `[paxmed][auth] login failed status=${res.status} requestId=${serverRequestId} message="${message}"`,
    );
    throw err;
  }
  if (!payload?.token || !payload?.professional) {
    console.error(
      `[paxmed][auth] unexpected payload requestId=${serverRequestId}`,
    );
    throw new Error("Resposta inesperada do servidor de autenticação.");
  }
  console.info(
    `[paxmed][auth] login ok status=${res.status} requestId=${serverRequestId}`,
  );
  return {
    token: payload.token,
    professional: payload.professional as Professional,
    requestId: serverRequestId,
  };
}

async function apiMe(token: string): Promise<Professional | null> {
  try {
    const res = await fetch(`${API_URL}/api/collaborator/me`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as Professional;
  } catch {
    return null;
  }
}

function redirectByRole(role: string) {
  const path = roleToPath(role);
  // Mantém o domínio do app clínico; a rota final é resolvida lá.
  window.location.assign(`${APP_URL}${path}`);
}

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "PAXMED · Acesso Clínico Reservado" },
      {
        name: "description",
        content:
          "Entrada privada ao motor clínico PAXMED. Acesso para médicos, clínicas e colaboradores, com autenticação segura.",
      },
      { property: "og:title", content: "PAXMED · Acesso Clínico Reservado" },
      {
        property: "og:description",
        content: "Entrada privada dos médicos licenciados no PAXMED.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LoginPage,
});

const COPY = profissionalTextos;

// const APP_URL = "https://app.paxmed (domínio antigo)"; // domínio nunca existiu — não foi comprado
// URL definitiva do serviço @workspace/padcom no Railway (no ar desde 27/07).
const APP_URL = "https://workspacepadcom-production.up.railway.app";

function LoginPage() {
  const { lang } = useLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [storedSession, setStoredSession] = useState<{ token: string; name?: string } | null>(null);

  // Toast enriquecido de sessão expirada: motivo + botão que leva
  // direto ao campo de usuário (foco + scroll). Fica visível por
  // 12s para pacientes idosos terem tempo de ler.
  const showSessionExpiredToast = () => {
    toast.error(tr(COPY.sessionExpired, lang), {
      id: "session-expired",
      description: tr(COPY.sessionExpiredReason, lang),
      duration: 12000,
      action: {
        label: tr(COPY.sessionExpiredAction, lang),
        onClick: () => {
          setStoredSession(null);
          try {
            const el = document.getElementById("login-username") as HTMLInputElement | null;
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => el?.focus({ preventScroll: true }), 350);
          } catch {
            /* noop */
          }
        },
      },
    });
  };

  // Se já autenticado, salta direto ao app.
  useEffect(() => {
    // Toasts de retorno após logout manual ou expiração de sessão.
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("expired") === "1") {
        showSessionExpiredToast();
      } else if (params.get("logout") === "1") {
        toast.success(tr(COPY.loggedOut, lang));
      }
      if (params.has("expired") || params.has("logout")) {
        params.delete("expired");
        params.delete("logout");
        const clean =
          window.location.pathname + (params.toString() ? `?${params}` : "");
        window.history.replaceState({}, "", clean);
      }
    } catch {
      /* noop */
    }

    // 1) Sessão do api-server (token PAXMED) — prioridade.
    const token = readStoredToken();
    if (token) {
      // Se o JWT já expirou localmente, não tenta usá-lo: limpa e mostra login.
      if (isTokenExpired(token)) {
        clearStoredSession();
        showSessionExpiredToast();
        return;
      }
      let raw: string | null = null;
      try {
        raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      } catch {
        /* noop */
      }
      const cachedName = (() => {
        try {
          return raw ? (JSON.parse(raw) as Professional).name : undefined;
        } catch {
          return undefined;
        }
      })();
      setStoredSession({ token, name: cachedName });
      apiMe(token).then((prof) => {
        if (prof) {
          redirectByRole(prof.role);
        } else {
          // Token inválido/expirado no servidor — limpa e permanece em /login.
          clearStoredSession();
          setStoredSession(null);
          showSessionExpiredToast();
        }
      });
      return;
    }
    // 2) Auto-redirect de sessão Supabase remanescente REMOVIDO.
    //    A autenticação migrou para o api-server (POST /api/collaborator/login);
    //    manter esse redirecionamento prendia usuários com sessão antiga do
    //    Supabase e os jogava para fora antes de conseguirem digitar as
    //    credenciais atuais. Logout de sessão Supabase remanescente fica no
    //    onLogout() explícito.
  }, [lang]);

  function onLogout() {
    clearStoredSession();
    setStoredSession(null);
    // Encerra também qualquer sessão Supabase remanescente, silencioso.
    supabase.auth.signOut().catch(() => {});
    toast.success(tr(COPY.loggedOut, lang));
    // Mantém o usuário em /login com marcador (também limpa in-memory).
    logoutSession("manual");
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    // Backend próprio aceita username livre (não exige e-mail).
    if (email.trim().length === 0) {
      toast.error(lang === "pt" ? "Informe o e-mail ou CPF." : "Enter your email or CPF.");
      return;
    }
    if (!API_CONFIGURED) {
      toast.info(lang === "pt" ? "Acesso indisponível" : "Access unavailable", {
        description:
          lang === "pt"
            ? "A conexão com o sistema ainda não foi configurada. Nenhum dado foi enviado."
            : "The system connection is not configured yet. No data was sent.",
      });
      return;
    }
    // Lockout local — barra ANTES da rede quando o usuário local já
    // ultrapassou a janela de tentativas. Server-side rate-limit é
    // responsabilidade do api-server; este é apenas o guard-rail cliente.
    const flags = getFlags();
    if (flags.clientLockout) {
      const state = checkLockout(email);
      if (state.locked) {
        const remaining = formatRemaining(state.remainingMs, lang);
        toast.error(
          lang === "pt"
            ? `Muitas tentativas. Tente novamente em ${remaining}.`
            : `Too many attempts. Try again in ${remaining}.`,
          { duration: 10000 },
        );
        console.warn(
          `[paxmed][auth] lockout active username="${email.trim().toLowerCase()}" remainingMs=${state.remainingMs}`,
        );
        return;
      }
    }
    setLoading(true);
    try {
      // Backend próprio: `username` (não `email`). O rótulo do campo
      // permanece "Email institucional" por decisão de UX; o valor
      // digitado é enviado como username.
      try {
        const { token, professional } = await apiLogin(email.trim(), password);
        clearLockout(email);
        persistSession(token, professional);
        toast.success(tr(COPY.success, lang));
        redirectByRole(professional.role);
      } catch (err) {
        const status = (err as { status?: number } | null)?.status;
        const requestId = (err as { requestId?: string } | null)?.requestId;
        const shortId = shortRequestId(requestId);
        if (flags.clientLockout && (status === 401 || status === 400)) {
          const after = recordFailure(email);
          if (after.locked) {
            const remaining = formatRemaining(after.remainingMs, lang);
            toast.error(
              lang === "pt"
                ? `Conta protegida por 15 min após muitas tentativas. Aguarde ${remaining}.`
                : `Account locked for 15 min after too many attempts. Wait ${remaining}.`,
              { duration: 12000 },
            );
            return;
          }
        }
        if (status === 401) {
          // Toast rico com orientação clara: revisar credenciais ou
          // contatar o administrador (contas são criadas por indicação).
          // O ID curto (8 chars) permite ao usuário citar o incidente
          // ao suporte — o Dr. Code casa 1-para-1 com o log do servidor.
          toast.error(tr(COPY.invalidCredentials, lang), {
            duration: 12000,
            description: shortId
              ? `${tr(COPY.invalidCredentialsReason, lang)} · ID: ${shortId}`
              : tr(COPY.invalidCredentialsReason, lang),
            action: {
              label: tr(COPY.invalidCredentialsRetry, lang),
              onClick: () => {
                setPassword("");
                document.getElementById("login-username")?.focus();
              },
            },
            cancel: {
              label: tr(COPY.invalidCredentialsContact, lang),
              onClick: () => {
                window.location.assign("/#contato");
              },
            },
          });
        } else {
          // Demais falhas (400, 5xx, rede): mensagem literal do backend.
          const base = err instanceof Error ? err.message : "Falha na autenticação";
          toast.error(shortId ? `${base} · ID: ${shortId}` : base);
        }
        return;
      }
    } finally {
      setLoading(false);
    }
  }

  async function onForgot() {
    if (!emailValid) {
      toast.error(tr(COPY.emailRequired, lang));
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) toast.error(error.message);
    else toast.success(tr(COPY.resetSent, lang));
  }

  return (
    <LoginProfissional
      idioma={lang}
      textos={COPY}
      textosSeguranca={segurancaTextos}
      fundoDesktopUrl={atelierUrl}
      fundoMobileUrl={atelierMobileUrl}
      email={email}
      senha={password}
      carregando={loading}
      apiConfigurada={API_CONFIGURED}
      sessao={storedSession ? { nome: storedSession.name } : null}
      logo={(
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
          <PaxmedStaticLogo />
        </Link>
      )}
      voltar={(
        <Link
          to="/"
          className="hidden md:inline-flex text-[11px] uppercase tracking-[0.32em] text-foreground/80 hover:text-[color:var(--gold)] transition-colors"
        >
          ← {tr(COPY.back, lang)}
        </Link>
      )}
      seletorIdioma={<LangSwitcher />}
      banner={<ApiHealthBanner lang={lang} />}
      rodape={<EntryPlatformFooter veil />}
      onEmailChange={setEmail}
      onSenhaChange={setPassword}
      onSubmit={onSubmit}
      onForgot={onForgot}
      onLogout={onLogout}
    />
  );
}
