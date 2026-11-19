import { useEffect, useRef, useState } from "react";
import { useSearch, useNavigate } from "@tanstack/react-router";
import { Bookmark, Clock, PlayCircle, Search, Video, X } from "lucide-react";
import Card from "../components/ui/Card";
import { useRecords } from "../data/records";
import { useRequireLogin, LoginNotice } from "@/features/auth/access";

const CATEGORIAS = ["Todos", "Ansiedade", "Estresse", "Autocuidado", "Depressão", "Mitos"];

const COR_BADGE = {
  Ansiedade: "bg-[#DCEAF3] text-[#244F69]",
  Estresse: "bg-[#F9DFC7] text-[#7A3E16]",
  Autocuidado: "bg-[#DCECDF] text-[#28513A]",
  Depressão: "bg-[#D8ECE8] text-[#225853]",
  Mitos: "bg-[#F5E9AC] text-[#66530D]",
};

const COR_CARD = {
  Ansiedade: "border-[#B9CEDB] bg-[#F3F8FB]",
  Estresse: "border-[#E9C6A4] bg-[#FFF7EF]",
  Autocuidado: "border-[#B9D1C1] bg-[#F3F8F4]",
  Depressão: "border-[#A9CDC7] bg-[#F0F8F6]",
  Mitos: "border-[#E4D28A] bg-[#FFFAE8]",
};

