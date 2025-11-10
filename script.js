// Seleciona o display (a telinha) e todos os botões
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// Função principal dos botões
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "C") {
      // Limpa o display
      display.value = "";
    } 
    else if (value === "←") {
      // Apaga o último caractere
      display.value = display.value.slice(0, -1);
    } 
    else if (value === "=") {
      // Tenta calcular a expressão
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Erro";
      }
    } 
    else {
      // Adiciona o valor do botão ao display
      display.value += value;
    }
  });
});

// 🩷 Registro do Service Worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then((reg) => {
        console.log('✅ Service Worker registrado:', reg);
      })
      .catch((err) => {
        console.warn('⚠️ Registro do Service Worker falhou:', err);
      });
  });
}
