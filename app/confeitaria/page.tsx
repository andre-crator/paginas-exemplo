import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import "./confeitaria.css";

export const metadata: Metadata = {
  title: "Ateliê Cacau & Neblina (exemplo) · Petrópolis",
  description: "Exemplo de landing page com pedido de encomenda para uma confeitaria fictícia em Petrópolis.",
};

const doces = [
  { nome: "Bolo de festa", desc: "Massa de baunilha ou chocolate, recheio à escolha", preco: "a partir de R$ 180", cor: "#f6c4d4", forma: "bolo" },
  { nome: "Docinhos finos", desc: "Brigadeiro belga, camafeu e bem-casado", preco: "R$ 95 o cento", cor: "#f3dcc2", forma: "docinho" },
  { nome: "Torta da estação", desc: "Frutas vermelhas da serra e creme de baunilha", preco: "a partir de R$ 120", cor: "#e7c9e8", forma: "torta" },
  { nome: "Caixa de presente", desc: "Biscoitos amanteigados e chocolate quente", preco: "a partir de R$ 70", cor: "#cfe5d9", forma: "caixa" },
];

const passos = [
  ["1", "Conte a ocasião", "Diga a data, quantas pessoas e o que você imagina."],
  ["2", "Receba a proposta", "O ateliê responde com sabores, tamanho e valor."],
  ["3", "Retire ou receba", "Retirada no ateliê ou entrega em Petrópolis."],
];

function Icone({ forma }: { forma: string }) {
  if (forma === "bolo")
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect x="14" y="40" width="52" height="24" rx="6" fill="#fff" />
        <rect x="20" y="26" width="40" height="16" rx="5" fill="#fff" opacity=".85" />
        <path d="M14 48c6 5 12 5 18 0s12-5 18 0 12 5 16 0" stroke="#c0587e" strokeWidth="4" fill="none" />
        <rect x="38" y="12" width="4" height="14" rx="2" fill="#c0587e" />
        <circle cx="40" cy="10" r="3" fill="#f2a541" />
      </svg>
    );
  if (forma === "docinho")
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        {[[24, 46], [46, 46], [35, 28]].map(([x, y]) => (
          <g key={`${x}${y}`}>
            <path d={`M${x - 12} ${y + 4}h24l-4 12H${x - 8}Z`} fill="#fff" />
            <circle cx={x} cy={y} r="10" fill="#6b3a2a" />
            <circle cx={x - 3} cy={y - 3} r="1.6" fill="#f3dcc2" />
            <circle cx={x + 3} cy={y - 1} r="1.6" fill="#f3dcc2" />
          </g>
        ))}
      </svg>
    );
  if (forma === "torta")
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <ellipse cx="40" cy="52" rx="30" ry="10" fill="#fff" />
        <path d="M10 44h60v8a30 10 0 0 1-60 0Z" fill="#fff" opacity=".85" />
        <ellipse cx="40" cy="44" rx="30" ry="10" fill="#fff" />
        {[[28, 42], [40, 39], [52, 42], [34, 47], [47, 47]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" fill="#b8325a" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="16" y="32" width="48" height="34" rx="4" fill="#fff" />
      <rect x="12" y="24" width="56" height="12" rx="3" fill="#fff" opacity=".85" />
      <rect x="37" y="24" width="6" height="42" fill="#4f8a6c" />
      <path d="M40 24c-8-12-20-6-12 0M40 24c8-12 20-6 12 0" stroke="#4f8a6c" strokeWidth="4" fill="none" />
    </svg>
  );
}

