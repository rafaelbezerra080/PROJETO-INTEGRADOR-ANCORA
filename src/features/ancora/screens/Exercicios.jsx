import { useState, useEffect, useRef } from "react";
import { Check, Play, Square, Clock, Volume2, VolumeX } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useRecords } from "../data/records";

const OPCOES_TEMPO = [
  { label: "3 min", segundos: 180 },
  { label: "5 min", segundos: 300 },
  { label: "10 min", segundos: 600 },
];

// Fases da respiração: Inspire → Segure → Expire
const FASES = [
  { nome: "Inspire", duracao: 4, animClass: "animate-breathe-in" },
  { nome: "Segure", duracao: 4, animClass: "animate-breathe-hold" },
  { nome: "Expire", duracao: 4, animClass: "animate-breathe-out" },
];

function fmt(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export default function Exercicios() {
  const sessoesConta = useRecords("sessao");
  const salvarSessaoRef = useRef(sessoesConta.save);
  salvarSessaoRef.current = sessoesConta.save;
  const [tempoIdx, setTempoIdx] = useState(0);
  const [ativo, setAtivo] = useState(false);
  const [faseIdx, setFaseIdx] = useState(0);
  const [contadorFase, setContadorFase] = useState(FASES[0].duracao);
  const [segundosRestantes, setSegundosRestantes] = useState(OPCOES_TEMPO[0].segundos);
  const [concluido, setConcluido] = useState(false);
  const [somAtivo, setSomAtivo] = useState(false);
  const [erroAudio, setErroAudio] = useState("");
  const timerRef = useRef(null);
  const sessaoRegistradaRef = useRef(false);
  const audioContextRef = useRef(null);
  const noiseSourceRef = useRef(null);
  const gainNodeRef = useRef(null);

  function pararRuido({ imediato = false } = {}) {
    const context = audioContextRef.current;
    const source = noiseSourceRef.current;
    const gain = gainNodeRef.current;

    noiseSourceRef.current = null;
    gainNodeRef.current = null;
    audioContextRef.current = null;

    if (!context || !source) return;

    try {
      const agora = context.currentTime;
      const fim = imediato ? agora : agora + 0.2;
      gain?.gain.cancelScheduledValues(agora);
      gain?.gain.setValueAtTime(gain.gain.value, agora);
      gain?.gain.linearRampToValueAtTime(0.0001, fim);
      source.stop(fim);
      window.setTimeout(() => context.close().catch(() => {}), imediato ? 0 : 250);
    } catch {
      context.close().catch(() => {});
    }
  }

  function iniciarRuido() {
    if (noiseSourceRef.current) return true;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      setErroAudio("Seu navegador não oferece suporte ao som relaxante.");
      setSomAtivo(false);
      return false;
    }

    try {
      const context = new AudioContext();
      const duracaoBuffer = 2;
      const buffer = context.createBuffer(
        1,
        context.sampleRate * duracaoBuffer,
        context.sampleRate,
      );
      const dados = buffer.getChannelData(0);
      let ultimaAmostra = 0;

      for (let i = 0; i < dados.length; i += 1) {
        const branco = Math.random() * 2 - 1;
        ultimaAmostra = (ultimaAmostra + 0.02 * branco) / 1.02;
        dados[i] = ultimaAmostra * 3.5;
      }

      const source = context.createBufferSource();
      const filtro = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;

      const agora = context.currentTime;
      filtro.type = "lowpass";
      filtro.frequency.setValueAtTime(900, agora);
      filtro.Q.setValueAtTime(0.35, agora);
      gain.gain.setValueAtTime(0.0001, agora);
      gain.gain.linearRampToValueAtTime(0.055, agora + 1.2);

      source.connect(filtro);
      filtro.connect(gain);
      gain.connect(context.destination);
      source.start();

      audioContextRef.current = context;
      noiseSourceRef.current = source;
      gainNodeRef.current = gain;
      if (context.state === "suspended") {
        context.resume().catch(() => {});
      }
      setErroAudio("");
      return true;
    } catch {
      setErroAudio(
        "Não foi possível iniciar o som relaxante. Verifique a permissão de áudio do navegador.",
      );
      setSomAtivo(false);
      pararRuido({ imediato: true });
      return false;
    }
  }

  // Reset ao trocar tempo (apenas se não estiver ativo)
  useEffect(() => {
    if (!ativo) {
      setSegundosRestantes(OPCOES_TEMPO[tempoIdx].segundos);
      setFaseIdx(0);
      setContadorFase(FASES[0].duracao);
      setConcluido(false);
    }
  }, [tempoIdx]);

  useEffect(() => {
    if (!ativo) return;

    timerRef.current = setInterval(() => {
      setSegundosRestantes((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          pararRuido();
          setSomAtivo(false);
          setAtivo(false);
          setConcluido(true);
          if (!sessaoRegistradaRef.current) {
            const agora = new Date();
            salvarSessaoRef.current(agora.getTime(), { data: agora.toISOString(), minutos: Math.round(OPCOES_TEMPO[tempoIdx].segundos / 60) }).catch(() => {});
            sessaoRegistradaRef.current = true;
          }
          return 0;
        }
        return prev - 1;
      });

      setContadorFase((prev) => {
        if (prev <= 1) {
          setFaseIdx((i) => {
            const proximo = (i + 1) % FASES.length;
            setContadorFase(FASES[proximo].duracao);
            return proximo;
          });
          return FASES[faseIdx].duracao;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [ativo, faseIdx]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      pararRuido({ imediato: true });
    };
  }, []);

  function iniciar() {
    sessaoRegistradaRef.current = false;
    setConcluido(false);
    setFaseIdx(0);
    setContadorFase(FASES[0].duracao);
    setSegundosRestantes(OPCOES_TEMPO[tempoIdx].segundos);
    if (somAtivo) iniciarRuido();
    setAtivo(true);
  }

  function parar() {
    clearInterval(timerRef.current);
    pararRuido();
    setSomAtivo(false);
    setAtivo(false);
    setFaseIdx(0);
    setContadorFase(FASES[0].duracao);
    setSegundosRestantes(OPCOES_TEMPO[tempoIdx].segundos);
  }

  function alternarSom() {
    if (somAtivo) {
      pararRuido();
      setSomAtivo(false);
      return;
    }

    setSomAtivo(true);
    setErroAudio("");
    iniciarRuido();
  }

  const fase = FASES[faseIdx];
  const progresso = 1 - segundosRestantes / OPCOES_TEMPO[tempoIdx].segundos;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
          Pausa guiada
        </p>
        <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
          Respiração 4–4–4
        </h1>
        <p className="mt-3 text-base leading-7 text-ancora-muted">
          Inspire, sustente e expire no mesmo ritmo. Pare se sentir tontura ou desconforto.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_18rem]">
        <Card className="p-5 sm:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2" aria-label="Duração da sessão">
              {OPCOES_TEMPO.map(({ label }, i) => (
                <button
                  key={label}
                  type="button"
                  disabled={ativo}
                  onClick={() => setTempoIdx(i)}
                  aria-pressed={tempoIdx === i}
                  className={`min-h-11 rounded-lg px-4 text-sm font-display font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral disabled:opacity-50 ${
                    tempoIdx === i
                      ? "bg-ancora-escuro text-white"
                      : "border border-ancora-escuro/15 bg-ancora-fundo text-ancora-muted hover:border-ancora-escuro/40"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={alternarSom}
              aria-pressed={somAtivo}
              aria-describedby="descricao-som"
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-ancora-muted transition-colors hover:bg-ancora-escuro/5 hover:text-ancora-escuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
            >
              {somAtivo ? (
                <Volume2 size={18} aria-hidden="true" />
              ) : (
                <VolumeX size={18} aria-hidden="true" />
              )}
              Som relaxante {somAtivo ? "ativo" : "desativado"}
            </button>
          </div>
          <p id="descricao-som" className="sr-only">
            O som ambiente grave começa imediatamente em volume baixo e desliga ao encerrar a
            sessão.
          </p>
          <p
            aria-live="polite"
            className={`-mt-5 mb-5 text-right text-xs ${erroAudio ? "text-red-700" : "text-ancora-muted"}`}
          >
            {erroAudio || (somAtivo ? "Som relaxante em reprodução." : "Som ambiente opcional.")}
          </p>

          <div className="flex flex-col items-center py-4">
            <div className="relative flex items-center justify-center">
              <svg
                aria-hidden="true"
                className="absolute size-[250px] -rotate-90"
                viewBox="0 0 230 230"
              >
                <circle cx="115" cy="115" r="108" fill="none" stroke="#E5E0D5" strokeWidth="4" />
                <circle
                  cx="115"
                  cy="115"
                  r="108"
                  fill="none"
                  stroke="#E88873"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 108}`}
                  strokeDashoffset={`${2 * Math.PI * 108 * (1 - progresso)}`}
                  className="transition-[stroke-dashoffset] duration-1000"
                />
              </svg>

              <div
                className={`flex size-48 flex-col items-center justify-center rounded-full border border-ancora-escuro/10 transition-[transform,background-color] duration-1000 ${
                  ativo ? fase.animClass : ""
                } ${
                  ativo
                    ? faseIdx === 0
                      ? "bg-ancora-azul"
                      : faseIdx === 1
                        ? "bg-ancora-verde"
                        : "bg-[#DDE9E2]"
                    : "bg-ancora-fundo"
                }`}
              >
                <div aria-live="polite" className="text-center">
                  {concluido ? (
                    <>
                      <Check className="mx-auto text-ancora-escuro" size={30} aria-hidden="true" />
                      <p className="mt-2 font-display font-bold text-ancora-escuro">Concluída</p>
                    </>
                  ) : ativo ? (
                    <>
                      <p className="font-display text-xl font-bold text-ancora-escuro">
                        {fase.nome}
                      </p>
                      <p className="mt-1 font-body text-4xl font-light tabular-nums text-ancora-escuro/70">
                        {contadorFase}
                      </p>
                    </>
                  ) : (
                    <p className="font-display text-base font-semibold text-ancora-muted">
                      Quando estiver pronto
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 min-h-12 text-center">
              {ativo && (
                <div className="flex items-center gap-1.5 text-ancora-muted">
                  <Clock size={14} aria-hidden="true" />
                  <span className="text-sm tabular-nums">{fmt(segundosRestantes)} restantes</span>
                </div>
              )}
              {concluido && (
                <p className="text-sm text-ancora-muted">Seu progresso foi atualizado.</p>
              )}
            </div>

            <div className="mt-3 w-full max-w-sm">
              {ativo ? (
                <Button variant="outline" size="lg" onClick={parar} className="w-full">
                  <Square size={16} aria-hidden="true" />
                  Encerrar sessão
                </Button>
              ) : (
                <Button size="lg" onClick={iniciar} className="w-full">
                  <Play size={16} aria-hidden="true" />
                  {concluido ? "Fazer outra sessão" : "Iniciar sessão"}
                </Button>
              )}
            </div>
          </div>
        </Card>

        <aside className="space-y-4">
          <div className="bg-ancora-escuro p-5 text-white">
            <p className="font-display text-lg font-bold">Como funciona</p>
            <ol className="mt-5 space-y-5">
              {FASES.map(({ nome, duracao }, index) => (
                <li key={nome} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center border border-white/25 text-xs font-bold text-ancora-verde">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">
                      {nome} por {duracao} segundos
                    </p>
                    <p className="mt-1 text-xs leading-5 text-white/55">
                      {index === 0 && "Puxe o ar pelo nariz sem forçar."}
                      {index === 1 && "Mantenha o corpo relaxado."}
                      {index === 2 && "Solte o ar devagar pela boca."}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Card className="p-5">
            <p className="font-display font-bold text-ancora-escuro">Antes de começar</p>
            <p className="mt-2 text-sm leading-6 text-ancora-muted">
              Sente-se com apoio para as costas. Não é preciso inspirar ao máximo; conforto importa
              mais que intensidade.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
