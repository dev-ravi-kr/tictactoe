/* eslint-disable @typescript-eslint/no-unused-vars */
import { createContext } from "react";

export interface MatchContextType {
  moveHistory: number[];
  makeMove: (cellPosition: number) => void;
}

export const MatchContext = createContext<MatchContextType>({
  moveHistory: [],
  makeMove: (cellPosition: number) => {},
});
