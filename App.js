import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Title from './src/components/Title';
import Form from './src/components/form';
import Main from './src/components/Main';

export default function App() {
  return (
    <View style={styles.container}>
      <Title></Title>
      <Form></Form>
      <Main></Main>
      <Text>Bem vindo a Calculadora IMC</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
