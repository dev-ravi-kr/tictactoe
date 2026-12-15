/* eslint-disable @typescript-eslint/no-unused-vars */
import { createContext } from "react";
import { type CellValue, type PlayerType } from "../types";

export interface PlayerContextType {
  player: PlayerType;
  symbol: string;

  switchPlayer: (p: PlayerType) => void;
  switchSymbol: (s: CellValue) => void;
}

export const PlayerContext = createContext<PlayerContextType | undefined>(
  undefined,
);
