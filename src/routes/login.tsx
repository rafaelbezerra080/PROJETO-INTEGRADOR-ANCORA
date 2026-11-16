import { createFileRoute } from "@tanstack/react-router";
import Login from "@/features/auth/Login";
import { safeReturnTo } from "@/features/auth/access";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string; mode?: "update" } => ({
    ...(search["redirect"] ? { redirect: safeReturnTo(search["redirect"]) } : {}),
    ...(search["mode"] === "update" ? { mode: "update" as const } : {}),
  }),
  head: () => ({ meta: [{ title: "Entrar ou criar conta | Âncora" }, { name: "robots", content: "noindex" }] }),
  component: Login,
});
