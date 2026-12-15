import React, { useContext } from "react";
import Board from "./Board";
import MatchContextProvider from "./context/MatchContextProvider";
import { PlayerContext, type PlayerContextType } from "./context/PlayerContext";
import { CellValues, PlayerTypes } from "./types";

export default function TicTacToe() {
  const { player, switchPlayer, switchSymbol, symbol }: PlayerContextType =
    useContext(PlayerContext)!;

  const playerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { value } = e.target;

    switchPlayer(
      value === "ALGORITHM" ? PlayerTypes.ALGORITHM : PlayerTypes.HUMAN,
    );
  };
  const symbolChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { value } = e.target;
    switchSymbol(value === "CROSS" ? CellValues.CROSS : CellValues.NOT);
  };

  return (
    <MatchContextProvider>
      <div>
        <fieldset>
          <legend>Play Against:</legend>
          <label htmlFor="playerOptionOne">Algorithm</label>
          <input
            type="radio"
            name="playerOptionOne"
            checked={player === PlayerTypes.ALGORITHM}
            value={PlayerTypes.ALGORITHM}
            onChange={playerChange}
          />
          <label htmlFor="playerOptionTwo">Human</label>
          <input
            type="radio"
            onChange={playerChange}
            name="playerOptionTwo"
            checked={player === PlayerTypes.HUMAN}
            value={PlayerTypes.HUMAN}
          />
        </fieldset>
      </div>
      <div>
        <fieldset>
          <legend>Choose Symbol:</legend>
          <label htmlFor="SymbolOptionOne">X</label>
          <input
            checked={symbol === CellValues.CROSS}
            type="radio"
            onChange={symbolChange}
            name="SymbolOptionOne"
            value={CellValues.CROSS}
          />
          <label htmlFor="SymbolOptionTwo">O</label>
          <input
            type="radio"
            name="SymbolOptionTwo"
            checked={symbol === CellValues.NOT}
            onChange={symbolChange}
            value={CellValues.NOT}
          />
        </fieldset>
      </div>
      <div className="game">
        <Board />
      </div>
    </MatchContextProvider>
  );
}
