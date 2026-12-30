import type { Metadata } from "next";
import Image from "next/image";
import boloFesta from "@/fotos/confeitaria-bolo-festa.webp";
import fatia from "@/fotos/confeitaria-fatia.webp";
import docinhos from "@/fotos/confeitaria-docinhos.webp";
import torta from "@/fotos/confeitaria-torta.webp";
import caixa from "@/fotos/confeitaria-caixa.webp";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import "./confeitaria.css";

export const metadata: Metadata = {
  title: "Ateliê Cacau & Neblina (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de landing page com encomenda para uma confeitaria em Petrópolis.",
};

const doces = [
  { nome: "Bolo de festa", desc: "Massa de baunilha ou chocolate, recheio à escolha", preco: "a partir de R$ 180", foto: fatia },
  { nome: "Docinhos finos", desc: "Brigadeiro belga, camafeu e bem-casado", preco: "R$ 95 o cento", foto: docinhos },
  { nome: "Torta da estação", desc: "Frutas vermelhas da serra e creme de baunilha", preco: "a partir de R$ 120", foto: torta },
  { nome: "Caixa de presente", desc: "Biscoitos amanteigados e chocolate quente", preco: "a partir de R$ 70", foto: caixa },
];

const passos = [
  ["1", "Conte a ocasião", "Diga a data, quantas pessoas e o que você imagina."],
  ["2", "Receba a proposta", "O ateliê responde com sabores, tamanho e valor."],
  ["3", "Retire ou receba", "Retirada no ateliê ou entrega em Petrópolis."],
];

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
          <div className="cf-arte">
            <Image src={boloFesta} alt="Foto ilustrativa de bolo de festa rosa com cerejas" fill priority sizes="(max-width: 800px) 260px, 420px" placeholder="blur" />
          </div>
        </section>

        <section className="cf-vitrine">
          <div className="wrap cf-secao">
            <h2>Vitrine</h2>
            <p className="cf-sub">Valores e fotos ilustrativos, criados para este portfólio.</p>
            <div className="cf-grade">
              {doces.map((d) => (
                <article key={d.nome} className="cf-doce">
                  <div className="cf-doce-foto">
                    <Image src={d.foto} alt={`Foto ilustrativa: ${d.nome}`} fill sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" placeholder="blur" />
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
          <p>Modelo de demonstração de landing page. Esta confeitaria não existe.</p>
        </div>
      </footer>
    </div>
  );
}