// Substitua os youtubeId abaixo pelos IDs dos vídeos próprios do canal da Âncora.
const ARTIGOS = [
  {
    id: 1,
    categoria: "Ansiedade",
    titulo: "O que é ansiedade?",
    tempo: 4,
    resumo:
      "Ansiedade é uma resposta natural do organismo a situações de ameaça. Entenda quando ela se torna um problema.",
    video: {
      youtubeId: "55VvTG-zC0w",
      titulo: "O que é ansiedade? Sintomas, diagnóstico e tratamento",
      duracao: "Vídeo complementar",
    },
    texto: `A ansiedade é uma emoção humana natural que todos experimentamos em algum momento. Ela é parte do nosso sistema de defesa e nos prepara para enfrentar desafios.\n\nNo entanto, quando a ansiedade é intensa, frequente e passa a interferir na vida cotidiana — no trabalho, nos relacionamentos e no sono — ela pode se tornar um transtorno de ansiedade, que é o tipo de problema de saúde mental mais comum no mundo.\n\nSintomas comuns incluem: tensão muscular, aceleração dos batimentos cardíacos, pensamentos acelerados, dificuldade de concentração e sensação de perigo iminente.`,
    dicas: [
      "Pratique respiração diafragmática: inspire por 4s, segure por 4s, expire por 4s.",
      "Reduza o consumo de cafeína, que amplifica sintomas de ansiedade.",
      "Identifique os gatilhos: escreva quando a ansiedade aparece e o que estava acontecendo.",
      "Busca ajuda profissional se os sintomas persistirem por mais de 2 semanas.",
    ],
  },
  {
    id: 2,
    categoria: "Estresse",
    titulo: "Estresse crônico: sinais de alerta",
    tempo: 5,
    resumo:
      "Entenda a diferença entre estresse agudo e crônico, e por que ignorá-lo pode ser perigoso.",
    video: {
      youtubeId: "V1_76mgWbkA",
      titulo: "Como o estresse afeta o corpo e a mente",
      duracao: "Vídeo complementar",
    },
    texto: `O estresse é uma resposta fisiológica e psicológica a demandas externas. Em doses controladas, ele pode ser positivo — nos motiva e nos mantém alertas. O problema surge quando ele se torna crônico.\n\nO estresse crônico ocorre quando o organismo permanece em estado de alerta por longos períodos, sem que haja tempo adequado de recuperação. Isso afeta o sistema imunológico, cardiovascular, digestivo e mental.`,
    dicas: [
      "Estabeleça limites claros entre trabalho e descanso.",
      "Inclua atividade física regular — mesmo uma caminhada diária de 20 minutos ajuda.",
      "Pratique técnicas de relaxamento como meditação ou yoga.",
      "Priorize o sono: 7 a 9 horas por noite são essenciais para a recuperação.",
    ],
  },
  {
    id: 3,
    categoria: "Autocuidado",
    titulo: "O que é autocuidado de verdade?",
    tempo: 3,
    resumo:
      "Autocuidado vai além de banhos relaxantes. Descubra o que realmente significa cuidar de si.",
    video: {
      youtubeId: "EIwi2QPNg0g",
      titulo: "Autocuidado emocional em passos possíveis",
      duracao: "Vídeo complementar",
    },
    texto: `Autocuidado é o conjunto de práticas intencionais que você adota para preservar e melhorar sua saúde física, emocional e mental. Não é luxo — é necessidade.\n\nO conceito foi popularizado mas também distorcido: autocuidado não é apenas um banho com sal grosso ou uma máscara facial. É também dizer não quando necessário, estabelecer limites saudáveis, buscar ajuda profissional e priorizar o sono.`,
    dicas: [
      "Durma em horários regulares — a consistência é mais importante que a duração.",
      "Mova seu corpo diariamente, mesmo que por 10 minutos.",
      "Alimente-se com atenção: o que você come afeta diretamente seu humor.",
      "Reserve tempo para atividades que te dão prazer sem culpa.",
    ],
  },
  {
    id: 4,
    categoria: "Depressão",
    titulo: "Depressão: além da tristeza",
    tempo: 6,
    resumo:
      "Depressão não é fraqueza nem falta de vontade. Entenda o que realmente acontece no cérebro.",
    video: {
      youtubeId: "3V7eTx71bUI",
      titulo: "Como tratar a depressão? Entenda os caminhos de cuidado",
      duracao: "Vídeo complementar",
    },
    texto: `A depressão é uma condição médica real, não uma escolha ou fraqueza de caráter. Ela afeta cerca de 280 milhões de pessoas no mundo e é uma das principais causas de incapacidade.\n\nSintomas vão além da tristeza: podem incluir perda de interesse em atividades antes prazerosas, alterações no sono e apetite, fadiga intensa, dificuldade de concentração, sentimentos de inutilidade e, nos casos mais graves, pensamentos de morte.`,
    dicas: [
      "Busque ajuda profissional: a depressão tem tratamento eficaz.",
      "Não se isole: mantenha contato com pessoas de confiança.",
      "Estabeleça pequenas metas diárias alcançáveis para retomar o senso de realização.",
      "Evite o álcool: ele é um depressor do sistema nervoso.",
    ],
  },
  {
    id: 5,
    categoria: "Mitos",
    titulo: "5 mitos sobre saúde mental",
    tempo: 4,
    resumo: "Derrubando crenças que ainda dificultam o acesso ao cuidado com a saúde mental.",
    video: {
      youtubeId: "cN5p-pRiUK4",
      titulo: "Conversas que ajudam a cuidar da saúde mental",
      duracao: "Vídeo complementar",
    },
    texto: `Muitas pessoas ainda carregam crenças equivocadas sobre saúde mental que dificultam a busca por ajuda. Vamos desmistificar algumas delas.\n\n1. "Problema de cabeça não existe." — Transtornos mentais têm base neurobiológica e são reconhecidos pela medicina.\n2. "Terapia é para quem está louco." — Terapia é para qualquer pessoa que queira se conhecer melhor.\n3. "Remédio psiquiátrico vicia." — Medicamentos prescritos adequadamente são seguros e eficazes.\n4. "Quem fala em suicídio não o faz." — Todo comentário sobre suicídio deve ser levado a sério.\n5. "Força de vontade cura depressão." — Depressão é uma condição médica, não fraqueza.`,
    dicas: [
      "Questione crenças que você recebeu sobre saúde mental.",
      "Converse abertamente com pessoas de confiança sobre como você se sente.",
      "Consulte fontes confiáveis: OPAS, CFP, ABRATA.",
    ],
  },
  {
    id: 6,
    categoria: "Autocuidado",
    titulo: "Como criar uma rotina de bem-estar",
    tempo: 5,
    resumo: "Rotinas consistentes são a base da saúde mental. Veja como criar a sua do zero.",
    video: {
      youtubeId: "XXzwipNKD1U",
      titulo: "Autocuidado e bem-estar na rotina",
      duracao: "Vídeo complementar",
    },
    texto: `Uma rotina de bem-estar não precisa ser perfeita nem elaborada. Ela precisa ser consistente e adaptada à sua realidade.\n\nComece pequeno: escolha uma prática e faça por 7 dias. Pode ser acordar 15 minutos mais cedo para tomar o café sem pressa, fazer uma caminhada curta ou escrever 3 coisas pelas quais você é grato.\n\nProgressivamente, adicione novas práticas. O segredo é a regularidade, não a intensidade.`,
    dicas: [
      "Ancore novos hábitos a rotinas já existentes (ex: meditar após escovar os dentes).",
      "Use um aplicativo ou caderno para rastrear seus hábitos.",
      "Seja gentil consigo quando falhar — recomeçar faz parte do processo.",
      "Comemore as pequenas vitórias: elas alimentam a motivação.",
    ],
  },
];

