import { useState, type FormEvent } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { Anchor, ArrowRight, BookHeart, Eye, EyeOff, Leaf, LockKeyhole } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./AuthProvider";
import { safeReturnTo } from "./access";

type Mode = "login" | "signup" | "forgot" | "update";
function authMessage(error: unknown) {
  const code = (error as { code?: string })?.code;
  if (code === "invalid_credentials") return "E-mail ou senha incorretos. Confira e tente novamente.";
  if (code === "email_not_confirmed") return "Confirme seu e-mail antes de entrar. Procure a mensagem de confirmação na sua caixa de entrada.";
  if (code === "weak_password") return "Escolha uma senha com pelo menos 6 caracteres.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit") return "Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.";
  return "Não foi possível concluir. Confira os dados e sua conexão e tente novamente.";
}

export default function Login() {
  const search = useSearch({ from: "/login" });
  const auth = useAuth();
  const [mode, setMode] = useState<Mode>(search.mode === "update" ? "update" : "login");
  const currentMode = auth.recovery ? "update" : mode;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const destination = safeReturnTo(search.redirect);
  const isNewPassword = currentMode === "signup" || currentMode === "update";
  const title = { login: "Que bom ter você aqui.", signup: "Seu cuidado começa aqui.", forgot: "Vamos recuperar seu acesso.", update: "Escolha uma nova senha." }[currentMode];
  const action = { login: "Entrar", signup: "Criar minha conta", forgot: "Enviar link de recuperação", update: "Salvar nova senha" }[currentMode];

  function changeMode(next: Mode) { setMode(next); setError(""); setMessage(""); setPassword(""); setConfirm(""); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(""); setMessage("");
    if (isNewPassword && password !== confirm) { setError("As senhas precisam ser iguais."); return; }
    setBusy(true);
    try {
      if (currentMode === "forgot") {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/login?mode=update` });
        if (result.error) throw result.error;
        setMessage("Se houver uma conta com esse e-mail, você receberá um link para criar uma nova senha. Confira também o spam.");
      } else if (currentMode === "update") {
        if (!auth.user) { setError("Abra o link de recuperação recebido por e-mail para definir uma nova senha."); return; }
        const result = await supabase.auth.updateUser({ password });
        if (result.error) throw result.error;
        window.location.assign(destination);
      } else if (currentMode === "signup") {
        const result = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/login?redirect=${encodeURIComponent(destination)}` } });
        if (result.error) throw result.error;
        if (result.data.session) window.location.assign(destination);
        else { setMessage("Confira seu e-mail para confirmar o cadastro e depois entre na sua conta. Se você já tem uma conta, use Entrar ou recupere sua senha."); setPassword(""); setConfirm(""); }
      } else {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (result.error) throw result.error;
        window.location.assign(destination);
      }
    } catch (cause) { setError(authMessage(cause)); }
    finally { setBusy(false); }
  }

  return <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
    <aside className="relative overflow-hidden rounded-3xl bg-ancora-escuro p-7 text-white sm:p-10">
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ancora-verde"><Anchor size={22} /> Um respiro por vez</span>
      <h1 className="mt-8 max-w-sm font-display text-4xl font-bold leading-tight sm:text-5xl">Um lugar para voltar a si.</h1>
      <p className="mt-5 max-w-sm leading-7 text-white/75">Você pode explorar no seu tempo. Quando quiser guardar seus passos, sua conta estará aqui.</p>
      <div className="mt-10 space-y-5 border-t border-white/15 pt-7">
        {[{ Icon: BookHeart, title: "Um diário só seu", text: "Registre emoções e acompanhe seus dias." }, { Icon: Leaf, title: "Pequenos passos, guardados", text: "Reúna leituras e práticas que fazem sentido para você." }, { Icon: LockKeyhole, title: "Seu espaço pessoal", text: "Acesse seus registros com a sua conta." }].map(({ Icon, title: itemTitle, text }) => <div key={itemTitle} className="flex gap-4"><Icon className="mt-1 shrink-0 text-ancora-verde" size={22} /><div><p className="font-display font-semibold">{itemTitle}</p><p className="mt-1 text-sm leading-6 text-white/65">{text}</p></div></div>)}
      </div>
    </aside>
    <section className="self-center rounded-3xl border border-ancora-escuro/10 bg-ancora-papel p-6 sm:p-9">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">Sua conta Âncora</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-ancora-escuro">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-ancora-muted">{currentMode === "forgot" ? "Informe seu e-mail para receber as instruções." : "Entre para salvar seu diário, suas escolhas e seu progresso."}</p>
      {auth.loading ? <p role="status" className="mt-6">Verificando sua sessão…</p> : auth.user && currentMode !== "update" ? <div className="mt-7"><p className="break-all text-sm text-ancora-muted">Você está conectado como {auth.user.email}.</p><a href={destination} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ancora-escuro px-5 font-bold text-white">Continuar <ArrowRight size={18} /></a></div> : <>
        {(currentMode === "login" || currentMode === "signup") && <div className="mt-6 flex rounded-xl bg-ancora-fundo p-1" aria-label="Acesso à conta">{(["login", "signup"] as const).map((value) => <button key={value} type="button" disabled={busy} aria-pressed={currentMode === value} onClick={() => changeMode(value)} className={`min-h-11 flex-1 rounded-lg text-sm font-bold transition-colors ${currentMode === value ? "bg-ancora-escuro text-white" : "text-ancora-muted"}`}>{value === "login" ? "Entrar" : "Criar conta"}</button>)}</div>}
        <form onSubmit={submit} className="mt-6 space-y-5">
          {currentMode !== "update" && <div><label htmlFor="auth-email" className="text-sm font-semibold text-ancora-escuro">E-mail</label><input id="auth-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} disabled={busy} placeholder="voce@exemplo.com" className="mt-2 min-h-12 w-full rounded-xl border border-ancora-escuro/20 bg-white px-4 outline-none focus:ring-2 focus:ring-ancora-coral" /></div>}
          {currentMode !== "forgot" && <div><label htmlFor="auth-password" className="text-sm font-semibold text-ancora-escuro">{currentMode === "update" ? "Nova senha" : "Senha"}</label><div className="relative mt-2"><input id="auth-password" type={visible ? "text" : "password"} autoComplete={isNewPassword ? "new-password" : "current-password"} required minLength={isNewPassword ? 6 : 1} maxLength={128} value={password} onChange={(e) => setPassword(e.target.value)} disabled={busy} aria-describedby={isNewPassword ? "password-hint" : undefined} className="min-h-12 w-full rounded-xl border border-ancora-escuro/20 bg-white pl-4 pr-12 outline-none focus:ring-2 focus:ring-ancora-coral" /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Ocultar senha" : "Mostrar senha"} className="absolute right-0 top-0 grid size-12 place-items-center text-ancora-muted">{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{isNewPassword && <p id="password-hint" className="mt-2 text-xs text-ancora-muted">Use pelo menos 6 caracteres.</p>}</div>}
          {isNewPassword && <div><label htmlFor="auth-confirm" className="text-sm font-semibold text-ancora-escuro">Confirmar senha</label><input id="auth-confirm" type={visible ? "text" : "password"} autoComplete="new-password" required minLength={6} maxLength={128} value={confirm} onChange={(e) => setConfirm(e.target.value)} disabled={busy} className="mt-2 min-h-12 w-full rounded-xl border border-ancora-escuro/20 bg-white px-4 outline-none focus:ring-2 focus:ring-ancora-coral" /></div>}
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-ancora-verde/30 p-3 text-sm text-ancora-escuro">{message}</p>}
          <button type="submit" disabled={busy || (currentMode === "update" && !auth.user)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ancora-escuro px-4 font-bold text-white disabled:opacity-50">{busy ? "Aguarde…" : action}<ArrowRight size={18} /></button>
        </form>
        <button type="button" disabled={busy} onClick={() => changeMode(currentMode === "forgot" || currentMode === "update" ? "login" : "forgot")} className="mt-4 min-h-11 w-full text-sm font-semibold text-ancora-muted underline underline-offset-4">{currentMode === "forgot" || currentMode === "update" ? "Voltar para entrar" : "Esqueci minha senha"}</button>
      </>}
      <div className="mt-6 border-t border-ancora-escuro/10 pt-5 text-center"><Link to="/" className="text-sm font-semibold text-ancora-muted underline underline-offset-4">Continuar sem conta</Link></div>
    </section>
  </div>;
}
