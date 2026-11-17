import { createFileRoute } from "@tanstack/react-router";
import Home from "@/features/ancora/screens/Home";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Home,
});
