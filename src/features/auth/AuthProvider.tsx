import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";

type AuthState = { user: User | null; loading: boolean; error: string | null; recovery: boolean };
const AuthContext = createContext<AuthState>({ user: null, loading: true, error: null, recovery: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true, error: null, recovery: false });
  const queryClient = useQueryClient();
  useEffect(() => {
    let alive = true;
    let eventReceived = false;
    let previousUser: string | undefined;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      eventReceived = true;
      if (!alive) return;
      if (previousUser !== session?.user.id) queryClient.removeQueries({ queryKey: ["ancora-private"] });
      previousUser = session?.user.id;
      setState((current) => ({ user: session?.user ?? null, loading: false, error: null,
        recovery: event === "PASSWORD_RECOVERY" || (event !== "SIGNED_OUT" && current.recovery) }));
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (alive && !eventReceived) setState({ user: data.session?.user ?? null, loading: false,
        error: error ? "Não foi possível verificar sua sessão. Tente entrar novamente." : null, recovery: false });
    }).catch(() => {
      if (alive && !eventReceived) setState({ user: null, loading: false, error: "Não foi possível conectar. Tente novamente.", recovery: false });
    });
    return () => { alive = false; subscription.unsubscribe(); };
  }, [queryClient]);
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
