const quartos = [
  { nome: "Quarto Hortênsia", pessoas: "Até 2 pessoas", preco: "R$ 420", itens: ["Cama de casal", "Vista do jardim", "Aquecedor"], cores: ["#9db8e0", "#4f6fa8"] },
  { nome: "Suíte Mirante", pessoas: "Até 2 pessoas", preco: "R$ 560", itens: ["Varanda privativa", "Banheira", "Vista do vale"], cores: ["#f3d9b1", "#c98b5a"] },
  { nome: "Chalé Araucária", pessoas: "Até 4 pessoas", preco: "R$ 780", itens: ["Lareira própria", "Cozinha pequena", "Dois ambientes"], cores: ["#7fa595", "#2f5a4b"] },
];

export const metadata = { title: "Quartos · Pousada Lume da Serra (exemplo)" };

export default function Quartos() {
  return (
    <main className="wrap pz-secao pz-pagina">
      <h1>Quartos</h1>
      <p className="pz-sub">Diárias de exemplo, com café da manhã incluído. Valores inventados para o portfólio.</p>
      <div className="pz-grade-3">
        {quartos.map((q) => (
          <article key={q.nome} className="pz-quarto">
            <div className="pz-quarto-foto" style={{ background: `linear-gradient(150deg, ${q.cores[0]}, ${q.cores[1]})` }} />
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
