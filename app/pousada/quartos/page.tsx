import Image from "next/image";
import hortensia from "@/fotos/pousada-quarto-hortensia.webp";
import mirante from "@/fotos/pousada-suite-mirante.webp";
import chale from "@/fotos/pousada-chale-araucaria.webp";

const quartos = [
  { nome: "Quarto Hortênsia", pessoas: "Até 2 pessoas", preco: "R$ 420", itens: ["Cama de casal", "Vista do jardim", "Aquecedor"], foto: hortensia },
  { nome: "Suíte Mirante", pessoas: "Até 2 pessoas", preco: "R$ 560", itens: ["Varanda privativa", "Banheira", "Vista do vale"], foto: mirante },
  { nome: "Chalé Araucária", pessoas: "Até 4 pessoas", preco: "R$ 780", itens: ["Lareira própria", "Cozinha pequena", "Dois ambientes"], foto: chale },
];

export const metadata = { title: "Quartos · Pousada Lume da Serra (modelo de demonstração)" };

export default function Quartos() {
  return (
    <main className="wrap pz-secao pz-pagina">
      <h1>Quartos</h1>
      <p className="pz-sub">Diárias de exemplo, com café da manhã incluído. Valores e fotos ilustrativos, criados para o portfólio.</p>
      <div className="pz-grade-3">
        {quartos.map((q) => (
          <article key={q.nome} className="pz-quarto">
            <div className="pz-quarto-foto">
              <Image src={q.foto} alt={`Foto ilustrativa: ${q.nome}`} fill sizes="(max-width: 860px) 100vw, 33vw" placeholder="blur" className="pz-foto" />
            </div>
            <div className="pz-quarto-corpo">
              <h2>{q.nome}</h2>
              <p className="pz-quarto-pessoas">{q.pessoas}</p>
              <ul>
                {q.itens.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <p className="pz-preco"><strong>{q.preco}</strong> / noite</p>
              <a href="/pousada/contato" className="pz-botao">Pedir este quarto</a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
