"use strict";

const botaoCompartilhar = document.querySelector("#compartilhar");
const mensagem = document.querySelector("#mensagem");

function informar(texto) {
  mensagem.textContent = texto;
  window.setTimeout(() => { mensagem.textContent = ""; }, 4000);
}

botaoCompartilhar?.addEventListener("click", async () => {
  const dados = {
    title: document.title,
    text: "Confira o cardápio da Noite de Casais!",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(dados);
      informar("Cardápio compartilhado.");
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(window.location.href);
      informar("Link copiado. Agora é só enviar para seus convidados.");
      return;
    }

    informar("Copie o endereço desta página na barra do navegador.");
  } catch (erro) {
    if (erro.name !== "AbortError") {
      informar("Não foi possível compartilhar. Tente copiar o endereço da página.");
    }
  }
});