export default function Conteudos() {
  const params = useSearch({ from: "/conteudos" });
  const navigate = useNavigate({ from: "/conteudos" });
  const setParams = (search) => navigate({ search });
  const categoria = CATEGORIAS.includes(params.categoria) ? params.categoria : "Todos";
  const [busca, setBusca] = useState("");
  const [artigo, setArtigo] = useState(null);
  const favConta = useRecords("favorito");
  const favoritos = favConta.records.map((r) => r.artigo);
  const exigirLogin = useRequireLogin();
  const botaoFecharRef = useRef(null);

  const filtrados = ARTIGOS.filter((item) => {
    const correspondeCategoria = categoria === "Todos" || item.categoria === categoria;
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    const correspondeBusca =
      !termo ||
      item.titulo.toLocaleLowerCase("pt-BR").includes(termo) ||
      item.resumo.toLocaleLowerCase("pt-BR").includes(termo);
    return correspondeCategoria && correspondeBusca;
  });

  useEffect(() => {
    if (!artigo) return undefined;

    botaoFecharRef.current?.focus();
    function fecharComEscape(event) {
      if (event.key === "Escape") setArtigo(null);
    }
    document.addEventListener("keydown", fecharComEscape);
    return () => document.removeEventListener("keydown", fecharComEscape);
  }, [artigo]);

  function selecionarCategoria(novaCategoria) {
    if (novaCategoria === "Todos") {
      setParams({});
    } else {
      setParams({ categoria: novaCategoria });
    }
  }

  function alternarFavorito(id) {
    if (!exigirLogin()) return;
    const promessa = favoritos.includes(id) ? favConta.remove(id) : favConta.save(id, { artigo: id });
    promessa.catch(() => {});
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 md:pt-12">
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ancora-coral">
          Informação também é cuidado
        </p>
        <h1 className="font-display text-3xl font-bold text-ancora-escuro md:text-5xl">
          Biblioteca Âncora
        </h1>
        <p className="mt-3 text-base leading-7 text-ancora-muted">
          Leituras curtas, linguagem direta e orientações práticas para compreender melhor o que
          você sente.
        </p>
      </div>

      <div className="relative mb-4">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ancora-muted"
          size={19}
          aria-hidden="true"
        />
        <label htmlFor="busca-conteudos" className="sr-only">
          Buscar na biblioteca
        </label>
        <input
          id="busca-conteudos"
          name="busca"
          type="search"
          autoComplete="off"
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
          placeholder="Busque por ansiedade, sono, autocuidado…"
          className="min-h-12 w-full rounded-xl border border-ancora-escuro/15 bg-ancora-papel py-3 pl-12 pr-4 text-base placeholder:text-ancora-muted/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
        />
      </div>

      <div
        className="scrollbar-hide flex gap-2 overflow-x-auto pb-2"
        aria-label="Filtrar por categoria"
      >
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => selecionarCategoria(cat)}
            aria-pressed={categoria === cat}
            className={`min-h-11 shrink-0 rounded-lg px-4 text-sm font-display font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral ${
              categoria === cat
                ? "bg-ancora-escuro text-white"
                : "border border-ancora-escuro/15 bg-ancora-papel text-ancora-muted hover:border-ancora-escuro/40 hover:text-ancora-escuro"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mb-4 mt-5 text-sm text-ancora-muted" aria-live="polite">
        {filtrados.length} leitura{filtrados.length !== 1 ? "s" : ""} encontrada
        {filtrados.length !== 1 ? "s" : ""}
      </p>

      {filtrados.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filtrados.map((item) => (
            <Card
              key={item.id}
              className={`relative overflow-hidden p-0 shadow-[0_5px_18px_rgba(23,63,67,0.08)] ${COR_CARD[item.categoria]}`}
            >
              <button
                type="button"
                onClick={() => setArtigo(item)}
                className="w-full p-5 pr-16 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ancora-coral sm:p-6 sm:pr-16"
              >
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-1 text-xs font-display font-semibold ${COR_BADGE[item.categoria]}`}
                  >
                    {item.categoria}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-ancora-muted">
                    <Clock size={12} aria-hidden="true" />
                    {item.tempo} min
                  </span>
                  <span className="flex items-center gap-1 border-l border-ancora-escuro/15 pl-2 text-xs font-semibold text-ancora-escuro">
                    <Video size={13} aria-hidden="true" />
                    Inclui vídeo
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold leading-snug text-ancora-escuro">
                  {item.titulo}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-ancora-muted">
                  {item.resumo}
                </p>
                <span className="mt-5 inline-block text-sm font-bold text-ancora-escuro underline decoration-ancora-coral decoration-2 underline-offset-4">
                  Ler artigo
                </span>
              </button>
              <button
                type="button"
                onClick={() => alternarFavorito(item.id)}
                aria-label={
                  favoritos.includes(item.id)
                    ? `Remover ${item.titulo} dos favoritos`
                    : `Salvar ${item.titulo} nos favoritos`
                }
                aria-pressed={favoritos.includes(item.id)}
                className={`absolute right-4 top-4 grid size-11 place-items-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral ${
                  favoritos.includes(item.id)
                    ? "bg-ancora-coral text-white"
                    : "border border-ancora-escuro/10 bg-white/80 text-ancora-muted hover:bg-white hover:text-ancora-escuro"
                }`}
              >
                <Bookmark
                  size={18}
                  fill={favoritos.includes(item.id) ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed p-10 text-center">
          <p className="font-display text-lg font-bold text-ancora-escuro">
            Nenhuma leitura encontrada.
          </p>
          <p className="mt-2 text-sm text-ancora-muted">Tente outro termo ou selecione “Todos”.</p>
        </Card>
      )}

      {artigo && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 md:items-center md:p-4">
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-[#0D2C30]/75 backdrop-blur-[2px]"
            onClick={() => setArtigo(null)}
            aria-label="Fechar artigo"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="artigo-titulo"
            className="safe-bottom relative z-10 isolate flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-white bg-[#FFFEFB] shadow-[0_24px_80px_rgba(8,31,34,0.38)] md:max-h-[85vh] md:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-ancora-linha bg-[#F7F3EA] p-5 sm:p-6">
              <div>
                <span
                  className={`px-2.5 py-1 text-xs font-display font-semibold ${COR_BADGE[artigo.categoria]}`}
                >
                  {artigo.categoria}
                </span>
                <h2
                  id="artigo-titulo"
                  className="mt-3 font-display text-xl font-bold leading-snug text-ancora-escuro sm:text-2xl"
                >
                  {artigo.titulo}
                </h2>
                <span className="mt-2 flex items-center gap-1 text-xs text-ancora-muted">
                  <Clock size={12} aria-hidden="true" /> {artigo.tempo} min de leitura
                </span>
              </div>
              <button
                ref={botaoFecharRef}
                type="button"
                onClick={() => setArtigo(null)}
                className="grid size-11 shrink-0 place-items-center rounded-lg text-ancora-muted transition-colors hover:bg-ancora-escuro/5 hover:text-ancora-escuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                aria-label="Fechar artigo"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overscroll-contain overflow-y-auto bg-[#FFFEFB] p-5 sm:p-6">
              {artigo.texto.split("\n\n").map((p, i) => (
                <p key={i} className="mb-4 break-words text-base leading-7 text-ancora-texto/80">
                  {p}
                </p>
              ))}

              <div className="mt-6 border border-[#B5D2BE] border-l-4 border-l-[#4F8061] bg-[#E8F3EB] p-5">
                <p className="mb-3 font-display font-bold text-ancora-escuro">Para experimentar</p>
                <ul className="space-y-2">
                  {artigo.dicas.map((d, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-6 text-ancora-texto/75">
                      <span className="shrink-0 font-bold text-ancora-escuro" aria-hidden="true">
                        ·
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {artigo.video && (
                <section
                  aria-labelledby="video-artigo-titulo"
                  className="mt-8 overflow-hidden border border-[#AFC2BC] bg-[#EEF3F0]"
                >
                  <div className="flex items-start gap-3 border-b border-[#C9D7D2] p-5">
                    <span className="grid size-10 shrink-0 place-items-center bg-ancora-escuro text-white">
                      <PlayCircle size={21} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-ancora-coral">
                        Continue em vídeo
                      </p>
                      <h3
                        id="video-artigo-titulo"
                        className="mt-1 font-display text-lg font-bold leading-snug text-ancora-escuro"
                      >
                        {artigo.video.titulo}
                      </h3>
                      <p className="mt-1 text-xs text-ancora-muted">{artigo.video.duracao}</p>
                    </div>
                  </div>

                  <div className="aspect-video w-full bg-ancora-escuro">
                    <iframe
                      className="size-full"
                      src={`https://www.youtube-nocookie.com/embed/${artigo.video.youtubeId}?rel=0`}
                      title={artigo.video.titulo}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>

                  <p className="p-4 text-xs leading-5 text-ancora-muted">
                    O vídeo complementa a leitura e não substitui orientação de um profissional de
                    saúde.
                  </p>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
