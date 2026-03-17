import React from "react";
import ReactDOM from "react-dom/client";

import { AuthContextProvider } from "./context/AuthContext";
import { FlashcardContextProvider } from "./context/FlashcardContext";

import App from "./App.jsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthContextProvider>
      <FlashcardContextProvider>
        <App />
      </FlashcardContextProvider>
    </AuthContextProvider>
  </React.StrictMode>,
);
