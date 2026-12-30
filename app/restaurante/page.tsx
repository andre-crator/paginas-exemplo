import type { Metadata } from "next";
import Image from "next/image";
import salao from "@/fotos/restaurante-salao.webp";
import tagliatelle from "@/fotos/restaurante-tagliatelle.webp";
import nhoque from "@/fotos/restaurante-nhoque.webp";
import tiramisu from "@/fotos/restaurante-tiramisu.webp";
import mesa from "@/fotos/restaurante-mesa.webp";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import "./restaurante.css";

export const metadata: Metadata = {
  title: "Trattoria Pietra Fria (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de landing page para um restaurante italiano em Petrópolis.",
};

const cardapio = [
  {
    grupo: "Para começar",
    itens: [
      { nome: "Bruschetta da casa", desc: "Pão de fermentação natural, tomate assado e manjericão", preco: "32" },
      { nome: "Polenta frita", desc: "Com parmesão e alecrim", preco: "28" },
    ],
  },
  {
    grupo: "Massas frescas",
    itens: [
      { nome: "Tagliatelle ao ragu", desc: "Ragu de costela cozido por 8 horas", preco: "68" },
      { nome: "Nhoque de batata-baroa", desc: "Manteiga de sálvia e nozes", preco: "62" },
      { nome: "Ravioli de queijo da serra", desc: "Molho de tomate e azeite de ervas", preco: "64" },
    ],
  },
  {
    grupo: "Sobremesas",
    itens: [
      { nome: "Tiramisù", desc: "Receita da nonna, feito no dia", preco: "29" },
      { nome: "Panna cotta", desc: "Calda de frutas vermelhas", preco: "26" },
    ],
  },
];

const destaques = [
  { foto: tagliatelle, nome: "Tagliatelle ao ragu" },
  { foto: nhoque, nome: "Nhoque de batata-baroa" },
  { foto: tiramisu, nome: "Tiramisù" },
];

const horarios = [
  ["Terça a quinta", "18h às 23h"],
  ["Sexta e sábado", "12h às 16h · 18h à meia-noite"],
  ["Domingo", "12h às 17h"],
  ["Segunda", "Fechado"],
];

export default function Restaurante() {
  return (
    <div className="tr">
      <DemoBanner servico="landing page" />
      <header className="tr-nav">
        <div className="wrap tr-nav-in">
          <span className="tr-marca">Pietra Fria</span>
          <nav aria-label="Seções">
            <a href="#cardapio">Cardápio</a>
            <a href="#horarios">Horários</a>
            <a href="#reserva">Reservar</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="wrap tr-hero">
          <div className="tr-hero-texto">
            <p className="tr-sobre">Trattoria · Petrópolis, RJ</p>
            <h1>Massa fresca, fogo baixo e noite fria lá fora.</h1>
            <p>Cozinha italiana de família, com ingredientes da serra e um salão pequeno, feito para jantar sem pressa.</p>
            <div className="tr-acoes">
              <a href="#reserva" className="tr-botao">Reservar uma mesa</a>
              <a href="#cardapio" className="tr-link">Ver o cardápio</a>
            </div>
          </div>
          <div className="tr-arco">
            <Image src={salao} alt="Foto ilustrativa do salão da trattoria à luz de velas" fill priority sizes="(max-width: 800px) 280px, 440px" placeholder="blur" />
          </div>
        </section>

        <section id="cardapio" className="tr-cardapio">
          <div className="wrap tr-secao">
            <h2>Cardápio</h2>
            <p className="tr-sub">Uma amostra do cardápio. Pratos, preços e fotos ilustrativos, criados para este exemplo.</p>
            <div className="tr-destaques">
              {destaques.map((d) => (
                <figure key={d.nome}>
                  <div className="tr-destaque-foto">
                    <Image src={d.foto} alt={`Foto ilustrativa: ${d.nome}`} fill sizes="(max-width: 700px) 100vw, 33vw" placeholder="blur" />
                  </div>
                  <figcaption>{d.nome}</figcaption>
                </figure>
              ))}
            </div>
            <div className="tr-grupos">
              {cardapio.map((g) => (
                <div key={g.grupo} className="tr-grupo">
                  <h3>{g.grupo}</h3>
                  <ul>
                    {g.itens.map((i) => (
                      <li key={i.nome}>
                        <div className="tr-item-linha">
                          <span className="tr-item-nome">{i.nome}</span>
                          <span className="tr-pontos" aria-hidden="true" />
                          <span className="tr-item-preco">R$ {i.preco}</span>
                        </div>
                        <p>{i.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="horarios" className="wrap tr-secao tr-horarios">
          <div>
            <h2>Horários</h2>
            <p className="tr-sub">Nos fins de semana o salão enche cedo. Reserve antes pelo formulário ou pelo WhatsApp.</p>
          </div>
          <dl>
            {horarios.map(([dia, hora]) => (
              <div key={dia}>
                <dt>{dia}</dt>
                <dd>{hora}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="reserva" className="tr-reserva">
          <Image src={mesa} alt="" fill sizes="100vw" placeholder="blur" className="tr-reserva-fundo" />
          <div className="wrap tr-secao tr-reserva-in">
            <div className="tr-reserva-texto">
              <h2>Reservar uma mesa</h2>
              <p>Mande o dia, o horário e quantas pessoas. A confirmação chega pelo WhatsApp.</p>
              <WhatsButton label="Reservar pelo WhatsApp" />
            </div>
            <div className="tr-form-caixa">
              <DemoForm botao="Pedir reserva" sucesso="Pedido de reserva recebido! O restaurante confirmaria pelo WhatsApp.">
                <label>Nome<input name="nome" required autoComplete="off" /></label>
                <div className="form-linha">
                  <label>Dia<input name="dia" type="date" required /></label>
                  <label>Horário
                    <select name="hora" defaultValue="20h">
                      <option>19h</option><option>20h</option><option>21h</option><option>22h</option>
                    </select>
                  </label>
                </div>
                <label>Pessoas
                  <select name="pessoas" defaultValue="2">
                    <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6 ou mais</option>
                  </select>
                </label>
              </DemoForm>
            </div>
          </div>
        </section>
      </main>

      <footer className="tr-rodape">
        <div className="wrap">
          <p className="tr-marca">Pietra Fria</p>
          <p>Modelo de demonstração de landing page. Este restaurante não existe.</p>
        </div>
      </footer>
    </div>
  );
}
