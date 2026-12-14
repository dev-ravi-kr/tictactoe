/* eslint-disable @typescript-eslint/no-unused-vars */
import { createContext } from "react";
import {
  CellValues,
  PlayerTypes,
  type CellValue,
  type PlayerType,
} from "../types";

export interface PlayerContextType {
  player: PlayerType;
  symbol: string;

  switchPlayer: (p: PlayerType) => void;
  switchSymbol: (s: CellValue) => void;
}

export const PlayerContext = createContext<PlayerContextType>({
  player: PlayerTypes.HUMAN,
  symbol: CellValues.CROSS,
  switchPlayer: (p: PlayerType) => {},
  switchSymbol: (s: CellValue) => {},
});
