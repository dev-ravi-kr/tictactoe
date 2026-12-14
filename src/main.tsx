import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Analytics } from "@vercel/analytics/react";

let root = document.getElementById("root");

if (!root) {
  root = document.createElement("div");
  root.setAttribute("id", "root");
  document.querySelector("body")?.appendChild(root);
}

createRoot(root).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
);
