import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./pages/Home";
import Individuals from "./pages/Individuals";
import GlobalHeader from "./components/GlobalHeader";
import { GlobalFooter } from "./components/GlobalFooter";

const App: React.FC = () => {
  return (
    <Router>
      <GlobalHeader />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/individuals" element={<Individuals />} />
      </Routes>

      <GlobalFooter />
    </Router>
  );
};

export default App;
