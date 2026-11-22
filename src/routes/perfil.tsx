import { createFileRoute } from "@tanstack/react-router";
import Perfil from "@/features/ancora/screens/Perfil";
export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil | Âncora" },
      {
        name: "description",
        content:
          "Âncora: um respiro por vez. Exercícios, diário emocional e práticas de autocuidado.",
      },
    ],
  }),
  component: Perfil,
});
