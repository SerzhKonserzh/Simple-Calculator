//Округляет до указанного числа знаков после запятой
export function roundTo(num, decimals) {
  const factor = 10 ** decimals;
  if (num >= 0) {
    return parseInt(num * factor + 0.5) / factor;
  } else {
    return parseInt(num * factor - 0.5) / factor;
  }
}