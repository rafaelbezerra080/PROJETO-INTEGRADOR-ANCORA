import { createFileRoute } from "@tanstack/react-router";
import Contato from "@/features/ancora/screens/Contato";
export const Route = createFileRoute("/apoio")({
  head: () => ({
    meta: [
      { title: "Rede de apoio | Âncora" },
      {
        name: "description",
        content:
          "Encontre canais gratuitos de apoio emocional e atendimento em saúde mental no Brasil.",
      },
    ],
  }),
  component: Contato,
});
