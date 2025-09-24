import { Text, View } from "react-native";
import { styles } from "./style.js";

export default function Title() {
  return (
    <View>
      <Text style={styles.titulo}>Calculadora IMC</Text>
    </View>
  );
}
