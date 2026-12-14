import "./App.css";
import PlayerContextProvider from "./tictactoe/context/PlayerContextProvider";
import TicTacToe from "./tictactoe/TicTacToe";

export default function App() {
  return (
    <>
      <PlayerContextProvider>
        <TicTacToe />
      </PlayerContextProvider>
    </>
  );
}
