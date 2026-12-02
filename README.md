# Âncora — Saúde Mental e Autocuidado

Aplicação web desenvolvida como **Projeto Integrador** voltada ao apoio emocional e bem-estar, oferecendo exercícios guiados de respiração, diário emocional, biblioteca de conteúdos em texto e vídeo, plano de autocuidado e acesso rápido à rede de apoio (CVV).

## Tecnologias

- **React 19** + **TypeScript / JSX**
- **TanStack Start / Router** e **TanStack Query**
- **Vite 8** e **Tailwind CSS 4**
- **Supabase** (autenticação e banco PostgreSQL com RLS)
- **Vitest** e **Testing Library**

## Funcionalidades e Rotas

- `/` — Página inicial com saudação contextual, frase do dia e atalhos rápidos.
- `/exercicios` — Exercícios guiados de respiração (com animação e controle de áudio) e técnicas de aterramento.
- `/conteudos` — Biblioteca de leitura com busca, filtros sincronizados na URL (`/conteudos?categoria=Ansiedade`), favoritos e vídeos educativos complementares.
- `/autocuidado` — Guia prático para montar e acompanhar hábitos de autocuidado.
- `/diario` — Diário emocional protegido por conta para registrar humor e anotações do dia.
- `/perfil` — Resumo pessoal de registros, favoritos e progresso.
- `/apoio` — Rede de apoio com canais gratuitos (SAMU 192, CVV 188, CAPS/UBS e Disque Saúde 136) e orientações práticas para pedir ajuda.
- `/login` — Autenticação (entrar, criar conta e recuperação de senha).

## Como executar localmente

1. Instale as dependências (Node.js 22+):

```bash
npm install
```

2. Configure as variáveis de ambiente copiando o arquivo de exemplo:

```bash
cp .env.example .env
```

Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com as credenciais do seu projeto no [Supabase](https://supabase.com). Caso esteja criando o banco do zero, execute o SQL em `supabase/migrations/0000_create_ancora_records.sql`.

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Scripts de validação

```bash
npx tsc --noEmit
npm test
npm run lint
npm run build
```

## Estrutura do projeto

```text
├── public/                        # Ícones (ancora.svg, favicon.ico) e robots.txt
├── supabase/migrations/           # Migração SQL da tabela ancora_records (com RLS)
└── src/
    ├── features/
    │   ├── ancora/
    │   │   ├── components/        # Navbar, Footer, Button e Card
    │   │   ├── data/              # Hook useRecords integrado ao Supabase + TanStack Query
    │   │   └── screens/           # Telas da aplicação (Home, Exercícios, Conteúdos, etc.)
    │   └── auth/                  # AuthProvider, Login, AccountButton e controle de acesso
    ├── integrations/supabase/     # Cliente Supabase, middleware de sessão e tipagens
    ├── lib/                       # Captura e página de erro SSR
    ├── routes/                    # Rotas TanStack Router
    └── test/                      # Testes automatizados (rotas e controle de acesso)
```

> **Aviso:** Projeto educacional e de apoio ao bem-estar. Não substitui acompanhamento médico ou psicológico profissional. Em caso de crise, ligue **188** (CVV — atendimento gratuito e 24h).
