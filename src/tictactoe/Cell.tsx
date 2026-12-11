import React from "react";
import { CellValues } from "./types";

interface CellProps {
  children: React.ReactNode | React.ReactNode[];
  handler: CallableFunction;
}

export default function Cell({ children, handler }: CellProps) {
  const clickEventHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handler();
  };

  return (
    <button className="square" onClick={clickEventHandler}>
      {children === CellValues.EMPTY
        ? "."
        : children === CellValues.CROSS
          ? "X"
          : "O"}
    </button>
  );
}
