import * as React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from '@react-navigation/elements';
import { dados } from './data/data';
//importação de dados
function HomeScreen() {
  const navigation = useNavigation();
// função de navegação da tela inicial(login), contem input, texto e botao de navegação para dados
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
       <Text style={styles.texto}>Digite suas informações</Text>
            <TextInput style={styles.input} placeholder="E-mail"/>
            <TextInput style={styles.input} placeholder="Senha"/>
      <Button onPress={() => navigation.navigate('Dados')}>
       Entrar
      </Button>
    </View>
  );
}

function DetailsScreen() {
  //função com lista e botao bara voltar a tela de login(map da lista não funciona)
  const listItems = dados.map(dados =>
    <li key={dados.id}></li>
  );
  const navigation = useNavigation();

  return (
    
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ul>{listItems}</ul>;
      <Button onPress={() => navigation.popTo('Login')}>Tela inicial</Button>

    </View>
  );
}

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Login',
  screens: {
    Login: HomeScreen,
    Dados: DetailsScreen,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}
//estilos
const styles = StyleSheet.create({
  container: {
    marginTop: 50,
  },
  texto: {
    color: '#188ba2ff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  input: {
    color: '#83add8ff',
    fontSize: 20,
  },
});