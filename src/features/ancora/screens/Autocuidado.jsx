import { useEffect, useState } from "react";
import {
  Check,
  Droplets,
  Footprints,
  Leaf,
  Moon,
  Music2,
  NotebookPen,
  Smartphone,
  Users,
} from "lucide-react";
import { useRecords } from "../data/records";
import { useRequireLogin } from "@/features/auth/access";
import Card from "../components/ui/Card";

const PRATICAS = [
  {
    id: "sono",
    Icon: Moon,
    titulo: "Proteja o sono",
    desc: "Defina um horário possível para desacelerar e reduza luz e telas antes de dormir.",
    tempo: "10 min para preparar",
  },
  {
    id: "movimento",
    Icon: Footprints,
    titulo: "Mova o corpo",
    desc: "Uma caminhada curta ou um alongamento já ajudam a mudar o ritmo físico.",
    tempo: "5–20 min",
  },
  {
    id: "agua",
    Icon: Droplets,
    titulo: "Beba água",
    desc: "Deixe água por perto e transforme a hidratação em uma pausa consciente.",
    tempo: "1 min",
  },
  {
    id: "telas",
    Icon: Smartphone,
    titulo: "Faça silêncio digital",
    desc: "Afaste notificações por um período e permita que a atenção descanse.",
    tempo: "15 min",
  },
  {
    id: "natureza",
    Icon: Leaf,
    titulo: "Procure o lado de fora",
    desc: "Observe o céu, uma planta ou caminhe em um lugar aberto e seguro.",
    tempo: "10 min",
  },
  {
    id: "escrita",
    Icon: NotebookPen,
    titulo: "Escreva sem editar",
    desc: "Coloque no papel o que ocupa sua mente, sem se preocupar com forma.",
    tempo: "5 min",
  },
  {
    id: "musica",
    Icon: Music2,
    titulo: "Escolha uma trilha",
    desc: "Ouça uma música que combine com o que você precisa: energia, calma ou acolhimento.",
    tempo: "1 música",
  },
  {
    id: "conexao",
    Icon: Users,
    titulo: "Aproxime-se de alguém",
    desc: "Envie uma mensagem simples para uma pessoa com quem você se sente seguro.",
    tempo: "2 min",
  },
];

export default function Autocuidado() {
  const planoConta = useRecords("autocuidado");
  const plano = planoConta.records.map((r) => r.pratica);
  const exigirLogin = useRequireLogin();

  function alternar(id) {
    if (!exigirLogin()) return;
    (plano.includes(id) ? planoConta.remove(id) : planoConta.save(id, { pratica: id })).catch(() => {});
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-9 grid gap-6 md:grid-cols-[1fr_18rem] md:items-end">
        <div className="max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
            Menos lista, mais possibilidade
          </p>
          <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
            Autocuidado para dias comuns
          </h1>
          <p className="mt-3 text-base leading-7 text-ancora-muted">
            Escolha até 3 práticas pequenas. Autocuidado não precisa ser bonito, longo ou perfeito
            para fazer diferença.
          </p>
        </div>
        <div className="border-l-4 border-ancora-coral bg-ancora-papel p-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ancora-muted">
            Seu plano de hoje
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-ancora-escuro">
            {plano.length} de 3{" "}
            <span className="text-sm font-semibold text-ancora-muted">escolhas</span>
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRATICAS.map(({ id, Icon, titulo, desc, tempo }, index) => {
          const selecionada = plano.includes(id);
          const limiteAtingido = plano.length >= 3 && !selecionada;
          return (
            <Card
              key={id}
              className={`relative flex min-h-72 flex-col p-5 ${selecionada ? "border-ancora-escuro bg-ancora-verde/20" : ""}`}
            >
              <div className="mb-8 flex items-start justify-between">
                <Icon size={23} className="text-ancora-escuro" aria-hidden="true" />
                <span className="text-xs font-bold text-ancora-muted">0{index + 1}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-ancora-escuro">{titulo}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-ancora-muted">{desc}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-ancora-coral">
                {tempo}
              </p>
              <button
                type="button"
                onClick={() => alternar(id)}
                disabled={limiteAtingido}
                aria-pressed={selecionada}
                className={`mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral disabled:cursor-not-allowed disabled:opacity-40 ${
                  selecionada
                    ? "border-ancora-escuro bg-ancora-escuro text-white"
                    : "border-ancora-escuro/20 text-ancora-escuro hover:border-ancora-escuro hover:bg-ancora-escuro hover:text-white"
                }`}
              >
                {selecionada ? <Check size={16} aria-hidden="true" /> : null}
                {selecionada ? "No meu plano" : "Escolher prática"}
              </button>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 bg-ancora-escuro p-6 text-white sm:p-8">
        <p className="font-display text-2xl font-bold">
          O plano precisa caber em você, não o contrário.
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-white/65">
          Se hoje só foi possível beber água ou mandar uma mensagem, isso ainda conta. Em períodos
          de sofrimento persistente, autocuidado complementa, mas não substitui apoio profissional.
        </p>
      </div>
    </div>
  );
}
