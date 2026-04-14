import * as React from 'react';
import { View, Text } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from '@react-navigation/elements';


 export const dados = [{
  id: 0,
  name: 'Pastel',
  preco: '8,0R$',
  img: <Image
  style={{
    width: 51,
    height: 51,
    resizeMode: 'contain',
  }}
  source={{
    uri: 'https://hiperpan.com/wp-content/uploads/2024/07/Pastel-de-Feira.png',
  }}
/>
}, {
  id: 1,
  name: 'Moranga',
  preco: '14,0R$',
  img: <Image
  style={{
    width: 51,
    height: 51,
    resizeMode: 'contain',
  }}
  source={{
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6ae-CnBgJnMnGU2fto3DqLXEgUOdJd3jClg&s',
  }}
/>
}, {
  id: 2,
  name: 'Sola de sapato',
  preco: '0,67R$',
  img: <Image
  style={{
    width: 51,
    height: 51,
    resizeMode: 'contain',
  }}
  source={{
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6E-Z55muddi46s1Mh3pD746C4R6vFTISNEg&s',
  }}
/>
}];



