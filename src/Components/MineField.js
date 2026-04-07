import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Field from './Field';

export default props => {
    const rows = props.board.map((row, r) => { // Para cada linha, retorna um array de colunas
        const columns = row.map((column, c) => { // Para cada coluna, retorna um campo
            return <Field {...column} key={c} /> // Passa as propriedades do campo para o componente Field
        })
        return <View key={r} style ={{flexDirection: "row"}}>{columns}</View>
    })
    return <View style={styles.container}>{rows}</View>
}

const styles = StyleSheet.create({
    container: {
        //flexDirection: 'row',
        backgroundColor: '#EEE',
    },
})