export class Tokenizator {
  constructor() {
    this.regexp = new RegExp(
      [
        `(?<operator>[-+*/^%])`,
        `(?<number>\\d+(\\.\\d+)?)`, 
        `(?<unknown>\\S)`,
      ].join('|'),
      'gi'
    );
  }

  tokenize(expression) {
    const matches = expression.matchAll(this.regexp);
    const tokens = [...matches.map((match) => this.convertToToken(match))];

    const unknown = tokens.filter((token) => token.type === 'unknown');
    if (unknown.length > 0)
      throw new Error(
        `Invalid tokens found: ${unknown.map((token) => token.value).join(', ')}`
      );

    return tokens;
  }

  convertToToken(match) {
    for (const [type, value] of Object.entries(match.groups))
      if (value)
        return {
          type: type,
          value: value,
          start: match.index,
          end: match.index + value.length,
        };

    return null;
  }
}
