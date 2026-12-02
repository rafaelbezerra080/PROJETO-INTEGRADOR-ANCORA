import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  Hospital,
  MessageCircleHeart,
  Phone,
  PhoneCall,
  Siren,
  Wind,
} from "lucide-react";
import Card from "../components/ui/Card";

const CANAIS_APOIO = [
  {
    Icon: MessageCircleHeart,
    etiqueta: "24h · Gratuito e sigiloso",
    nome: "CVV — Centro de Valorização da Vida",
    descricao:
      "Apoio emocional por telefone, chat ou e-mail para conversar com voluntários sem julgamentos.",
    acaoPrincipal: { label: "Ligar para 188", href: "tel:188" },
    acaoSecundaria: { label: "Abrir chat no cvv.org.br", href: "https://www.cvv.org.br" },
  },
  {
    Icon: Hospital,
    etiqueta: "Atendimento presencial · SUS",
    nome: "CAPS e Unidade Básica de Saúde",
    descricao:
      "Procure a UBS ou o CAPS do seu município para acolhimento e acompanhamento psicológico e psiquiátrico gratuito.",
    acaoPrincipal: {
      label: "Ver orientação oficial",
      href: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/suicidio-prevencao",
    },
  },
  {
    Icon: PhoneCall,
    etiqueta: "Informação oficial · SUS",
    nome: "Disque Saúde 136",
    descricao:
      "Canal gratuito do Ministério da Saúde para tirar dúvidas e localizar serviços de saúde mental próximos a você.",
    acaoPrincipal: { label: "Ligar para 136", href: "tel:136" },
  },
];

const PASSOS_AJUDA = [
  {
    numero: "01",
    titulo: "Você não precisa explicar tudo perfeitamente",
    texto:
      "Começar com uma frase simples como “não estou bem hoje, podemos conversar?” já é um passo suficiente.",
  },
  {
    numero: "02",
    titulo: "Escolha o canal que couber agora",
    texto:
      "Se falar por voz estiver difícil, use o chat do CVV ou envie uma mensagem curta para alguém de confiança.",
  },
  {
    numero: "03",
    titulo: "Busque um ambiente seguro",
    texto:
      "Aproxime-se de uma pessoa conhecida ou procure atendimento presencial em uma UBS, CAPS ou UPA se precisar de apoio imediato.",
  },
];

export default function Contato() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
          Você não precisa atravessar isso sozinho
        </p>
        <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
          Rede de apoio
        </h1>
        <p className="mt-3 text-base leading-7 text-ancora-muted">
          Encontre uma pessoa ou serviço gratuito agora. Em situação de risco imediato, priorize o
          atendimento de emergência.
        </p>
      </div>

      <section
        aria-labelledby="emergencia-title"
        className="mb-10 grid gap-px overflow-hidden rounded-2xl bg-red-950 shadow-[0_10px_30px_rgba(69,10,10,0.16)] sm:grid-cols-[1fr_auto]"
      >
        <div className="p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-red-200">
            <Siren size={20} aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.16em]">Risco imediato</p>
          </div>
          <h2 id="emergencia-title" className="mt-3 font-display text-2xl font-bold">
            Se você ou outra pessoa pode se machucar, ligue para o SAMU.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
            Também é possível ir a uma UPA, pronto-socorro ou hospital. Se puder, fique perto de
            alguém de confiança.
          </p>
        </div>
        <a
          href="tel:192"
          className="flex min-h-24 items-center justify-center gap-3 bg-red-800 px-8 font-display text-xl font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          <Phone size={22} aria-hidden="true" />
          SAMU 192
        </a>
      </section>

      <section aria-labelledby="recursos-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ancora-coral">
              Canais gratuitos
            </p>
            <h2
              id="recursos-title"
              className="mt-1 font-display text-2xl font-bold text-ancora-escuro"
            >
              Onde buscar ajuda
            </h2>
          </div>
          <p className="text-sm text-ancora-muted">
            Serviços públicos e gratuitos disponíveis em todo o Brasil.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CANAIS_APOIO.map(({ Icon, etiqueta, nome, descricao, acaoPrincipal, acaoSecundaria }) => {
            const principalExterno = acaoPrincipal.href.startsWith("http");
            return (
              <Card key={nome} className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ancora-coral/15 text-ancora-coral">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-right text-[11px] font-bold uppercase tracking-[0.12em] text-ancora-muted">
                    {etiqueta}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ancora-escuro">
                  {nome}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-ancora-muted">{descricao}</p>

                <div className="mt-5 flex flex-col gap-2 border-t border-ancora-linha/70 pt-4">
                  <a
                    href={acaoPrincipal.href}
                    target={principalExterno ? "_blank" : undefined}
                    rel={principalExterno ? "noreferrer" : undefined}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ancora-escuro px-4 text-sm font-display font-bold text-white transition-colors hover:bg-[#20545a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral focus-visible:ring-offset-2"
                  >
                    {acaoPrincipal.label}
                    {principalExterno ? <ExternalLink size={14} aria-hidden="true" /> : null}
                  </a>
                  {acaoSecundaria ? (
                    <a
                      href={acaoSecundaria.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 text-sm font-bold text-ancora-escuro underline decoration-ancora-coral decoration-2 underline-offset-4 transition-colors hover:text-ancora-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                    >
                      {acaoSecundaria.label}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section aria-labelledby="passos-title">
          <Card className="h-full bg-ancora-papel p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-ancora-coral">
              <HeartHandshake size={20} aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.16em]">Um passo de cada vez</p>
            </div>
            <h2
              id="passos-title"
              className="mt-3 font-display text-2xl font-bold text-ancora-escuro"
            >
              Como pedir ajuda quando está difícil
            </h2>

            <ol className="mt-6 space-y-5">
              {PASSOS_AJUDA.map(({ numero, titulo, texto }) => (
                <li key={numero} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ancora-verde/40 font-display text-xs font-bold text-ancora-escuro">
                    {numero}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ancora-escuro">
                      {titulo}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ancora-muted">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </section>

        <section
          aria-labelledby="pausa-title"
          className="flex flex-col justify-between rounded-2xl bg-ancora-escuro p-6 text-white sm:p-7"
        >
          <div>
            <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-ancora-verde">
              <Wind size={22} aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-ancora-verde">
              Enquanto decide o próximo passo
            </p>
            <h2 id="pausa-title" className="mt-2 font-display text-2xl font-bold leading-snug">
              Que tal uma pausa guiada para desacelerar?
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Exercícios breves de respiração e aterramento podem ajudar a reduzir a tensão física
              enquanto você se organiza para conversar com alguém.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/exercicios"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ancora-verde px-5 font-display text-sm font-bold text-ancora-escuro transition-colors hover:bg-[#b9d6c3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
              >
                Ir para exercícios guiados
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/conteudos"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
              >
                Explorar biblioteca de apoio
              </Link>
            </div>
          </div>

          <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-5 text-white/55">
            O Âncora é uma plataforma educativa de apoio ao bem-estar e não substitui acompanhamento
            médico ou psicológico profissional.
          </p>
        </section>
      </div>
    </div>
  );
}
