const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !mensagem) {
    alert("Preencha todos os campos");
    return;
  }

  const telefone = "5521968617599"; 
  const texto = `Olá, meu nome é ${nome}. ${mensagem}`;

  const mensagemCodificada = encodeURIComponent(texto);

  const url = `https://wa.me/${telefone}?text=${mensagemCodificada}`;

  window.open(url, "_blank");
});
