import { createFileRoute } from "@tanstack/react-router";
import Autocuidado from "@/features/ancora/screens/Autocuidado";
export const Route = createFileRoute("/autocuidado")({
  head: () => ({
    meta: [
      { title: "Autocuidado | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Autocuidado,
});
