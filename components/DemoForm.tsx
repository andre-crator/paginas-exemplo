"use client";

import { useState, type FormEvent, type ReactNode } from "react";

// Formulário de exemplo: valida os campos no navegador e mostra a confirmação,
// mas não envia nada a lugar nenhum.
export default function DemoForm({
  children,
  botao,
  sucesso,
}: {
  children: ReactNode;
  botao: string;
  sucesso: string;
}) {
  const [enviado, setEnviado] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnviado(true);
  }

  if (enviado) {
    return (
      <div className="form-ok" role="status">
        <p>{sucesso}</p>
        <p className="form-ok-nota">
          Modelo de demonstração: nenhum dado foi enviado ou guardado.
        </p>
        <button type="button" onClick={() => setEnviado(false)}>
          Preencher de novo
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {children}
      <button type="submit" className="form-botao">
        {botao}
      </button>
    </form>
  );
}
