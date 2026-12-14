import {
  CellValues,
  MatchResults,
  MatchStatuses,
  PlayerTypes,
  type CellValue,
  type MatchResult,
  type PlayerType,
} from "../types";

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(
  board: CellValue[],
): PlayerType | MatchResult | null {
  for (const [a, b, c] of winpatterns) {
    if (
      board[a] !== CellValues.EMPTY &&
      board[a] === board[b] &&
      board[b] === board[c]
    ) {
      return board[a] === CellValues.CROSS
        ? PlayerTypes.HUMAN
        : PlayerTypes.ALGORITHM;
    }
  }
  return board.includes(CellValues.EMPTY) ? null : MatchResults.DRAW;
}

export function isMatchEnd(board: CellValue[]) {
  if (board.every((cell) => cell !== CellValues.EMPTY))
    return MatchStatuses.ENDED;
  if (checkWin(board)) return MatchStatuses.ENDED;
  return MatchStatuses.RUNNING;
}

export function isMatchDraw(board: CellValue[]) {
  const allCellFull: boolean = board.every((cell) => cell !== CellValues.EMPTY);
  const win = checkWin(board);
  return allCellFull && !win;
}

export function checkWin(board: CellValue[]) {
  const playerWin: boolean = winpatterns.some((pattern) =>
    compare(pattern, board),
  );
  return playerWin;
}

function compare(pattern: number[], state: CellValue[]) {
  const [a, b, c] = pattern;

  return (
    state[a] !== CellValues.EMPTY &&
    state[a] === state[b] &&
    state[b] === state[c]
  );
}
