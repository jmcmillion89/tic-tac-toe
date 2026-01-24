const gameBoard = (() => {
    let board = 
    ['', '', '',
     '', '', '', 
     '', '', ''
    ];
    
    const getBoard = () => {
        return board
    }

    const markBoard = (index, mark) => {
        board[index] = mark
    }

    const resetBoard = () => {
        board = board.map(() => '')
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

     const availableSpots = board.some((mark) => {return mark === ''})

     const checkForWinner = () => {
        for (combo of winningCombo) {
            let a = board[combo[0]]
            let b = board[combo[1]]
            let c = board[combo[2]]
            
            if (a !== '' && a === b && b === c) {
                return true
            }
        }
     }

    return {
        getBoard, 
        markBoard,
        resetBoard,
        availableSpots,
        checkForWinner,
    }
})()


/* This will include the players and their choices
Create players and marks
Handle rounds
Declare winner

*/
const gameController = (() => {

    const updatePlayerName = (playerName, newName) => {
        if (newName !== '') {
        playerName === 'playerOne' ? playerOne.name = newName : playerTwo.name = newName
        }
    }

    const createPlayer = (name, mark) => {
        return {name, mark}
    }
    
    let playerOne = createPlayer('Player One', 'X')
    let playerTwo = createPlayer('Player Two', 'O')

    let currentPlayer = playerOne

    const switchPlayer = () => {
        currentPlayer = currentPlayer === playerOne ? playerTwo : playerOne
    }

    const takeTurn = (index) => {
        const board = gameBoard.getBoard()
        if (board[index] === '') {
            gameBoard.markBoard(index, currentPlayer.mark)
            
            if (gameBoard.checkForWinner() === true ) {
                console.log(`${currentPlayer.name} wins`)
            }

            if (gameBoard.availableSpots !== true) {
                console.log('Tied')
            }

            else {
                switchPlayer()
            }
        }  
    }

    return {
        takeTurn,
        updatePlayerName,

    }
})()


// This will only affect the dom.
const displayController = (() => {

    const board = gameBoard.getBoard()

    const startGameBtn = document.querySelector('#start-game')
    startGameBtn.addEventListener('click', () => {
            updateNames()
            drawBoard
    })

    const updateNames = () => {
        const playerOneInput = document.querySelector('#player-one').value
        gameController.updatePlayerName('playerOne', playerOneInput)
        const playerTwoInput = document.querySelector('#player-two').value
        gameController.updatePlayerName('playerTwo', playerTwoInput)
    }    

    const drawBoard = (() => {
        board.forEach((mark, index) => {
            const newButton = document.createElement('button')
            const container = document.querySelector('.gameboard')
            newButton.classList = 'spot'
            newButton.id = `${index}`
            console.log(mark)
            container.appendChild(newButton)
        })

    })();

    const spots = document.querySelectorAll('.spot')
    spots.forEach((spot) => {
        spot.addEventListener('click', (e) => {
            gameController.takeTurn(e.target.id)
            e.target.textContent = board[e.target.id]

        })
    })

    return {
        drawBoard,
    }
})()

