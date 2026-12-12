import "./App.css";
import TicTacToe from "./tictactoe/TicTacToe";
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      hello from app
      <TicTacToe />
      <Analytics />
    </>
  );
}
