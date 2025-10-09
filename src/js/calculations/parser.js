export class Parser {
  constructor() {
    this.operatorsPriority = {
      '+': 1,
      '-': 1,
      '*': 2,
      '/': 2,
      '~': 3,
      '%': 4,
    };
  }

  //Преобразует выражение в формат обратной польсокй записи
  parseToRPN(tokens) {
    this.tokens = tokens;
    this.index = 0;
    this.token = this.tokens[0];
    this.rpn = [];

    this.parseExpression();

    if (this.index < this.tokens.length)
      throw new Error(
        `extra tokens after end of expression (${this.token.start})`
      );

    return this.rpn;
  }

  consume(type) {
    const token = this.token;
    console.log(token);
    if (token === null)
      throw new Error(`unexpected end of input, expected ${type}`);

    if (token.type !== type)
      throw new Error(
        `unexpected token: "${token.value}", expected ${type} (${token.start}:${token.end})`
      );

    this.token =
      ++this.index < this.tokens.length ? this.tokens[this.index] : null;
    return token;
  }

  getPriority(token) {
    if (token && token.type === 'operator') return this.operatorsPriority[token.value];

    return 0;
  }

  /*
   * Expression
   *   = Prefix (Infix)*
   */
  parseExpression(priority = 0) {
    this.parsePrefix();

    while (priority < this.getPriority(this.token)) this.parseInfix();
  }

  /*
   * Infix
   *   = ("+" | "-" | "*" | "/") (Expression)*
   */
  parseInfix() {
    const token = this.consume('operator');
    this.parseExpression(this.operatorsPriority[token.value]); // парсим выражение с обновлённым приоритетом
    this.rpn.push(token);
  }

  /*
   * Prefix
   *   = Number
   */
  parsePrefix() {
    if (this.token?.type === 'operator' && this.token.value === '-') {
      this.parseUnaryExpression();
      return;
    }

    this.rpn.push(this.consume('number'));
  }

  parseUnaryExpression() {
    const token = this.consume('operator');
    token.value = '~'; // заменяем на унарный минус
    this.parseExpression(this.operatorsPriority[token.value]);
    this.rpn.push(token);
  }
}
