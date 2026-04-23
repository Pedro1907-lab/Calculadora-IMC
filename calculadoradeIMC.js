function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let alturaCm = parseFloat(document.getElementById("altura").value);

  if (!peso || !alturaCm || alturaCm <= 0) {
    alert("Preencha os dados corretamente!");
    return;
  }

  let altura = alturaCm / 100;

  let imc = peso / (altura * altura);
  let classificacao = "";

  switch (true) {
    case (imc < 18.5):
      classificacao = "Abaixo do peso";
      break;
    case (imc < 24.9):
      classificacao = "Peso normal";
      break;
    case (imc < 29.9):
      classificacao = "Sobrepeso";
      break;
    case (imc < 34.9):
      classificacao = "Obesidade grau 1";
      break;
    case (imc < 39.9):
      classificacao = "Obesidade grau 2";
      break;
    default:
      classificacao = "Obesidade grau 3";
  }

  document.getElementById("imcValor").innerText = `IMC: ${imc.toFixed(2)}`;
  document.getElementById("classificacao").innerText = classificacao;

  document.getElementById("resultado").classList.remove("oculto");
}