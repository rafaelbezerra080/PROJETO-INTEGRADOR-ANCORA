import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { supabase } from "@/integrations/supabase/client";

export function AccountButton() {
  const { user, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  async function logout() {
    setBusy(true); setError(false);
    try { const result = await supabase.auth.signOut({ scope: "local" }); if (result.error) throw result.error; }
    catch { setError(true); }
    finally { setBusy(false); }
  }
  if (loading) return <span className="text-xs text-ancora-muted" role="status">Conectando…</span>;
  return <div className="flex flex-wrap items-center gap-2">
    {user ? <button type="button" disabled={busy} onClick={logout} className="min-h-11 rounded-lg border border-ancora-escuro/20 px-4 text-sm font-bold text-ancora-escuro">{busy ? "Saindo…" : "Sair"}</button> : <Link to="/login" className="inline-flex min-h-11 items-center rounded-lg bg-ancora-escuro px-4 text-sm font-bold text-white">Entrar</Link>}
    {error && <p role="alert" className="text-xs text-red-700">Não foi possível sair. Tente novamente.</p>}
  </div>;
}
