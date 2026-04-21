import { BrowserRouter as Router } from 'react-router-dom';
import React from 'react';
import Home from './pages/Home';
import GlobalHeader from "./components/GlobalHeader";
const App: React.FC = () => {
  return (
    <Router>
      <GlobalHeader/>
      <Home />
    </Router>
  );
};
export default App;
