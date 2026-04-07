import { Dimensions } from 'react-native';

const params = {
    blockSize: 30,
    borderSize: 5,
    fontSize: 15,
    headerRatio: 0.15, // Representa o cabeçalho, parte da tela que não é ocupada pelo tabuleiro
    difficultLevel: 0.1, // Representa a quantidade de bombas, 10% do total de campos

    getColumnsAmount() { // Calcula a quantidade de colunas que cabem na tela
        const width = Dimensions.get('window').width; 
        return Math.floor(width / this.blockSize); // Floor arrendonda pra baixo
    },

    getRowsAmount() { // Calcula a quantidade de linhas que cabem na tela 
        const totalHeight = Dimensions.get('window').height;
        const boardHeight = totalHeight * (1 - this.headerRatio);
        return Math.floor(boardHeight / this.blockSize); // Floor arredonda pra baixo pra não correr o risco de passar do limite da tela
    }
}

export default params;