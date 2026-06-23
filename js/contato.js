(function () {
  "use strict";

  var WHATSAPP = "554599116499";

  function t(key, vars) {
    if (window.ProteinsI18n && typeof window.ProteinsI18n.t === "function") {
      return window.ProteinsI18n.t(key, vars);
    }
    return key;
  }

  function nomeProduto(el) {
    var key = el.getAttribute("data-contato-produto") || "";
    var nome = t(key);
    return nome || key;
  }

  function mensagem(nome) {
    return t("contato_msg", { prod: nome });
  }

  function urlWhatsApp(nome) {
    var base = "https://wa.me/" + WHATSAPP;
    return nome ? base + "?text=" + encodeURIComponent(mensagem(nome)) : base;
  }

  function urlTel() {
    return "tel:+" + WHATSAPP;
  }

  window.ProteinsContato = {
    WHATSAPP: WHATSAPP,
    mensagem: mensagem,
    urlWhatsApp: urlWhatsApp,
    urlTel: urlTel
  };

  var WA_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M12 3C6.9 3 2.8 6.6 2.8 11c0 1.9.8 3.7 2.1 5.1-.2 1-.6 2.4-1 3.4-.1.4.3.7.6.5 ' +
    '1.4-.7 2.7-1.4 3.3-1.8 1.3.4 2.7.6 4.2.6 5.1 0 9.2-3.6 9.2-8s-4.1-8-9.2-8z"/></svg>';

  function montarContatoProduto(el) {
    var nome = nomeProduto(el);
    el.classList.add("contato-produto");
    el.innerHTML =
      '<p class="contato-produto__label">' + t("contato_label") + '</p>' +
      '<div class="contato-produto__actions">' +
        '<a class="btn btn--whatsapp btn--lg"' +
          ' href="' + urlWhatsApp(nome) + '"' +
          ' target="_blank" rel="noopener noreferrer"' +
          ' aria-label="' + t("contato_aria", { prod: nome }) + '">' +
          WA_ICON + '<span>' + t("contato_btn") + '</span></a>' +
      '</div>';
  }

  function montarBotaoFlutuante() {
    var a = document.querySelector(".wa-float");
    if (!a) {
      a = document.createElement("a");
      a.className = "wa-float";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = WA_ICON;
      document.body.appendChild(a);
    }
    a.href = urlWhatsApp();
    a.setAttribute("aria-label", t("contato_float_aria"));
  }

  function render() {
    var slots = document.querySelectorAll("[data-contato-produto]");
    Array.prototype.forEach.call(slots, montarContatoProduto);
    montarBotaoFlutuante();
  }

  function init() {
    render();

    document.addEventListener("proteins:languagechange", render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
