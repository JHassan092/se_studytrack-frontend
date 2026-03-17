import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import LoginForm from "./features/auth/LoginForm";
import Dashboard from "./features/dashboard/Dashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
