import type { Metadata } from "next";
import Image from "next/image";
import DemoBanner from "@/components/DemoBanner";
import WhatsButton from "@/components/WhatsButton";
import Catalogo, { type Produto } from "./Catalogo";
import topo from "@/fotos/loja-topo.webp";
import roupas from "@/fotos/loja-roupas.webp";
import bolsas from "@/fotos/loja-bolsas.webp";
import acessorios from "@/fotos/loja-acessorios.webp";
import vestido from "@/fotos/loja-vestido.webp";
import bolsa from "@/fotos/loja-bolsa.webp";
import brincos from "@/fotos/loja-brincos.webp";
import lenco from "@/fotos/loja-lenco.webp";
import boutique from "@/fotos/loja-boutique.webp";
import "./loja.css";

export const metadata: Metadata = {
  title: "Maré Cinza (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de catálogo com pedido pelo WhatsApp para uma loja de roupas, bolsas e acessórios em Petrópolis.",
};

const categorias = [
  { foto: roupas, nome: "Roupas", texto: "Linho e algodão" },
  { foto: bolsas, nome: "Bolsas", texto: "Couro e tecido" },
  { foto: acessorios, nome: "Acessórios", texto: "Brincos, lenços e óculos" },
];

const produtos: Produto[] = [
  { id: "vestido", nome: "Vestido midi de linho", detalhe: "Areia · P, M e G", preco: 289, foto: vestido },
  { id: "bolsa", nome: "Bolsa de couro caramelo", detalhe: "Alça de mão e transversal", preco: 459, foto: bolsa },
  { id: "brincos", nome: "Brincos gota dourados", detalhe: "Banho de ouro", preco: 119, foto: brincos },
  { id: "lenco", nome: "Lenço de seda estampado", detalhe: "Tons terrosos · 70 x 70 cm", preco: 149, foto: lenco },
];

const passos = [
  ["1", "Escolha as peças", "Adicione à sacola o que gostar, com tamanho e cor."],
  ["2", "Envie pelo WhatsApp", "O pedido chega pronto, com a lista e o total."],
  ["3", "Receba ou retire", "Entrega em Petrópolis ou retirada na loja, com prova."],
];

export default function Loja() {
  return (
    <div className="mc">
      <DemoBanner servico="catálogo com pedido pelo WhatsApp" />
      <header className="mc-nav">
        <div className="wrap mc-nav-in">
          <a href="#topo" className="mc-marca">Maré Cinza</a>
          <nav aria-label="Seções">
            <a href="#categorias">Categorias</a>
            <a href="#colecao">Coleção</a>
            <a href="#comprar">Como comprar</a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="mc-hero">
          <Image src={topo} alt="Foto ilustrativa de vestido de linho e bolsa caramelo ao lado de uma arara" fill priority sizes="100vw" placeholder="blur" className="mc-hero-foto" />
          <div className="wrap mc-hero-texto">
            <p className="mc-sobre">Roupas, bolsas e acessórios · Petrópolis</p>
            <h1>Peças de linho para dias que pedem leveza.</h1>
            <p>Tons naturais, tecidos que respiram e pedido direto pelo WhatsApp.</p>
            <div className="mc-acoes">
              <a href="#colecao" className="mc-botao">Ver a coleção</a>
              <a href="#comprar" className="mc-link">Como comprar</a>
            </div>
          </div>
        </section>

        <section id="categorias" className="wrap mc-secao">
          <h2>Categorias</h2>
          <div className="mc-categorias">
            {categorias.map((c) => (
              <a key={c.nome} href="#colecao" className="mc-categoria">
                <Image src={c.foto} alt={`Foto ilustrativa: ${c.nome}`} fill sizes="(max-width: 760px) 100vw, 33vw" placeholder="blur" />
                <span className="mc-categoria-texto">
                  <strong>{c.nome}</strong>
                  <span>{c.texto}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="colecao" className="mc-colecao">
          <div className="wrap mc-secao">
            <h2>Coleção de verão</h2>
            <p className="mc-sub">Preços e fotos ilustrativos, criados para este modelo de demonstração. Experimente adicionar peças à sacola.</p>
            {/* Catalogo é o componente com a sacola; os produtos entram como dados. */}
            <Catalogo produtos={produtos} />
          </div>
        </section>

        <section id="comprar" className="wrap mc-secao">
          <h2>Como comprar</h2>
          <ol className="mc-passos">
            {passos.map(([n, t, x]) => (
              <li key={n}>
                <span className="mc-num">{n}</span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mc-prova">
          <div className="wrap mc-prova-in">
            <div className="mc-prova-foto">
              <Image src={boutique} alt="Foto ilustrativa do interior da loja, com araras, espelho e poltrona" fill sizes="(max-width: 860px) 100vw, 55vw" placeholder="blur" />
            </div>
            <div className="mc-prova-texto">
              <h2>Prova com hora marcada</h2>
              <p>Separe as peças pelo WhatsApp e prove na loja, sem fila e com café.</p>
              <WhatsButton label="Marcar um horário" />
            </div>
          </div>
        </section>
      </main>

      <footer className="mc-rodape">
        <div className="wrap">
          <p className="mc-marca">Maré Cinza</p>
          <p>Modelo de demonstração de catálogo. Esta loja não existe.</p>
        </div>
      </footer>
    </div>
  );
}
