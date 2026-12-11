import type React from "react";
import Board from "./Board";
import Cell from "./Cell";
import { useState } from "react";
import {
  CellValues,
  MatchStatuses,
  Players,
  type CellValue,
  type MatchState,
} from "./types";
import { isMatchEnd } from "./algorithm/checkWin";
import { findBestMove } from "./algorithm/minmax";

const initialBoardState: CellValue[] = [
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
  CellValues.EMPTY,
];

export default function TicTacToe() {
  const [state, setState] = useState<MatchState>({
    board: initialBoardState,
    turn: Players.HUMAN,
    status: "CERATED",
  });

  const algorithmMove = () => {
    if (state.status === MatchStatuses.ENDED) return;
    if (state.turn !== Players.ALGORITHM) return;

    setState((prev) => {
      const i = findBestMove(
        prev.board.map((item) => item),
        CellValues.NOT,
      );
      const b = prev.board.map((cell, index) => {
        if (index === i && cell === CellValues.EMPTY) {
          return CellValues.NOT;
        }
        return cell;
      });
      return {
        board: b,
        status: isMatchEnd(b),
        turn: Players.HUMAN,
      };
    });
  };

  const humanMove = (i: number) => {
    if (state.status === MatchStatuses.ENDED) return;
    if (state.turn !== Players.HUMAN) return;
    setState((prev) => {
      let a = false;
      const b = prev.board.map((cell, index) => {
        if (index === i && cell === CellValues.EMPTY) {
          a = true;
          return CellValues.CROSS;
        }
        return cell;
      });
      if (!a) return prev;

      return {
        status: isMatchEnd(b),
        board: b,
        turn: Players.ALGORITHM,
      };
    });
  };

  const cells: React.ReactNode[] = state.board.map((cur, i) => {
    return (
      <Cell
        key={i}
        handler={
          state.turn === Players.HUMAN
            ? () => humanMove(i)
            : () => algorithmMove()
        }
      >
        {cur}
      </Cell>
    );
  });

  return (
    <div className="game">
      <Board>{cells}</Board>
      {state.status === MatchStatuses.ENDED && <h1>game end</h1>}
    </div>
  );
}
