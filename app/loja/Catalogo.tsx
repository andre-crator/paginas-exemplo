"use client";

// "use client" porque esta parte tem estado: a sacola guarda o que a pessoa escolheu
// enquanto ela navega. O resto da página continua sendo HTML estático, mais leve.
import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import WhatsButton from "@/components/WhatsButton";

export type Produto = { id: string; nome: string; detalhe: string; preco: number; foto: StaticImageData };

// Formata número como dinheiro em reais (ex.: 289 → "R$ 289,00").
const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Catalogo({ produtos }: { produtos: Produto[] }) {
  // A sacola é um objeto { idDoProduto: quantidade }.
  const [sacola, setSacola] = useState<Record<string, number>>({});

  const adicionar = (id: string) => setSacola((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
  const limpar = () => setSacola({});

  // Valores derivados: calculados a partir da sacola a cada renderização, sem estado extra.
  const itens = Object.values(sacola).reduce((a, b) => a + b, 0);
  const total = produtos.reduce((soma, p) => soma + p.preco * (sacola[p.id] ?? 0), 0);

  return (
    <>
      <div className="mc-produtos">
        {produtos.map((p) => (
          <article key={p.id} className="mc-produto">
            <div className="mc-produto-foto">
              <Image src={p.foto} alt={`Foto ilustrativa: ${p.nome}`} fill sizes="(max-width: 700px) 50vw, 25vw" placeholder="blur" />
            </div>
            <h3>{p.nome}</h3>
            <p className="mc-detalhe">{p.detalhe}</p>
            <p className="mc-preco">{reais(p.preco)}</p>
            <button type="button" className="mc-add" onClick={() => adicionar(p.id)}>
              {sacola[p.id] ? `Na sacola (${sacola[p.id]})` : "Adicionar à sacola"}
            </button>
          </article>
        ))}
      </div>

      {/* A barra só aparece quando tem algo na sacola. */}
      {itens > 0 && (
        <div className="mc-barra" role="status">
          <p>
            <strong>{itens} {itens === 1 ? "item" : "itens"}</strong> · {reais(total)}
          </p>
          <div className="mc-barra-acoes">
            <button type="button" className="mc-limpar" onClick={limpar}>Esvaziar</button>
            <WhatsButton label="Enviar pedido pelo WhatsApp" />
          </div>
        </div>
      )}
    </>
  );
}
