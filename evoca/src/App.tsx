import { BrowserRouter as Router } from 'react-router-dom';
import React from 'react';
import Home from './pages/Home';
import GlobalHeader from "./components/GlobalHeader";
import GlobalFooter from "./components/GlobalFooter";
const App: React.FC = () => {
  return (
    <Router>
      <GlobalHeader/>
      <Home />
      <GlobalFooter/>
    </Router>
  );
};
export default App;
