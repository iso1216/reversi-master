import type { Dispatch, SetStateAction } from "react";
import { CheckReverse } from "./checkReverse";
import type { BoardState } from "../types";

export const ReverseCpu = (
  board: BoardState,
  player: boolean,
  flg: number,
  setFlg?: Dispatch<SetStateAction<boolean>>
): BoardState => {
  const pickList: [number, number][] = [];
  // 置ける場所の探索
  board.forEach((row, rowIndex) =>
    row.forEach((cell, cellIndex) => {
      if (cell === "pick") pickList.push([rowIndex, cellIndex]);
    })
  );

  if (pickList.length === 0 && flg === Infinity) {
    setFlg?.(true);
    return board;
  } // CPUの置ける場所がないかつ、プレイヤーがpassしていた場合flgを変更してreturn
  // CPUが置ける場所がない場合の処理
  else if (pickList.length === 0) {
    alert("相手がパスしました");
    // プレイヤーが置ける場所の判定
    const checkList: [number, number][] = [];
    board.forEach((row, rowIndex) =>
      row.forEach((cell, cellIndex) => {
        if (cell === !player) checkList.push([rowIndex, cellIndex]);
      })
    );
    if (checkList.length === 0) return board;
    checkList.forEach(([ci, cj]) => {
      board = CheckReverse(board, ci, cj, player);
    });

    return board;
  }

  // CPUが置ける場所の処理
  const randomIndex = Math.floor(Math.random() * pickList.length); // 石が置ける場所からランダムで一か所を選択
  const i = pickList[randomIndex][0];
  const j = pickList[randomIndex][1];
  board[i][j] = player;
  board = board.map((row) =>
    row.map((cell) => (cell === "pick" ? "empty" : cell))
  );

  // 方向を定義: [x増分, y増分]
  const directions: [number, number][] = [
    [-1, -1], // 上左
    [-1, 0], // 上
    [-1, 1], // 上右
    [0, -1], // 左
    [0, 1], // 右
    [1, -1], // 下左
    [1, 0], // 下
    [1, 1], // 下右
  ];

  // 各方向に対して処理を実行
  directions.forEach(([dx, dy]) => {
    let x = i + dx;
    let y = j + dy;
    const tilesToFlip: [number, number][] = [];

    // 盤面の範囲内かつ反対のプレイヤーの石が続く間ループ
    while (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === !player) {
      tilesToFlip.push([x, y]);
      x += dx;
      y += dy;
    }

    // ループを抜けた後、自分の石で挟まれているか確認
    if (x >= 0 && x < 8 && y >= 0 && y < 8 && board[x][y] === player) {
      // 挟まれている石を反転
      tilesToFlip.forEach(([flipX, flipY]) => {
        board[flipX][flipY] = player;
      });
    }
  });

  // 置ける場所の確認
  const checkList: [number, number][] = [];
  board.forEach((row, rowIndex) =>
    row.forEach((cell, cellIndex) => {
      if (cell === !player) checkList.push([rowIndex, cellIndex]);
    })
  );
  if (checkList.length === 0) return board;

  checkList.forEach(([ci, cj]) => {
    board = CheckReverse(board, ci, cj, player);
  });

  return board;
};
