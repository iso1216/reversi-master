import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Home from "./components/Home";
import Game from "./components/vs/Game";
import { Reverse } from "./game/reverse";
import Result from "./components/Result";
import GameCpu from "./components/cpu/Game";
import { ReverseCpu } from "./game/reverseCpu";
import type { BoardState, Cell } from "./types";

const createEmptyBoard = (): BoardState =>
  Array.from({ length: 8 }, () => Array<Cell>(8).fill("empty"));

const App = () => {
  // 盤と手番の作成
  const [board, setBoard] = useState<BoardState>(createEmptyBoard);
  const [player, setPlayer] = useState<boolean>(true);

  // 対人用handleClick
  const handleClick = (i: number, j: number) => {
    // pickの削除
    const newBoard = board.map((row) =>
      row.map((cell) => (cell === "pick" ? "empty" : cell))
    );
    // passしたかの判定
    if (isFinite(i)) newBoard[i][j] = player;
    setBoard(Reverse(newBoard, i, j, player));
    setPlayer(!player);
  };
  const handleClickCpu = (
    i: number,
    j: number,
    setFlg?: Dispatch<SetStateAction<boolean>>
  ) => {
    // pickの削除
    const newBoard = board.map((row) =>
      row.map((cell) => (cell === "pick" ? "empty" : cell))
    );
    // passしたかの判定
    if (isFinite(i)) newBoard[i][j] = true;
    setBoard(Reverse(newBoard, i, j, player));
    setPlayer(!player);
    // CPUの操作
    setTimeout(() => {
      // 盤面が埋まっていた場合return
      if (!board.flat().some((cell) => cell === "pick" || cell === "empty"))
        return;
      setBoard(ReverseCpu(newBoard, false, i, setFlg));
      setPlayer(true);
    }, 1000);
  };

  // 盤面の初期化
  const startGame = () => {
    const newBoard = createEmptyBoard();
    newBoard[3][3] = true;
    newBoard[3][4] = false;
    newBoard[4][3] = false;
    newBoard[4][4] = true;
    newBoard[3][5] = "pick";
    newBoard[2][4] = "pick";
    newBoard[4][2] = "pick";
    newBoard[5][3] = "pick";
    setBoard(newBoard);
    setPlayer(true);
  };

  return (
    <Box display={"flex"} justifyContent={"center"}>
      <Router>
        <Routes>
          <Route path="/" element={<Home startGame={startGame} />} />
          <Route
            path="/reversi-master"
            element={<Home startGame={startGame} />}
          />
          <Route
            path="/game"
            element={
              <Game board={board} handleClick={handleClick} player={player} />
            }
          />
          <Route
            path="/cpu"
            element={
              <GameCpu
                board={board}
                handleClickCpu={handleClickCpu}
                player={player}
              />
            }
          />
          <Route path="/result" element={<Result board={board} />} />
        </Routes>
      </Router>
    </Box>
  );
};

export default App;
