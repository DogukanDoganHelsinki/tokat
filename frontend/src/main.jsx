import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
import Homepage from "./Homepage/Homepage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Homepage />
  </StrictMode>
);
