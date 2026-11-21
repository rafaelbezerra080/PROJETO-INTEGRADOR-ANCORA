import { createFileRoute } from "@tanstack/react-router";
import Contato from "@/features/ancora/screens/Contato";
export const Route = createFileRoute("/apoio")({
  head: () => ({
    meta: [
      { title: "Apoio e contato | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Contato,
});
