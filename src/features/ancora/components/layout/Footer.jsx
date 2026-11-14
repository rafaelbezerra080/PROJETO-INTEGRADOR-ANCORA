import { Link } from "@tanstack/react-router";
import { Anchor } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-14 hidden bg-ancora-escuro font-body text-white/70 md:block">
      <div className="mx-auto grid max-w-6xl grid-cols-[1.4fr_1fr_1fr] gap-12 px-6 py-10 text-sm">
        <div>
          <div className="mb-4 flex items-center gap-2 text-white">
            <Anchor size={20} aria-hidden="true" />
            <span className="font-display text-lg font-bold">Âncora</span>
          </div>
          <p className="max-w-sm leading-relaxed">
            Ferramentas simples para observar emoções, respirar com calma e encontrar caminhos de
            cuidado.
          </p>
        </div>
        <div>
          <p className="mb-3 font-display font-semibold text-white">Cuidar de si</p>
          <div className="flex flex-col gap-2">
            <Link to="/autocuidado" className="hover:text-ancora-verde">
              Guia de autocuidado
            </Link>
            <Link to="/conteudos" className="hover:text-ancora-verde">
              Biblioteca
            </Link>
            <Link to="/diario" className="hover:text-ancora-verde">
              Diário emocional
            </Link>
          </div>
        </div>
        <div>
          <p className="mb-3 font-display font-semibold text-white">Precisa conversar agora?</p>
          <p className="mb-3 leading-relaxed">O CVV oferece apoio gratuito, sigiloso e 24 horas.</p>
          <a href="tel:188" className="font-display font-bold text-ancora-verde hover:underline">
            Ligar para 188
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-white/45">
        Projeto de apoio e educação. Não substitui acompanhamento profissional.
      </div>
    </footer>
  );
}
