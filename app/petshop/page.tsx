import type { Metadata } from "next";
import Image from "next/image";
import DemoBanner from "@/components/DemoBanner";
import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";
import topo from "@/fotos/petshop-topo.webp";
import banho from "@/fotos/petshop-banho.webp";
import hotelzinho from "@/fotos/petshop-hotelzinho.webp";
import loja from "@/fotos/petshop-loja.webp";
import gato from "@/fotos/petshop-gato.webp";
import agendar from "@/fotos/petshop-agendar.webp";
import "./petshop.css";

export const metadata: Metadata = {
  title: "Bosque Alto Pet (modelo de demonstração) · Petrópolis",
  description: "Modelo de demonstração de landing page com agendamento para um pet shop em Petrópolis.",
};

// Os serviços ficam numa lista de dados: para mudar um texto ou preço,
// mexe-se aqui e o layout se repete sozinho com .map() lá embaixo.
const servicos = [
  { foto: banho, titulo: "Banho e tosa", texto: "Banho com produtos suaves, secagem sem pressa e tosa na tesoura ou na máquina.", preco: "a partir de R$ 60" },
  { foto: hotelzinho, titulo: "Hotelzinho e creche", texto: "Diárias com brincadeira, descanso em caminha própria e foto do dia para o tutor.", preco: "diária a partir de R$ 80" },
  { foto: loja, titulo: "Loja", texto: "Rações, petiscos naturais, coleiras e brinquedos escolhidos para cada fase do pet.", preco: "entrega no bairro" },
];

const passos = [
  ["1", "Escolha o serviço", "Banho, tosa, hotelzinho ou um horário só para gatos."],
  ["2", "Confirme pelo WhatsApp", "A equipe responde com o horário livre mais próximo."],
  ["3", "Busca e entrega", "Se quiser, o pet vai e volta de carro, sem você sair de casa."],
];

export default function PetShop() {
  return (
    <div className="pt">
      <DemoBanner servico="landing page com agendamento" />
      <header className="pt-nav">
        <div className="wrap pt-nav-in">
          <a href="#topo" className="pt-marca">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
              <circle cx="9" cy="11" r="3.2" fill="currentColor" />
              <circle cx="16" cy="8" r="3.2" fill="currentColor" />
              <circle cx="23" cy="11" r="3.2" fill="currentColor" />
              <path d="M16 14c5 0 8 5 8 8.5 0 2.5-2 3.5-4 3.5-1.5 0-2.5-1-4-1s-2.5 1-4 1c-2 0-4-1-4-3.5C8 19 11 14 16 14Z" fill="#d9825b" />
            </svg>
            <span>Bosque Alto Pet</span>
          </a>
          <a href="#agendar" className="pt-nav-botao">Agendar</a>
        </div>
      </header>

      <main id="topo">
        {/* Topo: a foto ocupa o fundo (fill) e um degradê por cima deixa o texto legível. */}
        <section className="pt-hero">
          <Image src={topo} alt="Foto ilustrativa de um golden retriever e um gato rajado no pet shop" fill priority sizes="100vw" placeholder="blur" className="pt-hero-foto" />
          <div className="wrap pt-hero-texto">
            <p className="pt-sobre">Pet shop · Petrópolis, RJ</p>
            <h1>Banho, tosa e carinho, sem pressa.</h1>
            <p>Cuidado de bairro para cães e gatos, com horário marcado e busca em casa.</p>
            <div className="pt-acoes">
              <a href="#agendar" className="pt-botao">Agendar banho</a>
              <WhatsButton label="Falar no WhatsApp" />
            </div>
          </div>
        </section>

        <section className="wrap pt-secao">
          <h2>O que a gente faz</h2>
          <p className="pt-sub">Preços e fotos ilustrativos, criados para este modelo de demonstração.</p>
          <div className="pt-grade">
            {servicos.map((s) => (
              <article key={s.titulo} className="pt-card">
                <div className="pt-card-foto">
                  <Image src={s.foto} alt={`Foto ilustrativa: ${s.titulo}`} fill sizes="(max-width: 860px) 100vw, 33vw" placeholder="blur" />
                </div>
                <div className="pt-card-corpo">
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <p className="pt-preco">{s.preco}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pt-gatos">
          <div className="wrap pt-gatos-in">
            <div className="pt-gatos-foto">
              <Image src={gato} alt="Foto ilustrativa de um gato dormindo numa caminha perto da janela" fill sizes="(max-width: 860px) 100vw, 50vw" placeholder="blur" />
            </div>
            <div className="pt-gatos-texto">
              <p className="pt-sobre">Gatos bem-vindos</p>
              <h2>Manhãs de quarta só para gatos.</h2>
              <p>Sem latidos, sem pressa: a loja fica reservada para felinos, com manuseio calmo e caixa de transporte sempre por perto.</p>
            </div>
          </div>
        </section>

        <section className="wrap pt-secao">
          <h2>Como funciona</h2>
          <ol className="pt-passos">
            {passos.map(([n, t, x]) => (
              <li key={n}>
                <span className="pt-num">{n}</span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Agendamento: mesma ideia do topo, foto no fundo e um véu claro por cima. */}
        <section id="agendar" className="pt-agendar">
          <Image src={agendar} alt="" fill sizes="100vw" placeholder="blur" className="pt-agendar-fundo" />
          <div className="wrap pt-secao pt-agendar-in">
            <div>
              <h2>Agendar um horário</h2>
              <p className="pt-sub">Mande os dados do pet e a equipe confirma pelo WhatsApp.</p>
            </div>
            <div className="pt-form-caixa">
              <DemoForm botao="Pedir agendamento" sucesso="Pedido recebido! O pet shop confirmaria o horário pelo WhatsApp.">
                <div className="form-linha">
                  <label>Seu nome<input name="tutor" required autoComplete="off" /></label>
                  <label>Nome do pet<input name="pet" required autoComplete="off" /></label>
                </div>
                <div className="form-linha">
                  <label>Serviço
                    <select name="servico" defaultValue="Banho e tosa">
                      <option>Banho</option><option>Banho e tosa</option><option>Hotelzinho</option><option>Horário para gatos</option>
                    </select>
                  </label>
                  <label>Porte
                    <select name="porte" defaultValue="Médio">
                      <option>Pequeno</option><option>Médio</option><option>Grande</option><option>Gato</option>
                    </select>
                  </label>
                </div>
                <div className="form-linha">
                  <label>Dia<input name="dia" type="date" required /></label>
                  <label>Busca em casa
                    <select name="busca" defaultValue="Não, eu levo">
                      <option>Não, eu levo</option><option>Sim, quero a busca</option>
                    </select>
                  </label>
                </div>
                <label>Alguma observação?<textarea name="obs" placeholder="Ex.: tem medo de secador, pele sensível…" /></label>
              </DemoForm>
            </div>
          </div>
        </section>
      </main>

      <footer className="pt-rodape">
        <div className="wrap">
          <p className="pt-marca">Bosque Alto Pet</p>
          <p>Modelo de demonstração de landing page. Este pet shop não existe.</p>
        </div>
      </footer>
      <WhatsButton floating label="Falar com o pet shop no WhatsApp" />
    </div>
  );
}
