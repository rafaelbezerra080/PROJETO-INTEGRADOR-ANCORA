import { useMemo, useState } from "react";
import { CalendarDays, Check, LockKeyhole, Trash2 } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useRecords, DataNotice } from "../data/records";
import { RequireAuth } from "@/features/auth/access";

const HUMORES = [
  {
    emoji: "😄",
    label: "Muito bem",
    valor: 5,
    cor: "bg-green-100 border-green-400 text-green-800",
  },
  {
    emoji: "🙂",
    label: "Bem",
    valor: 4,
    cor: "bg-ancora-verde/30 border-ancora-verde text-ancora-escuro",
  },
  {
    emoji: "😐",
    label: "Neutro",
    valor: 3,
    cor: "bg-yellow-100 border-yellow-400 text-yellow-800",
  },
  { emoji: "😔", label: "Mal", valor: 2, cor: "bg-orange-100 border-orange-400 text-orange-800" },
  { emoji: "😢", label: "Muito mal", valor: 1, cor: "bg-red-100 border-red-400 text-red-800" },
];

const formatadorData = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export default function Diario() {
  return <RequireAuth><DiarioConteudo /></RequireAuth>;
}

function DiarioConteudo() {
  const dados = useRecords("diario");
  const historico = dados.records;
  const [humorSelecionado, setHumorSelecionado] = useState(null);
  const [nota, setNota] = useState("");
  const [salvo, setSalvo] = useState(false);
  const [exclusaoPendente, setExclusaoPendente] = useState(null);


  const resumo = useMemo(() => {
    if (!historico.length) return null;

    const seteDiasAtras = Date.now() - 7 * 86400000;
    const recentes = historico.filter(
      (registro) => new Date(registro.data).getTime() >= seteDiasAtras,
    );
    const base = recentes.length ? recentes : historico.slice(0, 7);
    const media = Math.round(
      base.reduce((total, registro) => total + registro.humor.valor, 0) / base.length,
    );

    return {
      humor: HUMORES.find((item) => item.valor === media),
      quantidade: recentes.length,
    };
  }, [historico]);

  async function salvar() {
    if (!humorSelecionado || dados.saving) return;

    const registro = {
      id: Date.now(),
      humor: humorSelecionado,
      nota: nota.trim(),
      data: new Date().toISOString(),
    };
    try { await dados.save(registro.id, registro); } catch { return; }
    setHumorSelecionado(null);
    setNota("");
    setSalvo(true);
    window.setTimeout(() => setSalvo(false), 2500);
  }

  async function excluir(id) {
    try { await dados.remove(id); } catch { /* aviso exibido */ }
    setExclusaoPendente(null);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
            Perceber antes de reagir
          </p>
          <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
            Diário emocional
          </h1>
          <p className="mt-3 text-base leading-7 text-ancora-muted">
            Um registro curto pode ajudar você a reconhecer padrões com mais gentileza.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-ancora-muted">
          <LockKeyhole size={15} aria-hidden="true" />
          Salvo na sua conta
        </div>
      </div>

      <DataNotice state={dados} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <Card className="p-5 sm:p-7">
          <h2 className="font-display text-xl font-bold text-ancora-escuro">
            Como você está agora?
          </h2>
          <p className="mt-1 text-sm text-ancora-muted">
            Não existe resposta certa. Escolha a opção mais próxima.
          </p>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {HUMORES.map((humor) => (
              <button
                key={humor.valor}
                type="button"
                onClick={() => setHumorSelecionado(humor)}
                aria-pressed={humorSelecionado?.valor === humor.valor}
                aria-label={humor.label}
                className={`flex min-h-24 min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 px-1 transition-[background-color,border-color,transform] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral ${
                  humorSelecionado?.valor === humor.valor
                    ? humor.cor
                    : "border-transparent bg-ancora-fundo text-ancora-muted hover:border-ancora-escuro/20"
                }`}
              >
                <span className="text-2xl sm:text-3xl" aria-hidden="true">
                  {humor.emoji}
                </span>
                <span className="max-w-full text-center text-[8px] font-bold leading-tight sm:text-xs">
                  {humor.label}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3">
              <label
                htmlFor="nota"
                className="text-sm font-display font-semibold text-ancora-escuro"
              >
                O que influenciou esse momento?{" "}
                <span className="font-normal text-ancora-muted">(opcional)</span>
              </label>
              <span className="text-xs tabular-nums text-ancora-muted">{nota.length}/280</span>
            </div>
            <textarea
              id="nota"
              name="nota"
              rows={4}
              maxLength={280}
              value={nota}
              onChange={(event) => setNota(event.target.value)}
              placeholder="Ex.: dormi pouco, mas uma conversa me fez bem…"
              className="w-full resize-none rounded-xl border border-ancora-escuro/15 bg-ancora-fundo px-4 py-3 text-base text-ancora-texto placeholder:text-ancora-muted/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
            />
          </div>

          <Button onClick={salvar} disabled={!humorSelecionado} className="mt-4 w-full" size="lg">
            {salvo ? <Check size={17} aria-hidden="true" /> : null}
            {salvo ? "Registro salvo" : "Salvar no diário"}
          </Button>
          <p aria-live="polite" className="sr-only">
            {salvo ? "Registro salvo com sucesso." : ""}
          </p>
        </Card>

        <aside className="space-y-4">
          <div className="bg-ancora-escuro p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ancora-verde">
              Seu retrato recente
            </p>
            {resumo ? (
              <>
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-4xl" aria-hidden="true">
                    {resumo.humor.emoji}
                  </span>
                  <div>
                    <p className="font-display text-xl font-bold">{resumo.humor.label}</p>
                    <p className="text-xs text-white/55">humor médio dos registros recentes</p>
                  </div>
                </div>
                <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-6 text-white/65">
                  {resumo.quantidade > 0
                    ? `${resumo.quantidade} check-in${resumo.quantidade > 1 ? "s" : ""} nos últimos 7 dias.`
                    : "Seu histórico começa a formar um padrão."}
                </p>
              </>
            ) : (
              <p className="mt-4 text-sm leading-6 text-white/65">
                Faça o primeiro registro para começar a observar como seus dias variam.
              </p>
            )}
          </div>

          <Card className="p-5">
            <p className="font-display font-bold text-ancora-escuro">Uma pergunta para hoje</p>
            <p className="mt-2 text-sm leading-6 text-ancora-muted">
              “O que está sob meu controle nas próximas 2 horas?”
            </p>
          </Card>
        </aside>
      </div>

      <section aria-labelledby="historico-title" className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays size={18} className="text-ancora-coral" aria-hidden="true" />
          <h2 id="historico-title" className="font-display text-xl font-bold text-ancora-escuro">
            Histórico
          </h2>
          {historico.length > 0 && (
            <span className="ml-auto text-xs text-ancora-muted">
              {historico.length} registro{historico.length > 1 ? "s" : ""}
            </span>
          )}
        </div>

        {historico.length === 0 ? (
          <Card className="border-dashed p-8 text-center">
            <p className="font-display font-bold text-ancora-escuro">Seu diário começa aqui.</p>
            <p className="mt-2 text-sm text-ancora-muted">
              Os registros aparecerão em ordem, do mais recente ao mais antigo.
            </p>
          </Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {historico.map((registro) => (
              <Card key={registro.id} className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">
                      {registro.humor.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-ancora-escuro">
                        {registro.humor.label}
                      </p>
                      <time className="text-xs text-ancora-muted" dateTime={registro.data}>
                        {formatadorData.format(new Date(registro.data))}
                      </time>
                    </div>
                  </div>
                  {exclusaoPendente === registro.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => excluir(registro.id)}
                        className="min-h-10 rounded-lg bg-red-700 px-3 text-xs font-bold text-white hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setExclusaoPendente(null)}
                        className="min-h-10 rounded-lg px-2 text-xs font-bold text-ancora-muted hover:bg-ancora-escuro/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setExclusaoPendente(registro.id)}
                      className="grid size-11 shrink-0 place-items-center rounded-lg text-ancora-muted transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                      aria-label={`Excluir registro de ${registro.humor.label}`}
                    >
                      <Trash2 size={17} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {registro.nota && (
                  <p className="mt-3 break-words border-t border-ancora-escuro/10 pt-3 text-sm leading-6 text-ancora-muted">
                    {registro.nota}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
