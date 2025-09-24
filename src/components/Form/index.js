import { Button, Text, TextInput, View } from "react-native";
import { styles } from "./style";

export default function Form() {
  return (
    <View style={styles.formContext}>
      <View style={styles.form}>
        <Text style={styles.formLabel}>Altura:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 1.75"
          keyboardType="numeric"
        />

        <Text style={styles.formLabel}>Peso:</Text>
        <TextInput 
        placeholder="Ex: 75.435" 
        keyboardType="numeric"></TextInput>
        <Button title="Calcular" onPress={() => {}}></Button>
      </View>
    </View>
  );
}
