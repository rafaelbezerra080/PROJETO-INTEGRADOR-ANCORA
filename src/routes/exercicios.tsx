import { createFileRoute } from "@tanstack/react-router";
import Exercicios from "@/features/ancora/screens/Exercicios";
export const Route = createFileRoute("/exercicios")({
  head: () => ({
    meta: [
      { title: "Exercícios | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Exercicios,
});
