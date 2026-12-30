import DemoForm from "@/components/DemoForm";
import WhatsButton from "@/components/WhatsButton";

export const metadata = { title: "Reservas · Pousada Lume da Serra (modelo de demonstração)" };

export default function Contato() {
  return (
    <main className="wrap pz-secao pz-pagina pz-contato">
      <div>
        <h1>Pedir uma reserva</h1>
        <p className="pz-sub">Preencha as datas e a pousada responde com a disponibilidade e o valor final.</p>
        <ul className="pz-info">
          <li><strong>Entrada</strong> a partir das 14h</li>
          <li><strong>Saída</strong> até as 12h</li>
          <li><strong>Pets</strong> pequenos, com aviso antes</li>
        </ul>
        <WhatsButton label="Prefiro falar no WhatsApp" />
      </div>
      <div className="pz-form-caixa">
        <DemoForm botao="Enviar pedido de reserva" sucesso="Pedido recebido! A pousada responderia em breve com a disponibilidade.">
          <label>Seu nome<input name="nome" required autoComplete="off" /></label>
          <div className="form-linha">
            <label>Entrada<input name="entrada" type="date" required /></label>
            <label>Saída<input name="saida" type="date" required /></label>
          </div>
          <div className="form-linha">
            <label>Hóspedes
              <select name="hospedes" defaultValue="2">
                <option>1</option><option>2</option><option>3</option><option>4</option>
              </select>
            </label>
            <label>Quarto
              <select name="quarto" defaultValue="Qualquer um">
                <option>Qualquer um</option><option>Quarto Hortênsia</option><option>Suíte Mirante</option><option>Chalé Araucária</option>
              </select>
            </label>
          </div>
          <label>Alguma observação?<textarea name="obs" placeholder="Ex.: chegamos tarde, aniversário de casamento…" /></label>
        </DemoForm>
      </div>
    </main>
  );
}
