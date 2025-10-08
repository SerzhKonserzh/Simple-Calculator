import { Calculator } from './js/components/Calculator.js';
import { initThemeSwiper } from './js/components/theme-swiper.js';

window.addEventListener('DOMContentLoaded', function () {
  const keyNumbers = document.querySelectorAll('.calculator__key');
  const inputEl = document.querySelector('.calculator__input');
  const prevEl = document.querySelector('.calculator__history');

  new Calculator(inputEl, prevEl, keyNumbers);
  initThemeSwiper();
});
