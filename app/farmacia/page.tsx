import type { Metadata } from "next";
import Image from "next/image";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import topo from "@/fotos/farmacia-topo.webp";
import entrega from "@/fotos/farmacia-entrega.webp";
import cuidados from "@/fotos/farmacia-cuidados.webp";
import bebe from "@/fotos/farmacia-bebe.webp";
import atendimento from "@/fotos/farmacia-atendimento.webp";
import pedido from "@/fotos/farmacia-pedido.webp";
import "./farmacia.css";

export const metadata: Metadata = {
  title: "Drogaria Alameda Serrana (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de landing page para uma farmácia de bairro em Petrópolis, com entrega e pedido pelo WhatsApp.",
};

// Mesma ideia das outras páginas: os textos ficam numa lista de dados e o
// layout se repete com .map(). Aqui não há nome de remédio nem preço, de propósito.
const servicos = [
  { foto: entrega, titulo: "Entrega no bairro", texto: "Você manda a lista pelo WhatsApp e a farmácia leva em casa, embalado e com nota." },
  { foto: atendimento, titulo: "Balcão com farmacêutico", texto: "Orientação sem pressa sobre como usar o que você já tem e o que pedir ao seu médico." },
  { foto: cuidados, titulo: "Cuidados com a pele", texto: "Protetor solar, hidratantes e dermocosméticos, com ajuda para escolher o tipo certo." },
  { foto: bebe, titulo: "Bebê e higiene", texto: "Fraldas, lenços, cremes e itens do dia a dia, separados para retirar ou receber." },
];

const passos = [
  ["1", "Mande a lista", "Pelo formulário ou pelo WhatsApp, do jeito que for mais fácil."],
  ["2", "A farmácia confirma", "Alguém da equipe responde com o que tem, os valores e o horário."],
  ["3", "Receba ou retire", "Entrega no bairro ou retirada no balcão, sem fila."],
];

const horarios = [
  ["Segunda a sábado", "8h às 21h"],
  ["Domingos e feriados", "9h às 14h"],
  ["Entregas", "dentro do horário da loja"],
];

export default function Farmacia() {
  return (
    <div className="fm">
      <DemoBanner servico="landing page com pedido pelo WhatsApp" />
      <header className="fm-nav">
        <div className="wrap fm-nav-in">
          <a href="#topo" className="fm-marca">
            {/* Marca desenhada em SVG: uma cruz arredondada com uma folha, sem usar logo de ninguém. */}
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
              <rect x="12" y="4" width="8" height="24" rx="3" fill="currentColor" />
              <rect x="4" y="12" width="24" height="8" rx="3" fill="currentColor" />
              <path d="M22 22c4-1 6-4 6-8-4 0-7 2-7.5 6" fill="#c9a77c" />
            </svg>
            <span>Alameda Serrana</span>
          </a>
          <a href="#pedido" className="fm-nav-botao">Fazer pedido</a>
        </div>
      </header>

      <main id="topo">
        <section className="fm-hero">
          <Image src={topo} alt="Foto ilustrativa de uma farmacêutica de jaleco no balcão de uma farmácia clara" fill priority sizes="100vw" placeholder="blur" className="fm-hero-foto" />
          <div className="wrap fm-hero-texto">
            <p className="fm-sobre">Farmácia de bairro · Petrópolis, RJ</p>
            <h1>Perto de casa, com quem entende.</h1>
            <p>Atendimento com farmacêutico, entrega no bairro e orientação sem pressa.</p>
            <div className="fm-acoes">
              <a href="#pedido" className="fm-botao">Mandar minha lista</a>
              <WhatsButton label="Falar no WhatsApp" />
            </div>
          </div>
        </section>

        <section className="wrap fm-secao">
          <h2>Como a farmácia ajuda</h2>
          <p className="fm-sub">Fotos ilustrativas, criadas para este modelo de demonstração.</p>
          <div className="fm-grade">
            {servicos.map((s) => (
              <article key={s.titulo} className="fm-card">
                <div className="fm-card-foto">
                  <Image src={s.foto} alt={`Foto ilustrativa: ${s.titulo}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" placeholder="blur" />
                </div>
                <div className="fm-card-corpo">
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="fm-faixa">
          <div className="wrap fm-faixa-in">
            <div>
              <p className="fm-sobre">Receita médica</p>
              <h2>Remédio com receita só sai com a receita.</h2>
              <p>O farmacêutico confere a receita no balcão ou na entrega, como manda a regra. Para dúvidas sobre tratamento, a conversa é sempre com o seu médico.</p>
            </div>
            <ul className="fm-horarios">
              {horarios.map(([dia, hora]) => (
                <li key={dia}><span>{dia}</span><strong>{hora}</strong></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap fm-secao">
          <h2>Como funciona o pedido</h2>
          <ol className="fm-passos">
            {passos.map(([n, t, x]) => (
              <li key={n}>
                <span className="fm-num">{n}</span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="pedido" className="fm-pedido">
          <Image src={pedido} alt="" fill sizes="100vw" placeholder="blur" className="fm-pedido-fundo" />
          <div className="wrap fm-secao fm-pedido-in">
            <div>
              <h2>Mandar uma lista</h2>
              <p className="fm-sub">Escreva o que precisa e a equipe responde pelo WhatsApp com o que tem e os valores.</p>
            </div>
            <div className="fm-form-caixa">
              <DemoForm botao="Enviar lista" sucesso="Lista recebida! A farmácia confirmaria os itens, os valores e o horário pelo WhatsApp.">
                <div className="form-linha">
                  <label>Seu nome<input name="nome" required autoComplete="off" /></label>
                  <label>Bairro<input name="bairro" required autoComplete="off" /></label>
                </div>
                <div className="form-linha">
                  <label>Como receber
                    <select name="receber" defaultValue="Entrega em casa">
                      <option>Entrega em casa</option><option>Retiro no balcão</option>
                    </select>
                  </label>
                  <label>Tem receita?
                    <select name="receita" defaultValue="Não">
                      <option>Não</option><option>Sim, mostro na entrega</option>
                    </select>
                  </label>
                </div>
                <label>O que você precisa?<textarea name="lista" required placeholder="Ex.: fralda tamanho M, protetor solar, escova de dente…" /></label>
              </DemoForm>
            </div>
          </div>
        </section>
      </main>

      <footer className="fm-rodape">
        <div className="wrap">
          <p className="fm-marca">Drogaria Alameda Serrana</p>
          <p>Modelo de demonstração de landing page. Esta farmácia não existe e esta página não vende nem indica medicamentos.</p>
        </div>
      </footer>
      <WhatsButton floating label="Falar com a farmácia no WhatsApp" />
    </div>
  );
}
