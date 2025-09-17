// ================================
// Config y variables de estado
// ================================
let numSquares = 6;     // 6 en Difícil, 3 en Fácil
let colors = [];        // se llena con generateRandomColors
let pickedColor;        // color objetivo

// ================================
// Cache de selectores (DOM)
// ================================
const squares = document.querySelectorAll('.square');
const colorDisplay = document.getElementById('colorDisplay');
const messageDisplay = document.getElementById('message');
const h1 = document.querySelector('h1');
const resetButton = document.getElementById('reset');
const modeButtons = document.querySelectorAll('.mode'); // botones de dificultad

// ================================
// Inicialización principal
// ================================
init();

function init() {
  setupModeButtons();
  setupSquares();
  reset();
}

// ================================
// Setups de UI
// ================================
function setupModeButtons() {
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // estado visual
      modeButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      // lógica de dificultad usando data-mode (no dependemos del texto)
      const mode = btn.dataset.mode; // 'easy' | 'hard'
      numSquares = (mode === 'easy') ? 3 : 6;

      reset();
    });
  });
}

function setupSquares() {
  squares.forEach(sq => {
    sq.addEventListener('click', function () {
      const clickedColor = this.style.backgroundColor; // color del cuadrado clickeado
      if (clickedColor === pickedColor) {
        messageDisplay.textContent = '¡Correcto!';
        resetButton.textContent = 'jugar de nuevo?';
        changeColors(pickedColor);     // pinta todos
        h1.style.backgroundColor = pickedColor; // pinta el header
      } else {
        // “Desaparece” el cuadrado (lo igualamos al fondo del body)
        this.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
        messageDisplay.textContent = 'Intentalo nuevamente';
      }
    });
  });
}

// ================================
// Reset del juego
// ================================
resetButton.addEventListener('click', reset);

function reset() {
  // 1) generar nuevos colores
  colors = generateRandomColors(numSquares);
  // 2) elegir color ganador
  pickedColor = pickColor();
  // 3) actualizar UI
  colorDisplay.textContent = pickedColor;
  messageDisplay.textContent = '';
  resetButton.textContent = '🎲 Nuevos Colores';
  h1.style.backgroundColor = 'steelblue'; // color “neutro” del header

  // Mostrar/ocultar según modo y pintar
  squares.forEach((sq, i) => {
    if (colors[i]) {
      sq.classList.remove('hidden');
      sq.style.display = 'block'; // por si venís de Easy
      sq.style.backgroundColor = colors[i];
    } else {
      sq.classList.add('hidden'); // en Easy sobran 3
    }
  });
}

// ================================
// Helpers de juego
// ================================
function changeColors(color) {
  squares.forEach(sq => {
    if (!sq.classList.contains('hidden')) {
      sq.style.backgroundColor = color;
    }
  });
}

function pickColor() {
  const rand = Math.floor(Math.random() * colors.length);
  return colors[rand];
}

function generateRandomColors(n) {
  const arr = [];
  for (let i = 0; i < n; i++) arr.push(randomColor());
  return arr;
}

function randomColor() {
  // RGB: tres enteros 0..255
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  // Importante: respetar el formato exacto con espacios
  return `rgb(${r}, ${g}, ${b})`;
}
