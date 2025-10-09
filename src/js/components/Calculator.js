import { Tokenizator } from '../calculations/tokenisator.js';
import { ReversedEvaluator } from '../calculations/reversed-evaluator.js';
import { Parser } from '../calculations/parser.js';
import { roundTo } from '../functions/round.js';

export class Calculator {
  constructor(inputEl, historyEl, keys) {
    this.inputEl = inputEl;
    this.historyEl = historyEl;
    this.keys = keys;
    this.result;

    //Поддерживаемы операции и функции, которые их реализуют
    this.operators = {
      '+': { args: 2, evaluate: (arg1, arg2) => arg1 + arg2 },
      '-': { args: 2, evaluate: (arg1, arg2) => arg1 - arg2 },
      '*': { args: 2, evaluate: (arg1, arg2) => arg1 * arg2 },
      '/': { args: 2, evaluate: (arg1, arg2) => arg1 / arg2 },
      '~': { args: 1, evaluate: (arg) => -arg }, // Унарный минус
      '%': { args: 2, evaluate: (arg1, arg2) => (arg1 / 100) * arg2 },
    };

    this.tokenizer = new Tokenizator();
    this.parser = new Parser();
    this.evaluator = new ReversedEvaluator(this.operators);
    this.validateKeyboardInput();
    this.initKeys();
  }

  validateKeyboardInput() {
    this.inputEl.addEventListener('keypress', (e) => {
      const validKeys = /[.+-/*%\d]/;
      if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        if (this.inputEl.value) {
          this.makeCalc();
        }
      } else if (!validKeys.test(e.key) || !this.operatorCheck(e.key)) {
        e.preventDefault();
      }
    });
  }

  initKeys() {
    this.keys.forEach((key) => {
      switch (key.dataset.arg) {
        case 'clear':
          key.addEventListener('click', () => {
            this.inputEl.value = '';
            this.historyEl.textContent = '';
          });
          break;
        case '±':
          key.addEventListener('click', () => {
            +this.inputEl.value
              ? (this.inputEl.value = -+this.inputEl.value)
              : (this.historyEl.textContent = 'Error');
          });
          break;
        case '=':
          key.addEventListener('click', () => {
            if (this.inputEl.value) {
              if (
                this.inputEl.value.charAt(this.inputEl.value.length - 1) == '%'
              ) {
                this.inputEl.value += '1';
              }
              this.makeCalc();
            }
          });
          break;
        default:
          key.addEventListener('click', () => {
            this.operatorCheck(key.dataset.arg)
              ? (this.inputEl.value += key.dataset.arg)
              : this.inputEl.value;
          });
      }
    });
  }

  keyHandler() {}

  operatorCheck(keyPressed) {
    const operators = /[.+-/*%]/;
    //Проверка на пустую строку или начало строки с "-"
    if (
      (this.inputEl.value.length === 0 || this.inputEl.value === '-') &&
      keyPressed.match(/[.+/*%]/)
    ) {
      return false;
    }
    //Случай, когда планируем * или / на отрицательное число, но нажимаем другой оператор
    if (
      (this.inputEl.value.substr(this.inputEl.value.length - 2) === '*-' ||
        this.inputEl.value.substr(this.inputEl.value.length - 2) === '/-') &&
      keyPressed.match(operators)
    ) {
      this.inputEl.value =
        this.inputEl.value.slice(0, this.inputEl.value.length - 2) + keyPressed;
      return false;
    }
    //Случай, если уже стоит * или /, но нужно работать с отрицательным значением
    if (
      this.inputEl.value
        .charAt(this.inputEl.value.length - 1)
        .match(/[*/]/) &&
      keyPressed === '-'
    ) {
      return true;
    }
    //Случай, если уже выбран какой-либо оператор, но нажимается другой (меняем на другой)
    if (
      this.inputEl.value
        .charAt(this.inputEl.value.length - 1)
        .match(operators) &&
      keyPressed.match(operators)
    ) {
      this.inputEl.value =
        this.inputEl.value.slice(0, this.inputEl.value.length - 1) + keyPressed;
      return false;
    }
    
    //Проверка деления на ноль
    if (
      this.inputEl.value
        .charAt(this.inputEl.value.length - 1) === "/" &&
      keyPressed === '0'
    ) {
      return false;
    }

    //Убирает получившееся значения при нажатии на цифру
    if (+this.inputEl.value === +this.result && keyPressed.match(/\d/)) {
      this.inputEl.value = '';
      return true;
    }

    return true;
  }

  makeCalc() {
    try {
      const tokens = this.tokenizer.tokenize(this.inputEl.value);
      this.result = this.evaluator.evaluate(this.parser.parseToRPN(tokens));
      this.historyEl.textContent = this.inputEl.value + `=${this.result}`;
      this.inputEl.value = roundTo(this.result, 2);
    } catch (e) {
      console.log(e);
      this.historyEl.textContent = 'Error';
    }
  }
}
