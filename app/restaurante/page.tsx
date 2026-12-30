import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import "./restaurante.css";

export const metadata: Metadata = {
  title: "Trattoria Pietra Fria (exemplo) · Petrópolis",
  description: "Exemplo de landing page para um restaurante italiano fictício em Petrópolis.",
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

const horarios = [
  ["Terça a quinta", "18h às 23h"],
  ["Sexta e sábado", "12h às 16h · 18h à meia-noite"],
  ["Domingo", "12h às 17h"],
  ["Segunda", "Fechado"],
];

function Arcos() {
  return (
    <svg className="tr-arcos" viewBox="0 0 480 520" aria-hidden="true">
      <defs>
        <radialGradient id="luz" cx=".5" cy=".35" r=".7">
          <stop offset="0" stopColor="#f2b35b" stopOpacity=".95" />
          <stop offset="1" stopColor="#8c2f1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M40 520V230a200 200 0 0 1 400 0v290Z" fill="#3a1a12" />
      <path d="M80 520V240a160 160 0 0 1 320 0v280Z" fill="url(#luz)" />
      <g stroke="#e9c58f" strokeWidth="3" fill="none" opacity=".85">
        <path d="M40 520V230a200 200 0 0 1 400 0v290" />
        <path d="M80 520V240a160 160 0 0 1 320 0v280" />
      </g>
      <g transform="translate(240 300)">
        <path d="M-60 120h120" stroke="#e9c58f" strokeWidth="4" />
        <path d="M-26 -70h52c0 40-10 66-26 74-16-8-26-34-26-74Z" fill="#7a1f17" stroke="#e9c58f" strokeWidth="3" />
        <path d="M0 4v104M-22 112h44" stroke="#e9c58f" strokeWidth="3" />
        <circle cx="-90" cy="60" r="34" fill="none" stroke="#e9c58f" strokeWidth="3" />
        <path d="M-108 50c10 6 26 6 36 0M-112 66c14 6 30 6 44 0" stroke="#f2b35b" strokeWidth="3" fill="none" />
      </g>
    </svg>
  );
}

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
          <Arcos />
        </section>

        <section id="cardapio" className="tr-cardapio">
          <div className="wrap tr-secao">
            <h2>Cardápio</h2>
            <p className="tr-sub">Uma amostra do cardápio. Pratos e preços inventados para este exemplo.</p>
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
          <p>Restaurante fictício. Página criada como exemplo de portfólio.</p>
        </div>
      </footer>
    </div>
  );
}
