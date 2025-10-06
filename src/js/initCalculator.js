import { ExpressionTokenizer } from './tokenisator.js';
import { ExpressionEvaluator } from './evaluator.js';
import { PrattParser } from './parser.js';

const keyNumbers = document.querySelectorAll('.calculator__key');
const inputEl = document.querySelector('.calculator__input');
const prevEl = document.querySelector('.calculator__operation');

// поддерживаемые операции
const operators = {
  '+': { args: 2, evaluate: (arg1, arg2) => arg1 + arg2 },
  '-': { args: 2, evaluate: (arg1, arg2) => arg1 - arg2 },
  '*': { args: 2, evaluate: (arg1, arg2) => arg1 * arg2 },
  '/': { args: 2, evaluate: (arg1, arg2) => arg1 / arg2 },
  '^': { args: 2, evaluate: (arg1, arg2) => arg1 ** arg2 },
  '~': { args: 1, evaluate: (arg) => -arg }, // унарный минус
  '%': { args: 2, evaluate: (arg1, arg2) => (arg1 / 100) * arg2 },
};

const tokenizer = new ExpressionTokenizer();
const parser = new PrattParser();
const evaluator = new ExpressionEvaluator(operators);

function makeCalc() {
  const tokens = tokenizer.tokenize(inputEl.value);
  const result = evaluator.evaluate(parser.parse(tokens));
  prevEl.textContent = inputEl.value;
  inputEl.value = result;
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
