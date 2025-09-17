import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

export function Button({ variant = "primary", onPress, currency, isSelected }) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isSelected &&
          (variant === "primary"
            ? styles.buttonPrimary
            : styles.buttonSecondary),
      ]}
      onPress={onPress}
      // onPress={() => alert("Olá vc apertou em mim ")}
    >
      <Text style={styles.buttonText}>{currency.code}</Text>
    </TouchableOpacity>
  );
}
