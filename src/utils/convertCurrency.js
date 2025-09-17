// export function convertCurrency(amount) {
//   return (parseFloat(amount) * rate).toFixed(2);
// }

export function convertCurrency(amount, rate) {
  if (!amount || !rate) return 0;
  return (Number(amount) * rate).toFixed(2);
}
