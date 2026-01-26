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

    return {
        getBoard, 
        markBoard,
        resetBoard,
    }
})()

const gameController = (() => {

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
        const board = gameBoard.getBoard()
        for (combo of winningCombo) {
            let a = board[combo[0]]
            let b = board[combo[1]]
            let c = board[combo[2]]
            
            if (a !== '' && a === b && b === c) {
                return true
            }
        }
     }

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

    const availableSpots = () => {
        const board = gameBoard.getBoard()
        return board.some((mark) => mark === '')
    }

    const takeTurn = (index) => {
        const board = gameBoard.getBoard()
        if (board[index] === '') {
            gameBoard.markBoard(index, currentPlayer.mark)
            
            if (checkForWinner() === true ) {
                displayController.displayResults(currentPlayer.name)
            }

            else if (availableSpots() !== true) {
                displayController.displayResults('tied')
            }

            else {
                switchPlayer()
                displayController.displayTurn(currentPlayer.name)
            }
        }  
    }

    const restartGame = () => {
        switchPlayer()
        const resultsDiv = document.querySelector('.game-results')
        gameBoard.resetBoard()
        displayController.drawBoard()
        resultsDiv.textContent = `${currentPlayer.name}'s Turn`

    }

    return {
        takeTurn,
        updatePlayerName,
        currentPlayer, 
        restartGame

    }
})()

const displayController = (() => {

    const hideInput = () => {
        document.querySelector('div.start-game').style.display = 'none';
    }

    const updateNames = () => {
        const resultsDiv = document.querySelector('.game-results')
        const playerOneInput = document.querySelector('#player-one').value
        gameController.updatePlayerName('playerOne', playerOneInput)
        const playerTwoInput = document.querySelector('#player-two').value
        gameController.updatePlayerName('playerTwo', playerTwoInput)
        drawBoard()
        resultsDiv.textContent = `${gameController.currentPlayer.name}'s Turn`
        hideInput()
    }    

    const startGameBtn = document.querySelector('#start-game')
    startGameBtn.addEventListener('click', () => {
            updateNames()
    })

    const drawBoard = () => {
        const board = gameBoard.getBoard()
        const container = document.querySelector('.gameboard')
        container.textContent = ''
        board.forEach((mark, index) => {
            const newButton = document.createElement('button')
            const container = document.querySelector('.gameboard')
            newButton.classList = 'spot'
            newButton.id = `${index}`
            newButton.addEventListener('click', () => {
                gameController.takeTurn(index)
                newButton.textContent = board[index]
            })
            container.appendChild(newButton)
        })

    }

    const displayResults = (result) => {
        const resultsDiv = document.querySelector('.game-results')
        const container = document.querySelector('.gameboard');
        const rematchBtn = document.createElement('button');
        container.textContent = '';
        if (result === 'tied') {
            resultsDiv.textContent = 'Tied'
        }
        else {
            resultsDiv.textContent = `${result} wins!`
        }
        rematchBtn.classList.add('rematch-button')
        rematchBtn.textContent = 'Play Again'
        rematchBtn.addEventListener('click', () => gameController.restartGame())
        container.appendChild(rematchBtn)
    }    

    const displayTurn = (name) => {
        const resultsDiv = document.querySelector('.game-results')
        resultsDiv.textContent = `${name}'s Turn`
    }

    return {
        drawBoard, 
        displayResults, 
        displayTurn
    }
})()