function BoloArte() {
  return (
    <svg className="cf-arte" viewBox="0 0 420 420" aria-hidden="true">
      <circle cx="210" cy="210" r="190" fill="#fbe3ea" />
      <circle cx="210" cy="210" r="150" fill="#fff6f0" />
      <ellipse cx="210" cy="330" rx="140" ry="18" fill="#efc9d5" />
      <rect x="95" y="230" width="230" height="95" rx="18" fill="#f6c4d4" />
      <path d="M95 255c19 16 38 16 57 0s38-16 58 0 38 16 57 0 38-16 58 0" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
      <rect x="125" y="160" width="170" height="78" rx="16" fill="#fde7ee" />
      <path d="M125 182c14 12 28 12 42 0s28-12 43 0 28 12 42 0 28-12 43 0" stroke="#c0587e" strokeWidth="8" fill="none" strokeLinecap="round" />
      {[160, 210, 260].map((x) => (
        <g key={x}>
          <circle cx={x} cy="150" r="13" fill="#b8325a" />
          <path d={`M${x} 137c2-8 8-10 12-10`} stroke="#4f8a6c" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <g fill="#f2a541">
        <circle cx="70" cy="120" r="6" /><circle cx="350" cy="100" r="5" /><circle cx="360" cy="260" r="7" /><circle cx="60" cy="280" r="5" />
      </g>
    </svg>
  );
}

export default function Confeitaria() {
  return (
    <div className="cf">
      <DemoBanner servico="landing page com pedido" />
      <header className="cf-nav">
        <div className="wrap cf-nav-in">
          <span className="cf-marca">Cacau <em>&amp;</em> Neblina</span>
          <a href="#encomenda" className="cf-nav-botao">Encomendar</a>
        </div>
      </header>

      <main>
        <section className="wrap cf-hero">
          <div className="cf-hero-texto">
            <p className="cf-sobre">Confeitaria artesanal · Petrópolis, RJ</p>
            <h1>Doces de festa feitos um por um, do jeito que você imaginou.</h1>
            <p>Bolos, docinhos finos e tortas por encomenda para aniversários, casamentos e cafés de domingo.</p>
            <div className="cf-acoes">
              <a href="#encomenda" className="cf-botao">Fazer uma encomenda</a>
              <WhatsButton label="Tirar dúvidas" />
            </div>
          </div>
          <BoloArte />
        </section>

        <section className="cf-vitrine">
          <div className="wrap cf-secao">
            <h2>Vitrine</h2>
            <p className="cf-sub">Valores de exemplo, inventados para este portfólio.</p>
            <div className="cf-grade">
              {doces.map((d) => (
                <article key={d.nome} className="cf-doce">
                  <div className="cf-doce-icone" style={{ background: d.cor }}>
                    <Icone forma={d.forma} />
                  </div>
                  <h3>{d.nome}</h3>
                  <p>{d.desc}</p>
                  <p className="cf-preco">{d.preco}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap cf-secao">
          <h2>Como funciona a encomenda</h2>
          <ol className="cf-passos">
            {passos.map(([n, t, x]) => (
              <li key={n}>
                <span className="cf-num">{n}</span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="encomenda" className="cf-encomenda">
          <div className="wrap cf-secao cf-encomenda-in">
            <div>
              <h2>Fazer uma encomenda</h2>
              <p className="cf-sub">Encomendas com pelo menos 5 dias de antecedência. Para casamentos, 30 dias.</p>
            </div>
            <div className="cf-form-caixa">
              <DemoForm botao="Enviar encomenda" sucesso="Encomenda recebida! O ateliê responderia com a proposta e o valor.">
                <label>Seu nome<input name="nome" required autoComplete="off" /></label>
                <div className="form-linha">
                  <label>O que você quer
                    <select name="tipo" defaultValue="Bolo de festa">
                      {doces.map((d) => <option key={d.nome}>{d.nome}</option>)}
                    </select>
                  </label>
                  <label>Para quando<input name="data" type="date" required /></label>
                </div>
                <div className="form-linha">
                  <label>Quantas pessoas
                    <select name="pessoas" defaultValue="Até 20">
                      <option>Até 10</option><option>Até 20</option><option>Até 40</option><option>Mais de 40</option>
                    </select>
                  </label>
                  <label>Retirada
                    <select name="entrega" defaultValue="Retirar no ateliê">
                      <option>Retirar no ateliê</option><option>Entrega em Petrópolis</option>
                    </select>
                  </label>
                </div>
                <label>Conte como você imagina<textarea name="ideia" placeholder="Sabores, cores, tema da festa…" /></label>
              </DemoForm>
            </div>
          </div>
        </section>
      </main>

      <footer className="cf-rodape">
        <div className="wrap">
          <p className="cf-marca">Cacau <em>&amp;</em> Neblina</p>
          <p>Confeitaria fictícia. Página criada como exemplo de portfólio.</p>
        </div>
      </footer>
    </div>
  );
}
