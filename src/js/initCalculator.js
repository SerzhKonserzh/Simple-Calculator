const keyNumbers = document.querySelectorAll('.calculator__key');
const inputEl = document.querySelector('.calculator__input');
const prevEl = document.querySelector('.calculator__operation');
let prevNumber = '';
let operation = '';

function updatePrev() {
  prevEl.textContent = `${prevNumber}${operation}`;
}

function makeCalc() {
  switch (operation) {
    case '+':
      inputEl.value = +inputEl.value + +prevNumber;
      break;
    case '-':
      inputEl.value = prevNumber - inputEl.value;
      break;
    case '/':
      inputEl.value = prevNumber / inputEl.value;
      break;
    case '*':
      inputEl.value *= prevNumber;
      break;
  }
  prevNumber = '';
  operation = '';
  updatePrev();
}

export function initKeys() {
  keyNumbers.forEach((item) => {
    switch (item.dataset.arg) {
      case 'clear':
        item.addEventListener('click', () => {
          inputEl.value = '';
        });
        break;
      case 'sign':
        item.addEventListener('click', () => {});
        break;
      case '-':
      case '+':
      case '*':
      case '/':
        item.addEventListener('click', () => {
          if (!operation) {
            operation = item.dataset.arg;
            prevNumber = inputEl.value;
            inputEl.value = '';
            updatePrev();
          } else {
            makeCalc();
            operation = item.dataset.arg;
            prevNumber = inputEl.value;
            inputEl.value = '';
            updatePrev();
          }
        });
        break;
      case '=':
        item.addEventListener('click', () => {
          makeCalc();
        });
        break;
      default:
        item.addEventListener('click', () => {
          inputEl.value += item.dataset.arg;
        });
    }
  });
}
