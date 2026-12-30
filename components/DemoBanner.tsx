// Faixa no topo: deixa claro que é um modelo de demonstração, não um cliente real.
export default function DemoBanner({ servico }: { servico: string }) {
  return (
    <div className="demo-banner" role="note">
      <span>
        <strong>Modelo de demonstração</strong> de <em>{servico}</em>. O negócio
        não existe, e os botões e formulários não enviam nada.
      </span>
      <a href="/">Ver os outros exemplos</a>
    </div>
  );
}
