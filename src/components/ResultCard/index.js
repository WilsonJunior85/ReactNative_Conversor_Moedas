import { Text, View } from "react-native";
import { styles } from "../ResultCard/styles";
// import { styles } from "../../../App.Styles";

export function ResultCard({
  exchangeRate,
  result,
  fromCurrency,
  toCurrency,
  currencies,
}) {
  if (result == null || exchangeRate == null) return null;
  const toSymbol = currencies.find(
    (currency) => currency.code === toCurrency
  ).symbol;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Resultado: </Text>
      <Text style={styles.amount}>
        {toSymbol} {result}
      </Text>
      <Text style={styles.rate}>
        Taxa de Câmbio 1: {fromCurrency} = {exchangeRate.toFixed(4)}
        {toCurrency}
      </Text>
    </View>
  );
}
