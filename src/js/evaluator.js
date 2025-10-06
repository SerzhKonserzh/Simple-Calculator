export class ExpressionEvaluator {
  constructor(operators) {
    this.operators = operators;
  }

  evaluate(rpn) {
    const stack = [];

    for (const token of rpn) {
      if (token.type === 'number') {
        stack.push(parseFloat(token.value));
      } else if (token.type === 'operator') {
        this.evaluateOperator(token, stack);
      } else
        throw new Error(
          `got invalid token "${token.value}" (${token.start}:${token.end})`
        );
    }

    if (stack.length != 1) throw new Error('expression is invalid');

    return stack[0];
  }

  evaluateOperator(token, stack) {
    const operator = this.operators[token.value];

    if (!operator)
      throw new Error(
        `got unknown operator "${token.value}" (${token.start}:${token.end})`
      );

    if (stack.length < operator.args)
      throw new Error(
        `not enough arguments to evaluate operator "${token.value}" (${token.start}:${token.end})`
      );

    const args = stack.splice(-operator.args);
    stack.push(operator.evaluate(...args));
  }
}
