import "./indice.css";

const exemplos = [
  {
    href: "/pousada",
    nome: "Pousada Lume da Serra",
    tipo: "Pousada",
    servico: "Site de 3 a 5 páginas",
    texto: "Início, quartos e contato, com galeria e formulário de reserva.",
    cor: "#3f6b5c",
  },
  {
    href: "/restaurante",
    nome: "Trattoria Pietra Fria",
    tipo: "Restaurante",
    servico: "Landing page",
    texto: "Uma página só: cardápio, horários e pedido de reserva pelo WhatsApp.",
    cor: "#8c2f1f",
  },
  {
    href: "/confeitaria",
    nome: "Ateliê Cacau & Neblina",
    tipo: "Confeitaria",
    servico: "Landing page com pedido",
    texto: "Vitrine dos doces e formulário de encomenda para festas.",
    cor: "#c0587e",
  },
  {
    href: "/petshop",
    nome: "Bosque Alto Pet",
    tipo: "Pet shop",
    servico: "Landing page com agendamento",
    texto: "Banho e tosa, hotelzinho e loja, com formulário de agendamento.",
    cor: "#4f7a63",
  },
  {
    href: "/loja",
    nome: "Maré Cinza",
    tipo: "Loja de roupas e acessórios",
    servico: "Catálogo com pedido pelo WhatsApp",
    texto: "Categorias, coleção com sacola e pedido enviado pelo WhatsApp.",
    cor: "#a8643a",
  },
  {
    href: "/farmacia",
    nome: "Drogaria Alameda Serrana",
    tipo: "Farmácia",
    servico: "Landing page com pedido pelo WhatsApp",
    texto: "Serviços, horários e formulário para mandar a lista de compras pelo WhatsApp.",
    cor: "#3a9484",
  },
];

export default function Indice() {
  return (
    <main className="indice">
      <header className="wrap indice-topo">
        <p className="indice-rotulo">Portfólio de freelas · André Borges</p>
        <h1>Páginas de exemplo</h1>
        <p>
          <strong>Modelos de demonstração</strong> para negócios de Petrópolis,
          cada um mostrando um dos serviços que eu ofereço. Os negócios, pratos e preços não são reais.
        </p>
      </header>
      <ul className="wrap indice-lista">
        {exemplos.map((e) => (
          <li key={e.href}>
            <a href={e.href} className="indice-card" style={{ "--cor": e.cor } as React.CSSProperties}>
              <span className="indice-tipo">{e.tipo}</span>
              <h2>{e.nome}</h2>
              <p>{e.texto}</p>
              <span className="indice-servico">{e.servico} →</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
