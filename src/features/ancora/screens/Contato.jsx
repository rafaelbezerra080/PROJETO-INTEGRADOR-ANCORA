import { useState } from "react";
import {
  ExternalLink,
  HeartHandshake,
  Hospital,
  MessageCircleHeart,
  Phone,
  Siren,
} from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const RECURSOS = [
  {
    Icon: MessageCircleHeart,
    nome: "CVV — Centro de Valorização da Vida",
    contato: "Apoio emocional gratuito e sigiloso, 24 horas.",
    acao: "Ligar para 188",
    link: "tel:188",
  },
  {
    Icon: Hospital,
    nome: "CAPS e Unidade Básica de Saúde",
    contato: "Procure a rede pública do seu município para acolhimento e acompanhamento.",
    acao: "Ver orientação oficial",
    link: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/suicidio-prevencao",
  },
];

export default function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });
  const [enviado, setEnviado] = useState(false);

  function handleChange(event) {
    setForm((atual) => ({ ...atual, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setEnviado(true);
    setForm({ nome: "", email: "", mensagem: "" });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
          Você não precisa atravessar isso sozinho
        </p>
        <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
          Apoio e contato
        </h1>
        <p className="mt-3 text-base leading-7 text-ancora-muted">
          Encontre uma pessoa ou serviço agora. Em risco imediato, priorize atendimento de
          emergência.
        </p>
      </div>

      <section
        aria-labelledby="emergencia-title"
        className="mb-8 grid gap-px overflow-hidden bg-red-950 sm:grid-cols-[1fr_auto]"
      >
        <div className="p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-red-200">
            <Siren size={20} aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.16em]">Risco imediato</p>
          </div>
          <h2 id="emergencia-title" className="mt-3 font-display text-2xl font-bold">
            Se você ou outra pessoa pode se machucar, ligue para o SAMU.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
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

      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section aria-labelledby="recursos-title">
          <h2 id="recursos-title" className="font-display text-2xl font-bold text-ancora-escuro">
            Onde buscar ajuda
          </h2>
          <div className="mt-4 space-y-4">
            {RECURSOS.map(({ Icon, nome, contato, acao, link }) => {
              const externo = link.startsWith("http");
              return (
                <Card key={nome} className="p-5">
                  <Icon size={21} className="text-ancora-coral" aria-hidden="true" />
                  <h3 className="mt-4 font-display font-bold text-ancora-escuro">{nome}</h3>
                  <p className="mt-2 text-sm leading-6 text-ancora-muted">{contato}</p>
                  <a
                    href={link}
                    target={externo ? "_blank" : undefined}
                    rel={externo ? "noreferrer" : undefined}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ancora-escuro underline decoration-ancora-coral decoration-2 underline-offset-4"
                  >
                    {acao}
                    {externo ? <ExternalLink size={14} aria-hidden="true" /> : null}
                  </a>
                </Card>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="contato-title">
          <Card className="p-5 sm:p-7">
            <HeartHandshake size={24} className="text-ancora-coral" aria-hidden="true" />
            <h2
              id="contato-title"
              className="mt-4 font-display text-2xl font-bold text-ancora-escuro"
            >
              Fale sobre o projeto
            </h2>
            <p className="mt-2 text-sm leading-6 text-ancora-muted">
              Este formulário demonstra o fluxo da plataforma acadêmica. Ele não envia a mensagem
              para um serviço de saúde e não deve ser usado em emergências.
            </p>

            {enviado ? (
              <div
                aria-live="polite"
                className="mt-6 border-l-4 border-ancora-verde bg-ancora-verde/20 p-5"
              >
                <p className="font-display font-bold text-ancora-escuro">Demonstração concluída.</p>
                <p className="mt-1 text-sm text-ancora-muted">
                  Nenhum dado foi transmitido ou armazenado.
                </p>
                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="mt-4 min-h-11 text-sm font-bold text-ancora-escuro underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                >
                  Preencher novamente
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="nome"
                    className="mb-1.5 block text-sm font-semibold text-ancora-escuro"
                  >
                    Nome
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.nome}
                    onChange={handleChange}
                    placeholder="Ex.: Ana Silva"
                    className="min-h-12 w-full rounded-xl border border-ancora-escuro/15 bg-ancora-fundo px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-semibold text-ancora-escuro"
                  >
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Ex.: ana@email.com"
                    className="min-h-12 w-full rounded-xl border border-ancora-escuro/15 bg-ancora-fundo px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between gap-3">
                    <label
                      htmlFor="mensagem"
                      className="block text-sm font-semibold text-ancora-escuro"
                    >
                      Mensagem
                    </label>
                    <span className="text-xs tabular-nums text-ancora-muted">
                      {form.mensagem.length}/500
                    </span>
                  </div>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={5}
                    maxLength={500}
                    value={form.mensagem}
                    onChange={handleChange}
                    placeholder="Conte o que gostaria de compartilhar…"
                    className="w-full resize-none rounded-xl border border-ancora-escuro/15 bg-ancora-fundo px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Simular envio
                </Button>
              </form>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}
