import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import WhatsButton from "@/components/WhatsButton";
import "./pousada.css";

export const metadata: Metadata = {
  title: "Pousada Lume da Serra (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de site de 3 páginas para uma pousada na serra de Petrópolis.",
};

const links = [
  { href: "/pousada", label: "Início" },
  { href: "/pousada/quartos", label: "Quartos" },
  { href: "/pousada/contato", label: "Reservas" },
];

export default function PousadaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pz">
      <DemoBanner servico="site de 3 a 5 páginas" />
      <header className="pz-nav">
        <div className="wrap pz-nav-in">
          <a href="/pousada" className="pz-marca">
            <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
              <circle cx="22" cy="10" r="4" fill="#e9b872" />
              <path d="M2 26 12 12l6 8 4-5 8 11Z" fill="currentColor" />
            </svg>
            <span>Lume da Serra</span>
          </a>
          <nav aria-label="Páginas da pousada">
            {links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <footer className="pz-rodape">
        <div className="wrap pz-rodape-in">
          <p className="pz-marca">Lume da Serra</p>
          <p>Modelo de demonstração de site para pousada. Esta pousada não existe.</p>
        </div>
      </footer>
      <WhatsButton floating label="Falar com a pousada no WhatsApp" />
    </div>
  );
}
