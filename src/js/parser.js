export class PrattParser {
  constructor() {
    this.operators = {
      '+': 1,
      '-': 1,
      '*': 2,
      '/': 2,
      '%': 3,
    };
  }

  parse(tokens) {
    this.tokens = tokens;
    this.index = 0;
    this.token = this.tokens[0];
    this.rpn = [];

    console.log(this.token);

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

  // получение приоритета токена
  getPrecedence(token) {
    if (token && token.type === 'operator') return this.operators[token.value];

    return 0;
  }

  /*
   * Expression
   *   = Prefix (Infix)*
   */
  parseExpression(precedence = 0) {
    this.parsePrefix();

    while (precedence < this.getPrecedence(this.token)) this.parseInfix();
  }

  /*
   * Infix
   *   = ("+" | "-" | "*" | "/") (Expression)*
   */
  parseInfix() {
    const token = this.consume('operator');
    this.parseExpression(this.operators[token.value]); // парсим выражение с обновлённым приоритетом
    this.rpn.push(token);
  }

  /*
   * Prefix
   *   = Number
   */
  parsePrefix() {
    this.rpn.push(this.consume('number'));
  }
}
