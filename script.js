const gameBoard = (() => {
    let board = 
    ['', '', '',
     '', '', '', 
     '', '', ''
    ];
    
    const getBoard = () => {
        return board
    }

    const markBoard = (spot, mark) => {
        board[spot] = mark
    }

    const resetBoard = () => {
        board = board.map(() => "")
    }

    const winningCombo =
    [[0, 1, 2], 
     [3, 4, 5], 
     [6, 7, 8], 
     [0, 3, 6], 
     [1, 4, 7], 
     [2, 5, 8], 
     [0, 4, 8], 
     [2, 4, 6]
     ]

     const checkForWinner = () => {
        winningCombo.forEach((combo) => {
            let a = combo[0]
            let b = combo[1]
            let c = combo[2]
            
            if (board[a] !== '' && board[a] === board[b] && board[b] === board[c]){
                return true
            }
        })

     }

    return {
        getBoard, 
        markBoard,
        resetBoard,
        checkForWinner
    }
})()


/* This will include the players and their choices
Create players and marks
Handle rounds
Declare winner

*/
const gameController = (() => {

    return {


    }
})()


// This will only affect the dom.
const displayController = (() => {

    return {

    }
})