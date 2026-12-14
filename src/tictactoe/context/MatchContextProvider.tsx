import type React from "react";
import { MatchContext } from "./MatchContext";
import { useState } from "react";

export default function MatchContextProvider({
  children,
}: React.PropsWithChildren) {
  const [moveHistory, setMoveHistory] = useState<number[]>([]);
  const makeMove = (cellPosition: number) => {
    
    if (moveHistory.includes(cellPosition)) return;
    setMoveHistory((prev) => [...prev, cellPosition]);
  };

  return (
    <MatchContext.Provider value={{ moveHistory, makeMove }}>
      {children}
    </MatchContext.Provider>
  );
}
