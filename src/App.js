import React, {Component} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import params from './params';
import { themes } from '../themes/themes'
import Icon from 'react-native-vector-icons/MaterialIcons'
import Field from './Components/Field'
import Mine from './Components/Mine'
import Flag from './Components/flag';

export default class App extends Component {
  render() {
    return (
      <View style={styles.container}>

        <View style = {styles.title}>
            <Text style={styles.welcome}>CAMPO MINADO</Text>
            <Icon name='warning'  size={23} color = {themes.colors.icon}
            />
        </View>
        
    
            <Text style={styles.instructions}> Tamanho da Grade: {params.getRowsAmount()}x
            {params.getColumnsAmount()}</Text>

            <Field />
            <Field opened={true}/>
            <Field opened nearMines={1}/>
            <Field opened nearMines={6}/>
            <Field opened nearMines={7}/>
            <Field mined/>
            <Field mined opened/>
            <Field mined opened exploded={true}/>
            <Field flagged/>
            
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
    margin: 10,},

  title:{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcd093',
    padding: 10,
    borderRadius: 5,
  },
});