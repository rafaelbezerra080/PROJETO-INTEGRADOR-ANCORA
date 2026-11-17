import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useRecords } from "../data/records";
import { useRequireLogin } from "@/features/auth/access";
import {
  ArrowRight,
  BookHeart,
  BookOpen,
  Check,
  HeartHandshake,
  Leaf,
  Sparkles,
  Wind,
} from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const FRASES = [
  {
    texto: "Cuide-se. Você é a única pessoa com quem vai passar a vida toda.",
    autor: "Jodie Foster",
  },
  {
    texto: "Você é mais forte do que pensa e mais corajoso do que acredita.",
    autor: "A. A. Milne",
  },
  { texto: "Nenhuma tempestade dura para sempre.", autor: "Provérbio" },
  { texto: "Pequenos passos ainda são progresso.", autor: "Autor desconhecido" },
  { texto: "A sua saúde mental é uma prioridade. Você importa.", autor: "Autor desconhecido" },
  { texto: "Cada dia é uma nova chance de recomeçar.", autor: "Provérbio" },
  { texto: "Respirar fundo é um ato de amor-próprio.", autor: "Autor desconhecido" },
];

const HUMORES = [
  { emoji: "😄", label: "Muito bem", valor: 5 },
  { emoji: "🙂", label: "Bem", valor: 4 },
  { emoji: "😐", label: "Neutro", valor: 3 },
  { emoji: "😔", label: "Mal", valor: 2 },
  { emoji: "😢", label: "Muito mal", valor: 1 },
];

const CAMINHOS = [
  {
    to: "/diario",
    Icon: BookHeart,
    eyebrow: "Entender",
    titulo: "Nomeie o que sente",
    desc: "Um diário breve ajuda a reconhecer padrões sem julgar o seu dia.",
  },
  {
    to: "/conteudos",
    Icon: BookOpen,
    eyebrow: "Aprender",
    titulo: "Informação que acolhe",
    desc: "Leituras curtas e diretas sobre ansiedade, estresse e autocuidado.",
  },
  {
    to: "/autocuidado",
    Icon: Leaf,
    eyebrow: "Praticar",
    titulo: "Monte sua pausa",
    desc: "Escolha uma ação possível para cuidar do corpo e da mente hoje.",
  },
];

