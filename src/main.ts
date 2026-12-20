
import { generateRandomColor } from './color.js';

const homeView = document.getElementById('home-view')!;
const colorView = document.getElementById('color-view')!;
const randomBtn = document.getElementById('random-btn')!;
const backBtn = document.getElementById('back-btn')!;
const hexCodeEl = document.getElementById('hex-code')!;
const themeMeta = document.querySelector('meta[name="theme-color"]');

function showHome() {
  colorView.classList.remove('active');
  colorView.setAttribute('aria-hidden', 'true');
  homeView.classList.add('active');
  themeMeta?.setAttribute('content', '#f8f9fa');
}

function showRandomColor(pushHistory = true) {
  const { hex, textColor } = generateRandomColor();

  colorView.style.backgroundColor = hex;
  colorView.style.color = textColor;
  hexCodeEl.textContent = hex;
  themeMeta?.setAttribute('content', hex);

  homeView.classList.remove('active');
  colorView.classList.add('active');
  colorView.setAttribute('aria-hidden', 'false');

  if (pushHistory) {
    history.pushState({ view: 'color' }, '', '#color');
  }
}

randomBtn.addEventListener('click', () => showRandomColor(true));

backBtn.addEventListener('click', () => {
  if (history.state?.view === 'color') {
    history.back();
  } else {
    showHome();
  }
});

window.addEventListener('popstate', () => {
  showHome();
});
