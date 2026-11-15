CREATE TABLE public.ancora_records (
  user_id uuid NOT NULL,
  kind text NOT NULL,
  id text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, kind, id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ancora_records TO authenticated;
GRANT ALL ON public.ancora_records TO service_role;
ALTER TABLE public.ancora_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own select" ON public.ancora_records FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own insert" ON public.ancora_records FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own update" ON public.ancora_records FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own delete" ON public.ancora_records FOR DELETE TO authenticated USING (auth.uid() = user_id);