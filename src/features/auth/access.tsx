import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import type { ReactNode } from "react";
import { useAuth } from "./AuthProvider";

const destinations = new Set(["/", "/diario", "/perfil", "/conteudos", "/autocuidado", "/exercicios", "/apoio"]);
export function safeReturnTo(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || /[\\\r\n]/.test(value)) return "/perfil";
  const url = new URL(value, "https://ancora.invalid");
  return url.origin === "https://ancora.invalid" && destinations.has(url.pathname) ? url.pathname + url.search : "/perfil";
}

export function useRequireLogin() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  return () => {
    if (loading) return false;
    if (user) return true;
    void navigate({ to: "/login", search: { redirect: safeReturnTo(location.href) } });
    return false;
  };
}

export function LoginNotice() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (user || loading) return null;
  return <div className="my-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ancora-escuro/15 bg-ancora-papel p-4 text-sm text-ancora-escuro">
    <p>Explore à vontade. Para salvar suas escolhas, entre na sua conta.</p>
    <Link to="/login" search={{ redirect: safeReturnTo(location.href) }} className="font-bold underline underline-offset-4">Entrar ou criar conta</Link>
  </div>;
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading, error } = useAuth();
  const location = useLocation();
  if (loading) return <p role="status" className="p-12 text-center text-ancora-muted">Verificando sua sessão…</p>;
  if (user) return children;
  return <section className="mx-auto max-w-xl px-5 py-16 text-center">
    <span className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-ancora-verde/40 text-ancora-escuro"><LockKeyhole size={28} /></span>
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">Seu espaço pessoal</p>
    <h1 className="mt-3 font-display text-3xl font-bold text-ancora-escuro">Seu cuidado merece um lugar só seu.</h1>
    <p className="mt-4 leading-7 text-ancora-muted">Entre ou crie uma conta para registrar emoções e acompanhar seu progresso. As leituras, os exercícios e os recursos de apoio continuam disponíveis sem cadastro.</p>
    {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
    <Link to="/login" search={{ redirect: safeReturnTo(location.href) }} className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-ancora-escuro px-6 font-bold text-white">Entrar ou criar conta</Link>
    <Link to="/conteudos" className="mt-5 block text-sm font-semibold text-ancora-muted underline underline-offset-4">Continuar explorando</Link>
  </section>;
}
