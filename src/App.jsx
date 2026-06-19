import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Auth from "./components/Auth";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
