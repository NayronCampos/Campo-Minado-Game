import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import params from '../params';
import { themes } from '../../themes/themes'
import Mine from './Mine'
import Flag from './flag'
import flag from './flag';

export default props => {
    const { mined, opened, nearMines, exploded, flagged } = props // Desestruturação de props

    const styleField = [styles.field] // Array de estilos

    if (opened) styleField.push(styles.opened)
    if (exploded) styleField.push(styles.exploded)
    if (flagged) styleField.push(styles.flagged, styles.regular) // Se tiver flag, tem que ser regular, mesmo que esteja aberto ou explodido
    if (styleField.length === 1) styleField.push(styles.regular) // Apenas um estilo = regular

    let color = null
    if (nearMines >0){
        if(nearMines == 1) color = '#1c75a5'
        if(nearMines === 2) color = "#043c5a"
        if(nearMines === 3) color = "#065027"
        if(nearMines === 4) color = "#18e054"
        if(nearMines === 5) color = "#727723"
        if(nearMines === 6) color = "#d5ff05"
        if(nearMines === 7) color = "#c1480f"
        if(nearMines === 8) color = "#641005"


    }

    return (
        <View style={styleField}>
            {!mined && opened && nearMines > 0 ?
                <Text style = {[styles.label, {color: color}]}>{nearMines}</Text> :false
            }
            {mined && opened ? <Mine /> : false}
            {flagged && !opened ? <Flag /> : false}

        </View>
    )
}



const styles = StyleSheet.create({
    field:{
        height: params.blockSize,
        width: params.blockSize,
        borderWidth: params.borderSize,
    },
    regular:{
        backgroundColor: themes.colors.icon,
        borderLeftColor: themes.colors.primary,
        borderTopColor: themes.colors.primary,
        borderRightColor: themes.colors.secondary,
        borderBottomColor: themes.colors.secondary,
    },
    opened:{
        backgroundColor: themes.colors.open,
        borderColor: '#777',
        alignItems: 'center',
        justifyContent: 'center',
    },

    exploded:{
        backgroundColor: "red",
        borderColor: "red",
    },

    flagged:{
        backgroundColor: themes.colors.primary,
        borderColor: themes.colors.primary,
    },

    label:{
        fontWeight: 'bold',
        fontSize: params.fontSize,
    },

})