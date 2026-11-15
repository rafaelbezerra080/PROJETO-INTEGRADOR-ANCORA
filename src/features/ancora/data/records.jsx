import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/features/auth/AuthProvider";

export function useRecords(kind) {
  const { user, loading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const key = ["ancora-private", user?.id, kind];
  const query = useQuery({
    queryKey: key,
    enabled: !!user && !authLoading,
    queryFn: async ({ signal }) => {
      const { data, error } = await supabase
        .from("ancora_records")
        .select("id, payload, created_at")
        .eq("user_id", user.id)
        .eq("kind", kind)
        .order("created_at", { ascending: false })
        .abortSignal(signal);
      if (error) throw error;
      return data.map((row) => ({ ...row.payload, id: row.id }));
    },
    retry: false,
  });
  const mutation = useMutation({
    mutationFn: async ({ id, payload, remove }) => {
      if (!user) throw new Error("Entre na sua conta para salvar.");
      const request = remove
        ? supabase
            .from("ancora_records")
            .delete()
            .eq("user_id", user.id)
            .eq("kind", kind)
            .eq("id", String(id))
        : supabase
            .from("ancora_records")
            .upsert(
              { user_id: user.id, kind, id: String(id), payload },
              { onConflict: "user_id,kind,id" },
            );
      const { error } = await request;
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });
  return {
    records: user ? (query.data ?? []) : [],
    loading: !!user && query.isPending,
    saving: mutation.isPending,
    error: query.error || mutation.error,
    retry: () => {
      mutation.reset();
      void query.refetch();
    },
    save: (id, payload) => mutation.mutateAsync({ id, payload }),
    remove: (id) => mutation.mutateAsync({ id, remove: true }),
  };
}

export function DataNotice({ state }) {
  if (state.error)
    return (
      <div
        role="alert"
        className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
      >
        <p>
          Não foi possível acessar seus dados. Nenhuma alteração foi confirmada. Tente novamente em
          instantes.
        </p>
        <button type="button" onClick={state.retry} className="mt-2 min-h-10 font-bold underline">
          Tentar novamente
        </button>
      </div>
    );
  if (state.loading || state.saving)
    return (
      <p role="status" className="my-3 text-sm text-ancora-muted">
        {state.saving ? "Salvando…" : "Carregando seus dados…"}
      </p>
    );
  return null;
}
