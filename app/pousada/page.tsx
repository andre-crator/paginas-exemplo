import SerraArte from "@/components/SerraArte";

const destaques = [
  { titulo: "Café da manhã da serra", texto: "Pães feitos na casa, frutas da estação e geleias de produtores da região, servidos até as 11h." },
  { titulo: "Lareira e varanda", texto: "Sala com lareira para as noites frias e varanda de frente para o vale." },
  { titulo: "Perto de tudo", texto: "A poucos minutos do centro histórico e das trilhas da serra, com estacionamento no local." },
];

const galeria = [
  { rotulo: "Varanda ao entardecer", cores: ["#f3d9b1", "#c98b5a"] },
  { rotulo: "Sala com lareira", cores: ["#8c4a2f", "#2b1a12"] },
  { rotulo: "Jardim de hortênsias", cores: ["#9db8e0", "#4f6fa8"] },
  { rotulo: "Café da manhã", cores: ["#f6e3c4", "#d39a5c"] },
  { rotulo: "Trilha próxima", cores: ["#7fa595", "#2f5a4b"] },
  { rotulo: "Quarto com vista", cores: ["#e8e2d6", "#9a8f7c"] },
];

export default function PousadaInicio() {
  return (
    <main>
      <section className="pz-hero">
        <SerraArte className="pz-hero-arte" />
        <div className="wrap pz-hero-texto">
          <p className="pz-sobre">Pousada na serra · Petrópolis, RJ</p>
          <h1>Acordar com a névoa descendo o vale.</h1>
          <p>Oito quartos, café da manhã caseiro e silêncio de montanha, a uma hora do Rio.</p>
          <div className="pz-acoes">
            <a href="/pousada/contato" className="pz-botao">Pedir uma reserva</a>
            <a href="/pousada/quartos" className="pz-botao pz-botao-claro">Ver os quartos</a>
          </div>
        </div>
      </section>

      <section className="wrap pz-secao">
        <h2>Por que ficar aqui</h2>
        <div className="pz-grade-3">
          {destaques.map((d) => (
            <article key={d.titulo} className="pz-card">
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pz-faixa">
        <div className="wrap pz-secao">
          <h2>Galeria</h2>
          <p className="pz-sub">Num site real, aqui entram as fotos da pousada. Neste exemplo, cada quadro é uma ilustração de cor.</p>
          <div className="pz-galeria">
            {galeria.map((g) => (
              <figure key={g.rotulo} style={{ background: `linear-gradient(150deg, ${g.cores[0]}, ${g.cores[1]})` }}>
                <figcaption>{g.rotulo}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pz-secao pz-chamada">
        <h2>Datas para o feriado?</h2>
        <p>Mande as datas e o número de hóspedes. A resposta vem pelo WhatsApp.</p>
        <a href="/pousada/contato" className="pz-botao">Pedir uma reserva</a>
      </section>
    </main>
  );
}
