import Image, { type StaticImageData } from "next/image";
import topo from "@/fotos/pousada-topo.webp";
import varanda from "@/fotos/pousada-varanda.webp";
import lareira from "@/fotos/pousada-lareira.webp";
import hortensias from "@/fotos/pousada-hortensias.webp";
import cafe from "@/fotos/pousada-cafe.webp";
import trilha from "@/fotos/pousada-trilha.webp";
import quartoVista from "@/fotos/pousada-quarto-vista.webp";

const destaques = [
  { titulo: "Café da manhã da serra", texto: "Pães feitos na casa, frutas da estação e geleias de produtores da região, servidos até as 11h." },
  { titulo: "Lareira e varanda", texto: "Sala com lareira para as noites frias e varanda de frente para o vale." },
  { titulo: "Perto de tudo", texto: "A poucos minutos do centro histórico e das trilhas da serra, com estacionamento no local." },
];

const galeria: { rotulo: string; cores: string[]; foto?: StaticImageData }[] = [
  { rotulo: "Varanda ao entardecer", cores: ["#f3d9b1", "#c98b5a"], foto: varanda },
  { rotulo: "Sala com lareira", cores: ["#8c4a2f", "#2b1a12"], foto: lareira },
  { rotulo: "Jardim de hortênsias", cores: ["#9db8e0", "#4f6fa8"], foto: hortensias },
  { rotulo: "Café da manhã", cores: ["#f6e3c4", "#d39a5c"], foto: cafe },
  { rotulo: "Trilha próxima", cores: ["#7fa595", "#2f5a4b"], foto: trilha },
  { rotulo: "Quarto com vista", cores: ["#e8e2d6", "#9a8f7c"], foto: quartoVista },
];

export default function PousadaInicio() {
  return (
    <main>
      <section className="pz-hero">
        <Image src={topo} alt="Foto ilustrativa da pousada na encosta da serra, com neblina no vale" fill priority sizes="100vw" placeholder="blur" className="pz-hero-arte" />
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
          <p className="pz-sub">Fotos ilustrativas, criadas para este exemplo. Num site real, entram as fotos da própria pousada.</p>
          <div className="pz-galeria">
            {galeria.map((g) => (
              <figure key={g.rotulo} style={{ background: `linear-gradient(150deg, ${g.cores[0]}, ${g.cores[1]})` }}>
                {g.foto && (
                  <Image src={g.foto} alt={g.rotulo} fill sizes="(max-width: 700px) 50vw, 33vw" placeholder="blur" className="pz-foto" />
                )}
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
