"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

// Num site real, este botão abre o WhatsApp do negócio (wa.me/<número>).
// Aqui não existe número: o botão só mostra um aviso.
// O aviso vai direto para o <body> (createPortal): assim ele fica centralizado
// na tela mesmo quando o botão está dentro de uma barra fixa, como a sacola da loja.
export default function WhatsButton({ label = "Falar no WhatsApp", floating = false }: { label?: string; floating?: boolean }) {
  const [aviso, setAviso] = useState(false);
  return (
    <>
      <button
        type="button"
        className={floating ? "whats whats-float" : "whats"}
        onClick={() => setAviso(true)}
        aria-label={label}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"
          />
        </svg>
        {!floating && <span>{label}</span>}
      </button>
      {aviso && createPortal(
        <div className="aviso" role="dialog" aria-modal="true" onClick={() => setAviso(false)}>
          <div className="aviso-card" onClick={(e) => e.stopPropagation()}>
            <p>
              Num site de verdade, este botão abre o WhatsApp do negócio com uma
              mensagem pronta. Como este é um modelo de demonstração, nenhum número está ligado.
            </p>
            <button type="button" onClick={() => setAviso(false)}>
              Entendi
            </button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
