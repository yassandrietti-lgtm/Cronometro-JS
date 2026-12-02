// ===== 1. SELEÇÃO DOS ELEMENTOS DO HTML =====
const visor = document.getElementById("visor");
const btnIniciar = document.getElementById("btn-iniciar");
const btnPausar = document.getElementById("btn-pausar");
const btnVolta = document.getElementById("btn-volta");
const btnZerar = document.getElementById("btn-zerar");
const listaVoltas = document.getElementById("lista-voltas");

// O coração: ligamos e desligamos a animação nele
const coracao = document.querySelector(".coracao");

// ===== 2. VARIÁVEIS DE ESTADO =====
let intervalo = null;  // guarda o "relógio" do setInterval (null = parado)
let inicio = 0;        // momento (em ms) em que o cronômetro começou/retomou
let acumulado = 0;     // tempo já contado antes de uma pausa (em ms)

// ===== 3. FORMATAÇÃO DO TEMPO =====
// Converte milissegundos em texto no formato HH:MM:SS.cc
function formatarTempo(ms) {
  const horas = Math.floor(ms / 3600000);
  const minutos = Math.floor((ms % 3600000) / 60000);
  const segundos = Math.floor((ms % 60000) / 1000);
  const centesimos = Math.floor((ms % 1000) / 10);

  return (
    String(horas).padStart(2, "0") + ":" +
    String(minutos).padStart(2, "0") + ":" +
    String(segundos).padStart(2, "0") + "." +
    String(centesimos).padStart(2, "0")
  );
}

// ===== 4. TEMPO ATUAL =====
// Tempo total = o que já foi acumulado + o que passou desde o último "Iniciar"
function tempoAtual() {
  return acumulado + (Date.now() - inicio);
}

// ===== 5. ATUALIZAÇÃO DO VISOR =====
function atualizarVisor() {
  visor.textContent = formatarTempo(tempoAtual());
}

// ===== 6. BOTÃO INICIAR / CONTINUAR =====
btnIniciar.addEventListener("click", function () {
  inicio = Date.now();                        // marca a hora de agora
  intervalo = setInterval(atualizarVisor, 10); // atualiza o visor a cada 10 ms

  coracao.classList.add("batendo");           // COMEÇA a bater (ao iniciar e ao continuar)

  btnIniciar.disabled = true;
  btnPausar.disabled = false;
  btnVolta.disabled = false;
  btnZerar.disabled = false;
});

// ===== 7. BOTÃO PAUSAR =====
btnPausar.addEventListener("click", function () {
  clearInterval(intervalo);                   // para de atualizar o visor
  intervalo = null;
  acumulado = tempoAtual();                   // guarda o tempo contado até aqui

  coracao.classList.remove("batendo");        // PARA de bater

  btnIniciar.textContent = "Continuar";
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnVolta.disabled = true;
});

// ===== 8. BOTÃO VOLTA =====
// Adiciona o tempo atual à lista, sem parar o cronômetro
btnVolta.addEventListener("click", function () {
  const item = document.createElement("li");
  item.textContent = formatarTempo(tempoAtual());
  listaVoltas.appendChild(item);
});

// ===== 9. BOTÃO ZERAR =====
btnZerar.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
  acumulado = 0;

  coracao.classList.remove("batendo");        // PARA de bater

  visor.textContent = "00:00:00.00";
  listaVoltas.innerHTML = "";                 // apaga as voltas

  btnIniciar.textContent = "Iniciar";
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnVolta.disabled = true;
  btnZerar.disabled = true;
});