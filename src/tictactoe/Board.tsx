import { CellValues, MatchStatuses, type CellValue } from "./types";
import Cell from "./Cell";
import { useContext } from "react";
import { MatchContext, type MatchContextType } from "./context/MatchContext";
import { PlayerContext, type PlayerContextType } from "./context/PlayerContext";
import { findBestMove } from "./algorithm/minmax";
import { isMatchEnd } from "./algorithm/checkWin";

const initialCellValues: CellValue[] = new Array(9);
initialCellValues.fill(CellValues.EMPTY);

function boardState(history: number[]): CellValue[] {
  const a = Array.from(initialCellValues);
  history.forEach((pos: number, ind: number) => {
    a[pos] = ind % 2 === 0 ? CellValues.CROSS : CellValues.NOT;
  });

  return a;
}

export default function Board() {
  const { symbol }: PlayerContextType = useContext(PlayerContext)!;
  const match: MatchContextType = useContext(MatchContext)!;
  const cells = initialCellValues.map((_: CellValue, index: number) => {
    return (
      <Cell
        key={index}
        handler={() => {
          if (match.moveHistory.includes(index)) return;
          const b = boardState(match.moveHistory);
          if (isMatchEnd(b) === MatchStatuses.ENDED) return;
          const turn = match.moveHistory.length % 2;
          let moveIndex: number;
          if (turn === 0) {
            if (symbol === CellValues.CROSS) {
              moveIndex = index;
            } else {
              moveIndex = findBestMove(b, CellValues.NOT);
            }
          } else {
            if (symbol === CellValues.CROSS) {
              moveIndex = findBestMove(b, CellValues.NOT);
            } else {
              moveIndex = index;
            }
          }
          match.makeMove(moveIndex);
        }}
      >
        {match.moveHistory.indexOf(index) < 0
          ? CellValues.EMPTY
          : match.moveHistory.indexOf(index) % 2 === 0
            ? CellValues.CROSS
            : CellValues.NOT}
      </Cell>
    );
  });

  return <div className="board">{cells}</div>;
}
