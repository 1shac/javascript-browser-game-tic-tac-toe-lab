console.log('App is running!');
/*-------------------------------- Constants --------------------------------*/
function checkForWinner(){
    const winningCombos=[
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // columns
        [0,4,8],[2,4,6]          // diagonals
    ];
    return winningCombos.some(combo => 
        combo.every(idx => board[idx]===turn)
    );
}


/*---------------------------- Variables (state) ----------------------------*/
// represents a 3x3 board, empty squares are '' or null` 
let board;  
// whose turn is it? can be 'X' or 'O'. 'X' starts first
let turn;
// the winner of the game, can be 'X', 'O', or 'T' (tie)
let winner; 
// tracks whether the game is ended in a tie 
let tie; 


/*------------------------ Cached Element References ------------------------*/
const squareEls=document.querySelectorAll('.square');
const messageEl=document.querySelector('#message');
const resetBtnEl=document.querySelector('#resetBtn');
console.log(squareEls);


/*-------------------------------- Functions --------------------------------*/
function init(){
    board=['','','','','','','','',''];
    turn='X';
    winner=null;
    tie=false;
    render();
}

function render(){
    //render the board
    board.forEach(function(mark, index){
        squareEls[index].textContent=mark;
    });
    //render the message
    if(winner){
        messageEl.textContent=`Congrats ${winner}, you win!`;
    } else if(tie){
        messageEl.textContent=`It's a tie!`;
    } else {
        messageEl.textContent=`It's ${turn}'s turn`;
    }
}

function handleClick(evt){
    const sqIdx=parseInt(evt.target.id.replace('sq',''));
    //check if the square is already marked or if there's a winner
    if(board[sqIdx] || winner) return;
    //mark the square
    board[sqIdx]=turn;
    //check for a winner
    if(checkForWinner()){
        winner=turn;
    } else if(board.every(sq => sq)){
        tie=true;
    } else {
        //switch turns
        turn=turn==='X' ? 'O' : 'X';
    }
    render();
}
    


function resetGame(){
    init();
}

/*----------------------------- Initializing -------------------------------*/
init();
//



/*----------------------------- Event Listeners -----------------------------*/
updateboard();
squareEls.forEach(sq => sq.addEventListener('click', handleClick));
resetBtnEl.addEventListener('click', resetGame); 

updateMessage();



//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.

