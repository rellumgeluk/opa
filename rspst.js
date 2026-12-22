const url_resposta = "https://script.google.com/macros/s/AKfycbxwUyDckjTpSPI8H2IBNVnyjSq1HlEYso4c4rSvfAk4N6HQrcukqgoHd5GIE1OQYQbnwg/exec";

function enviar(pagina, rspst) {
  if (!url_resposta) return;
  fetch(url_resposta, {
    method: "POST", mode: "no-cors", keepalive: true,
    body: JSON.stringify({ pagina, dados: JSON.stringify(rspst) })
  }).catch(() => {});
}