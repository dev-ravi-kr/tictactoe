/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import { PlayerContext } from "./PlayerContext";
import {
  CellValues,
  PlayerTypes,
  type CellValue,
  type PlayerType,
} from "../types";

export default function PlayerContextProvider({
  children,
}: React.PropsWithChildren) {
  const [player, setPlayer] = useState<PlayerType>(PlayerTypes.ALGORITHM);
  const [symbol, setSymbol] = useState<CellValue>(CellValues.CROSS);
  const switchPlayer = (p: PlayerType) => {
    setPlayer((_) => p);
  };
  const switchSymbol = (s: CellValue) => {
    setSymbol((_) => s);
  };

  return (
    <>
      <PlayerContext.Provider
        value={{ player, symbol, switchPlayer, switchSymbol }}
      >
        {children}
      </PlayerContext.Provider>
    </>
  );
}
