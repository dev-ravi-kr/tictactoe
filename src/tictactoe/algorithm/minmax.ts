import {
  CellValues,
  MatchResults,
  PlayerTypes,
  type CellValue,
} from "../types";
import { checkWinner } from "./checkWin";

export default function minmax(
  board: CellValue[],
  depth: number,
  isMaximizing: boolean,
): number {
  /**
   * the algorithem needs to know which player it is,
   * the algorithm also needs to know the current state of the game
   */
  const result = checkWinner(board);
  if (result === PlayerTypes.HUMAN) {
    return -10 + depth;
  }
  if (result === PlayerTypes.ALGORITHM) {
    return 10 - depth;
  }
  if (result === MatchResults.DRAW) {
    return 0;
  }

  if (isMaximizing) {
    let bestscore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === CellValues.EMPTY) {
        board[i] = CellValues.NOT;
        const score = minmax(board, depth + 1, false);
        board[i] = CellValues.EMPTY;
        bestscore = Math.max(score, bestscore);
      }
    }
    return bestscore;
  } else {
    let bestscore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === CellValues.EMPTY) {
        board[i] = CellValues.CROSS;
        const score = minmax(board, depth + 1, true);
        board[i] = CellValues.EMPTY;
        bestscore = Math.min(score, bestscore);
      }
    }
    return bestscore;
  }
}

export function findBestMove(
  board: CellValue[],
  algorithm: CellValue = CellValues.NOT,
): number {
  // const human: CellValue =
  //   algorithm === CellValues.NOT ? CellValues.CROSS : CellValues.NOT;

  let bestscore = -Infinity;
  let bestmove = -1;

  for (let i = 0; i < 9; i++) {
    if (board[i] === CellValues.EMPTY) {
      board[i] = algorithm;
      const score = minmax(board, 0, false);
      board[i] = CellValues.EMPTY;

      if (score > bestscore) {
        bestscore = score;
        bestmove = i;
      }
    }
  }
  return bestmove;
}
