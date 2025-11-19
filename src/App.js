import { useState } from "react";

// Displays a square on the tic-tac-toe grid. Displays 9 clickable squares total in this case.
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// xIsNext is for whose turn it is
// squares represents the array of 9 board positions
// onPlay updates game state
function Board({ xIsNext, squares, onPlay }) {
  // Determines what to do when boxes are clicked.
  // if a square already has a value, or if the game has a winner, it won't change
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    // Makes copy of board array
    const nextSquares = squares.slice();
    // if xIsNext is divisible with no remainder by 2, then X is filled.
    // Otherwise, O is filled.
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    // Updates the board
    onPlay(nextSquares);
  }

  // Checks for a winner
  const winner = calculateWinner(squares);
  let status;
  // If there is a winner, displays text and who won.
  if (winner) {
    status = "Winner: " + winner;
    // If there is no winner, displays who the next player is.
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  // THIS IS MY ATTEMPT TO DO PART 2
  const rows = [];
  let counter = 0;

  for (let i = 0; i < 3; i++) {
    const cols = [];
    for (let j = 0; j < 3; j++) {
      cols.push(
        <Square
          key={counter}
          value={squares[counter]}
          onSquareClick={() => handleClick(counter)}
        />
      );
      counter++;
    }
    rows.push(
      <div className="board-row" key={i}>
        {cols}
      </div>
    );
  }

  // Displays status from the section above -- If someone won or whose turn it is.
  // Breaks the board into 3 rows of squares so they aren't in one single line.
  // Each square passes the value and handles a click.
  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

// Top level component
export default function Game() {
  // Stores every board state after each move. Originally begins with null array.
  const [history, setHistory] = useState([Array(9).fill(null)]);
  // Which move we're currently in.
  const [currentMove, setCurrentMove] = useState(0);
  // Whose turn it is determined by even or odd number.
  const xIsNext = currentMove % 2 === 0;
  // Board state at the current move.
  const currentSquares = history[currentMove];

  // If a user chooses to return to an earlier move, cuts off moves made after that selected move.
  // and will add the newest board state to the end of the history (The updated move).
  // Updates the history, and moves you to the newest turn (updated board).
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  // Allows a user to jump through different moves and
  // will update the board to an earlier position
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Sets up the values (description) in the clickable points set up below to jump through moves
  const moves = history.slice(0, currentMove + 1).map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }

    // Actually creates the clickable items for the user to jump through and will reset board when
    // clicked on.
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
        <div>
          <br />
        </div>
        {move === currentMove && (
          <div className="status">You are at move #{currentMove + 1}</div>
        )}
      </li>
    );
  });

  // Displays the board and shows the move history list.
  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

// Has all hard-coded winning combinations and will return an X or an O depending
// on which player met one of these conditions.
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    // If all 3 values are the same in one of these combinations, then return the value of the
    // first, because they have won.
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
