import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, Clock, Phone, SmilePlus, TrendingUp, Wind } from "lucide-react";
import Card from "../components/ui/Card";
import { useRecords, DataNotice } from "../data/records";
import { RequireAuth } from "@/features/auth/access";

const HUMORES = {
  5: { emoji: "😄", label: "Muito bem" },
  4: { emoji: "🙂", label: "Bem" },
  3: { emoji: "😐", label: "Neutro" },
  2: { emoji: "😔", label: "Mal" },
  1: { emoji: "😢", label: "Muito mal" },
};


function ultimosSeteDias(registros) {
  return Array.from({ length: 7 }, (_, indice) => {
    const data = new Date();
    data.setHours(0, 0, 0, 0);
    data.setDate(data.getDate() - (6 - indice));
    const proximoDia = new Date(data);
    proximoDia.setDate(proximoDia.getDate() + 1);

    const itens = registros.filter((registro) => {
      const momento = new Date(registro.data);
      return momento >= data && momento < proximoDia;
    });
    const media = itens.length
      ? itens.reduce((total, registro) => total + registro.humor.valor, 0) / itens.length
      : 0;

    return {
      label: new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(data).replace(".", ""),
      media,
      quantidade: itens.length,
    };
  });
}

export default function Perfil() {
  return <RequireAuth><PerfilConteudo /></RequireAuth>;
}

function PerfilConteudo() {
  const diario = useRecords("diario");
  const sessoes = useRecords("sessao");
  const favoritos = useRecords("favorito");
  const dados = {
    diario: diario.records,
    sessoes: sessoes.records.length,
    minutos: sessoes.records.reduce((t, r) => t + (Number(r.minutos) || 0), 0),
    favoritos: favoritos.records.length,
  };

  const mediaHumor = dados.diario.length
    ? Math.round(
        dados.diario.reduce((total, registro) => total + registro.humor.valor, 0) /
          dados.diario.length,
      )
    : null;
  const humor = mediaHumor ? HUMORES[mediaHumor] : null;
  const semana = useMemo(() => ultimosSeteDias(diario.records), [diario.records]);
  const diasComRegistro = semana.filter((dia) => dia.quantidade > 0).length;

  const metricas = [
    {
      Icon: SmilePlus,
      valor: dados.diario.length,
      label: "check-ins",
      detalhe: "registros emocionais",
    },
    {
      Icon: Wind,
      valor: dados.sessoes,
      label: "sessões",
      detalhe: `${dados.minutos} min respirados`,
    },
    { Icon: Bookmark, valor: dados.favoritos, label: "salvos", detalhe: "leituras favoritas" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
          Olhar sem cobrança
        </p>
        <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
          Sua jornada
        </h1>
        <p className="mt-3 text-base leading-7 text-ancora-muted">
          Progresso aqui significa perceber, pausar e procurar cuidado quando necessário.
        </p>
      </div>

      <DataNotice state={diario} />
      <div className="grid gap-px overflow-hidden border border-ancora-escuro/10 bg-ancora-escuro/10 sm:grid-cols-3">
        {metricas.map(({ Icon, valor, label, detalhe }) => (
          <div key={label} className="bg-ancora-papel p-5 sm:p-6">
            <Icon size={20} className="mb-6 text-ancora-coral" aria-hidden="true" />
            <p className="font-display text-3xl font-bold tabular-nums text-ancora-escuro">
              {valor} <span className="text-base font-semibold text-ancora-muted">{label}</span>
            </p>
            <p className="mt-1 text-xs text-ancora-muted">{detalhe}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <Card className="p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={19} className="text-ancora-coral" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-ancora-escuro">
                  Últimos 7 dias
                </h2>
              </div>
              <p className="mt-1 text-sm text-ancora-muted">
                {diasComRegistro
                  ? `${diasComRegistro} dia${diasComRegistro > 1 ? "s" : ""} com check-in`
                  : "Nenhum check-in nesta semana"}
              </p>
            </div>
            {humor && (
              <div className="flex items-center gap-2 bg-ancora-verde/20 px-3 py-2">
                <span aria-hidden="true">{humor.emoji}</span>
                <span className="text-xs font-bold text-ancora-escuro">Média: {humor.label}</span>
              </div>
            )}
          </div>

          <div
            className="mt-8 grid h-48 grid-cols-7 items-end gap-2 sm:gap-3"
            role="img"
            aria-label="Gráfico do humor nos últimos 7 dias"
          >
            {semana.map((dia) => (
              <div key={dia.label} className="flex h-full flex-col items-center justify-end gap-2">
                <div className="flex h-full w-full items-end bg-ancora-fundo">
                  <div
                    className={`w-full transition-[height] ${dia.media ? "bg-ancora-verde" : "bg-transparent"}`}
                    style={{ height: dia.media ? `${Math.max(18, dia.media * 20)}%` : "0%" }}
                    title={dia.media ? `Humor médio: ${dia.media.toFixed(1)}` : "Sem registro"}
                  />
                </div>
                <span className="text-[10px] font-bold uppercase text-ancora-muted sm:text-xs">
                  {dia.label}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <aside className="space-y-4">
          <div className="bg-ancora-escuro p-5 text-white">
            <Clock size={20} className="text-ancora-verde" aria-hidden="true" />
            <p className="mt-5 font-display text-xl font-bold">
              {dados.minutos > 0 ? `${dados.minutos} minutos de pausa` : "Sua primeira pausa"}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              {dados.minutos > 0
                ? "Cada minuto dedicado à respiração já é uma mudança de ritmo."
                : "Uma sessão curta já começa a construir seu histórico."}
            </p>
            <Link
              to="/exercicios"
              className="mt-5 inline-block text-sm font-bold text-ancora-verde underline underline-offset-4"
            >
              Abrir respiração guiada
            </Link>
          </div>

          <Card className="border-[#E8B8AA] bg-[#F8E9E3] p-5">
            <Phone size={19} className="text-red-700" aria-hidden="true" />
            <p className="mt-3 font-display font-bold text-red-900">Precisa de apoio agora?</p>
            <p className="mt-1 text-sm leading-6 text-red-900/70">
              O CVV atende gratuitamente, com sigilo, 24 horas.
            </p>
            <a
              href="tel:188"
              className="mt-3 inline-block text-sm font-bold text-red-800 underline underline-offset-4"
            >
              Ligar para 188
            </a>
          </Card>
        </aside>
      </div>

      <p className="mt-8 text-center text-xs leading-5 text-ancora-muted">
        Os dados ficam armazenados somente neste navegador. A Âncora não substitui acompanhamento
        profissional.
      </p>
    </div>
  );
}
