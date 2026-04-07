import React, {Component} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import params from './params';
import { themes } from '../themes/themes'
import Icon from 'react-native-vector-icons/MaterialIcons'
import Field from './Components/Field'
import Mine from './Components/Mine'
import Flag from './Components/Flag';
import MineField from './Components/MineField';
import { createMinedBoard } from './functions.js';


export default class App extends Component {

    constructor(props){

        super(props)
        this.state = this.createState()
    }


    minesAmount = () =>{
        const cols = params.getColumnsAmount()
        const rows = params.getRowsAmount()
        return Math.ceil(cols * rows * params.difficultLevel)
    }

    createState = () => {
        const cols = params.getColumnsAmount()
        const rows = params.getRowsAmount()
        return {
            board: createMinedBoard(rows, cols, this.minesAmount()),
        }
    }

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

{/*
            <Field />
            <Field opened={true}/>
            <Field opened nearMines={1}/>
            <Field opened nearMines={6}/>
            <Field opened nearMines={7}/>
            <Field mined/>
            <Field mined opened/>
            <Field mined opened exploded={true}/>
            <Field flagged/>*/}

            <View style= {styles.board}><MineField board = {this.state.board}/></View>


     </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
   
  },

  board: {
    alignItems: 'center',
    backgroundColor: "#AAA",
    },

  title:{
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#dcd093',
    padding: 10,
    borderRadius: 5,
  },
});