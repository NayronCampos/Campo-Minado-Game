import React, {Component} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import params from './params';

export default class App extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.welcome}>Iniciando mines!</Text>
        <Text style={styles.instructions}> Tamanho da Grade: {params.getRowsAmount()}  
        x {params.getColumnsAmount()}</Text>
        </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  welcome: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
});