function getSaudacao() {
  const hora = new Date().getHours();
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

function getDoDia(lista) {
  const dia = Math.floor(Date.now() / 86400000);
  return lista[dia % lista.length];
}

export default function Home() {
  const [humorSalvo, setHumorSalvo] = useState(null);
  const [frase, setFrase] = useState(FRASES[0]);
  const [saudacao, setSaudacao] = useState("Olá");
  useEffect(() => {
    setFrase(getDoDia(FRASES));
    setSaudacao(getSaudacao());
  }, []);

  const diario = useRecords("diario");
  const exigirLogin = useRequireLogin();
  async function registrarHumor(humor) {
    if (!exigirLogin()) return;
    const registro = {
      id: Date.now(),
      humor,
      nota: "Check-in rápido pela página inicial.",
      data: new Date().toISOString(),
    };

    try { await diario.save(registro.id, registro); setHumorSalvo(humor); } catch { /* sem confirmação */ }
  }

  return (
    <div>
      <section className="surface-grid relative overflow-hidden border-b border-ancora-escuro/10 bg-ancora-papel">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <div className="mb-8 flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-ancora-muted">
              {saudacao}. Este espaço é seu.
            </p>
            <Link
              to="/apoio"
              className="hidden items-center gap-2 text-sm font-semibold text-ancora-escuro underline decoration-ancora-coral decoration-2 underline-offset-4 hover:text-[#20545a] sm:flex"
            >
              <HeartHandshake size={17} aria-hidden="true" />
              Preciso de apoio
            </Link>
          </div>

          <div className="relative text-center md:text-left">
            <span className="block uppercase font-display text-[clamp(4.4rem,16vw,10.5rem)] font-bold leading-[0.78] tracking-[-0.075em] text-ancora-escuro">
              respire
            </span>
            <div className="mt-7 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_22rem]">
              <div className="flex flex-col items-center md:block">
                <h1 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-ancora-texto md:text-5xl">
                  Você não precisa resolver tudo agora.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-ancora-muted md:text-lg">
                  A Âncora reúne práticas curtas para observar emoções, reduzir a tensão e encontrar
                  apoio com mais clareza.
                </p>
              </div>

              <div className="border-l-4 border-ancora-coral bg-ancora-fundo p-5">
                <div className="mb-4 flex items-center justify-center gap-2 text-ancora-escuro md:justify-start">
                  <Wind size={20} aria-hidden="true" />
                  <p className="font-display font-bold">Comece pelo corpo</p>
                </div>
                <p className="mb-5 text-sm leading-6 text-ancora-muted">
                  Faça uma sessão guiada de 3 minutos. Sem cadastro, sem cobrança, no seu ritmo.
                </p>
                <Button as={Link} to="/exercicios" className="w-full">
                  Respirar agora
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="checkin-title"
        className="mx-auto -mt-1 max-w-6xl px-4 py-10 sm:px-6 md:py-14"
      >
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="overflow-hidden">
            <div className="border-b border-ancora-escuro/10 p-5 sm:p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
                Check-in de 10 segundos
              </p>
              <h2 id="checkin-title" className="text-2xl font-bold text-ancora-escuro">
                Como você está, de verdade?
              </h2>
              <p className="mt-2 text-sm leading-6 text-ancora-muted">
                Escolha sem pensar demais. O registro fica somente neste navegador.
              </p>
            </div>

            {humorSalvo ? (
              <div
                aria-live="polite"
                className="flex min-h-36 items-center gap-4 bg-ancora-verde/20 p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ancora-escuro text-white">
                  <Check size={23} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-bold text-ancora-escuro">
                    Check-in registrado: {humorSalvo.label.toLowerCase()}.
                  </p>
                  <Link
                    to="/diario"
                    className="mt-1 inline-block text-sm font-semibold text-ancora-escuro underline underline-offset-4"
                  >
                    Adicionar uma nota no diário
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-5 divide-x divide-ancora-escuro/10">
                {HUMORES.map((humor) => (
                  <button
                    key={humor.valor}
                    type="button"
                    onClick={() => registrarHumor(humor)}
                    aria-label={`Registrar humor: ${humor.label}`}
                    className="flex min-h-32 min-w-0 flex-col items-center justify-center gap-2 overflow-hidden px-1 py-4 transition-colors hover:bg-ancora-verde/20 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ancora-coral"
                  >
                    <span className="text-2xl sm:text-3xl" aria-hidden="true">
                      {humor.emoji}
                    </span>
                    <span className="max-w-full text-center text-[9px] font-bold leading-tight text-ancora-muted sm:max-w-16 sm:text-xs">
                      {humor.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </Card>

          <aside className="relative overflow-hidden bg-ancora-escuro p-6 text-white sm:p-8">
            <Sparkles
              className="absolute -right-5 -top-5 text-white/10"
              size={110}
              aria-hidden="true"
            />
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-ancora-verde">
              Para guardar hoje
            </p>
            <blockquote className="relative font-display text-2xl font-semibold leading-snug text-balance">
              “{frase.texto}”
            </blockquote>
            <cite className="mt-5 block text-sm not-italic text-white/55">— {frase.autor}</cite>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="caminhos-title"
        className="border-y border-ancora-escuro/10 bg-ancora-papel"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
              Encontre seu próximo passo
            </p>
            <h2 id="caminhos-title" className="text-3xl font-bold text-ancora-escuro md:text-4xl">
              Cuidado que cabe no dia real.
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden border border-ancora-escuro/10 bg-ancora-escuro/10 md:grid-cols-3">
            {CAMINHOS.map(({ to, Icon, eyebrow, titulo, desc }, index) => (
              <Link
                key={to}
                to={to}
                className="group bg-ancora-papel p-6 transition-colors hover:bg-ancora-verde/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ancora-coral"
              >
                <div className="mb-8 flex items-start justify-between">
                  <Icon size={23} className="text-ancora-escuro" aria-hidden="true" />
                  <span className="font-display text-xs font-bold text-ancora-muted">
                    0{index + 1}
                  </span>
                </div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ancora-coral">
                  {eyebrow}
                </p>
                <h3 className="text-xl font-bold text-ancora-escuro">{titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-ancora-muted">{desc}</p>
                <span className="mt-6 flex items-center gap-2 text-sm font-bold text-ancora-escuro">
                  Explorar
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 border-l-4 border-ancora-coral bg-[#F1DDD4] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-ancora-escuro">
              Em sofrimento intenso ou risco imediato?
            </p>
            <p className="mt-1 text-sm leading-6 text-ancora-muted">
              Você merece apoio humano agora. O CVV atende pelo 188, gratuitamente, 24 horas por
              dia.
            </p>
          </div>
          <Button as="a" href="tel:188" variant="outline" className="shrink-0">
            Ligar para 188
          </Button>
        </div>
      </section>
    </div>
  );
}
