// 2. Design a Multiplayer Sudoku Game

// Question: Design a Sudoku game where:

// Players take turns to play based on a "rotating pin" mechanism.
// The player who fills the last empty cell wins.

// Explanation:

// 1. A shared Sudoku board must be synchronized across multiple players.
// 2. Each player is assigned a turn in a fixed sequence.
// 3. The game ends when the board is full, and the winner is determined.


class MultiplayerSudoku {
    constructor(board, players) {
        this.board = board; // 9x9 Sudoku board
        this.players = players;
        this.currentPlayerIndex = 0;
    }


    makeMove(row, col, value) {
        if (!this.isValidMove(row, col, value)) {
            return;
        }
        this.setCellValue(row,col,value);
        console.log(`Player ${this.players[this.currentPlayerIndex]} made a move`);
        if (!this.isBoardSolved()){
            this.rotateTurn();
        }
        this.checkWinner();
    }

    isValidMove(row, col, value) {
        if (this.getCellValue(row,col)!==0) {
            console.log('Cell already filled');
            return false;
        }

        // check row
        for (let c = 0; c<9; c++) {
            if (this.getCellValue(row,c) === value) {
                console.log('Value already in row');
                return false;
            }
        }

        // check col
        for (let r = 0; r<9; r++) {
            if (this.getCellValue(r,col) === value) {
                console.log('Value already in column');
                return false;
            }
        }

        // check 3x3 box
        let boxRowStart = Math.floor(row/3)*3;
        let boxColStart = Math.floor(col/3)*3;
        for (let r = boxRowStart; r<boxRowStart+3; r++) {
            for (let c = boxColStart; c<boxColStart+3; c++) {
                if (this.getCellValue(r,c) === value) {
                    console.log('Value already in 3x3 box');
                    return false;
                }
            }
        }

        // add logic to check if value is valid in Sudoku rules (row, column, 3x3 box)
        return true;
    }

    rotateTurn() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1)%this.players.length;
    }

    checkWinner() {
        if (this.isBoardSolved()) {
            console.log(`Player ${this.players[this.currentPlayerIndex]} won`);
        } else {
            console.log('No winner yet');
        }
    }

    // private methods
    isBoardSolved() {
        return this.board.every(row => row.every(cell => cell !==0));
    }

    getCellValue(row, col) {
        return this.board[row][col];
    }

    setCellValue(row, col, value) {
        this.board[row][col] = value;
    }



}

// Test case

let board = Array(9).fill().map(() => Array(9).fill(0));
let players = ['1', '2'];

let game = new MultiplayerSudoku(board, players);

game.makeMove(0, 0, 5); // Player 1 makes a move
game.makeMove(0, 0, 3); // cell already filled
game.makeMove(0, 1, 3); // Player 2 makes a move

game.checkWinner();

