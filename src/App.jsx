import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



export default function App(){
  const [player, setPlayer] = useState("X");
  const [board, setBoard] = useState(Array(10).fill(null));
  const [win, setWin] = useState(false);
  const [turn, setTurn] = useState(1);
  const [draw, setDraw] = useState();

  function handleClick(e) {
    if (win) return;
   

    setTurn(turn + 1);

    const pattern = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
      [1, 4, 7],
      [2, 5, 8],
      [3, 6, 9],
      [1, 5, 9],
      [3, 5, 7]
    ];

    if (board[e.target.id] === null) {
      const nextBoard = [...board];
      nextBoard[e.target.id] = player;
      setBoard(nextBoard);

    nextBoard.includes(null) ? setDraw('') : setDraw("Draw!")

      for (let i = 0; i < pattern.length; i++) {
        const [a, b, c] = pattern[i];
        if (
          nextBoard[a] &&
          nextBoard[a] === nextBoard[b] &&
          nextBoard[b] === nextBoard[c]
        ) {
          setWin(true);
          return;
        }
      }

      if (turn === 9) {
        setDraw("Draw!");
      }

      setPlayer(player === "X" ? "O" : "X");
    }
  }

  return (
    <div id="outer">
      <h3>{win && draw!='Draw!' ? `${player} wins! :D` : ``}
      {draw=="Draw!" ? `${draw}` : ''}
      {win==false && draw!='Draw!' ? `Player turn: ${player}` : ''}
      </h3>
      

      <div id="board">
        <button id="1" className="square" onClick={handleClick}>
          <span className={board[1] === "X" ? "x" : board[1] === "O" ? "o" : ""}>
            {board[1]}
          </span>
        </button>

        <button id="2" className="square" onClick={handleClick}>
          <span className={board[2] === "X" ? "x" : board[2] === "O" ? "o" : ""}>
            {board[2]}
          </span>
        </button>

        <button id="3" className="square" onClick={handleClick}>
          <span className={board[3] === "X" ? "x" : board[3] === "O" ? "o" : ""}>
            {board[3]}
          </span>
        </button>

        <button id="4" className="square" onClick={handleClick}>
          <span className={board[4] === "X" ? "x" : board[4] === "O" ? "o" : ""}>
            {board[4]}
          </span>
        </button>

        <button id="5" className="square" onClick={handleClick}>
          <span className={board[5] === "X" ? "x" : board[5] === "O" ? "o" : ""}>
            {board[5]}
          </span>
        </button>

        <button id="6" className="square" onClick={handleClick}>
          <span className={board[6] === "X" ? "x" : board[6] === "O" ? "o" : ""}>
            {board[6]}
          </span>
        </button>

        <button id="7" className="square" onClick={handleClick}>
          <span className={board[7] === "X" ? "x" : board[7] === "O" ? "o" : ""}>
            {board[7]}
          </span>
        </button>

        <button id="8" className="square" onClick={handleClick}>
          <span className={board[8] === "X" ? "x" : board[8] === "O" ? "o" : ""}>
            {board[8]}
          </span>
        </button>

        <button id="9" className="square" onClick={handleClick}>
          <span className={board[9] === "X" ? "x" : board[9] === "O" ? "o" : ""}>
            {board[9]}
          </span>
        </button>
      </div>

      <button
        id="reset"
        onClick={() => {
          setBoard(Array(10).fill(null));
          setTurn(1);
          setWin(false);
          setPlayer("X");
          setDraw("");
        }}
      >
        Reset Game
      </button>
    </div>
  );
}