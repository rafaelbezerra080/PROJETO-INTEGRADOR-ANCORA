import { createFileRoute } from "@tanstack/react-router";
import Conteudos from "@/features/ancora/screens/Conteudos";
export const Route = createFileRoute("/conteudos")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } =>
    typeof search["categoria"] === "string" ? { categoria: search["categoria"] } : {},
  head: () => ({
    meta: [
      { title: "Biblioteca | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Conteudos,
});
