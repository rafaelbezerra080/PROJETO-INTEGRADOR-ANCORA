import { createFileRoute } from "@tanstack/react-router";
import Diario from "@/features/ancora/screens/Diario";
export const Route = createFileRoute("/diario")({
  head: () => ({
    meta: [
      { title: "Diário emocional | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Diario,
});
