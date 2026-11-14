import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Anchor,
  BookHeart,
  BookOpen,
  HeartHandshake,
  Home,
  Leaf,
  Menu,
  User,
  Wind,
  X,
} from "lucide-react";
import { AccountButton } from "@/features/auth/AccountButton";

const links = [
  { to: "/", label: "Início", Icon: Home },
  { to: "/exercicios", label: "Exercícios", Icon: Wind },
  { to: "/diario", label: "Diário", Icon: BookHeart },
  { to: "/conteudos", label: "Conteúdos", Icon: BookOpen },
  { to: "/autocuidado", label: "Autocuidado", Icon: Leaf },
  { to: "/perfil", label: "Perfil", Icon: User },
];

function Marca() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
      aria-label="Âncora, página inicial"
    >
      <span className="grid size-10 place-items-center bg-ancora-escuro text-ancora-verde">
        <Anchor size={21} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display text-lg font-bold leading-none text-ancora-escuro">
          Âncora
        </span>
        <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-ancora-muted xs:block">
          um respiro por vez
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuAberto(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuAberto) return undefined;

    function fecharComEscape(event) {
      if (event.key === "Escape") {
        setMenuAberto(false);
        botaoMenuRef.current?.focus();
      }
    }

    document.addEventListener("keydown", fecharComEscape);
    return () => document.removeEventListener("keydown", fecharComEscape);
  }, [menuAberto]);

  return (
    <header className="relative z-40 border-b border-ancora-escuro/10 bg-ancora-papel/95">
      <nav
        aria-label="Navegação principal"
        className="mx-auto hidden max-w-6xl items-center justify-between px-6 py-3 lg:flex"
      >
        <Marca />

        <ul className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                activeOptions={{ exact: to === "/" }}
                className="block rounded-lg px-2.5 py-2 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                activeProps={{ className: "bg-ancora-escuro text-white" }}
                inactiveProps={{
                  className: "text-ancora-muted hover:bg-ancora-escuro/5 hover:text-ancora-escuro",
                }}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="ml-2"><AccountButton /></li>
          <li className="ml-2">
            <Link
              to="/apoio"
              className="flex items-center gap-2 rounded-lg border border-ancora-coral/50 px-3 py-2 text-sm font-semibold text-ancora-escuro transition-colors hover:bg-ancora-coral/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
            >
              <HeartHandshake size={16} aria-hidden="true" />
              Buscar apoio
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:hidden">
        <Marca />
        <button
          ref={botaoMenuRef}
          type="button"
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuAberto((aberto) => !aberto)}
          className="grid min-h-11 min-w-11 place-items-center rounded-lg border border-ancora-escuro/15 bg-white text-ancora-escuro transition-colors hover:bg-ancora-verde/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
        >
          {menuAberto ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuAberto && (
        <nav
          id="menu-mobile"
          aria-label="Menu principal"
          className="border-t border-ancora-escuro/10 bg-ancora-papel px-4 py-4 shadow-[0_18px_35px_rgba(23,63,67,0.12)] sm:px-6 lg:hidden"
        >
          <div className="mx-auto max-w-6xl">
            <ul className="grid grid-cols-2 gap-2">
              {links.map(({ to, label, Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    activeOptions={{ exact: to === "/" }}
                    className="flex min-h-14 items-center gap-3 rounded-lg border px-3 py-2.5 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
                    activeProps={{ className: "border-ancora-escuro bg-ancora-escuro text-white" }}
                    inactiveProps={{
                      className:
                        "border-ancora-escuro/10 bg-white text-ancora-escuro hover:border-ancora-verde hover:bg-ancora-verde/15",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/apoio"
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-lg border border-ancora-coral/60 bg-ancora-coral/10 px-4 py-3 text-sm font-semibold text-ancora-escuro transition-colors hover:bg-ancora-coral/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral"
            >
              <HeartHandshake size={18} aria-hidden="true" />
              Buscar apoio
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
