// Faixa fixa no topo: deixa claro que o negócio é inventado.
export default function DemoBanner({ servico }: { servico: string }) {
  return (
    <div className="demo-banner" role="note">
      <span>
        <strong>Exemplo de portfólio.</strong> Negócio fictício, criado para
        mostrar um serviço de <em>{servico}</em>.
      </span>
      <a href="/">Ver os outros exemplos</a>
    </div>
  );
}
