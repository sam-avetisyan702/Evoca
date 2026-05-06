import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./pages/Home";
import Individuals from "./pages/Individuals";
import GlobalHeader from "./components/GlobalHeader";
import { GlobalFooter } from "./components/GlobalFooter";
import IndividualsMain from "./components/IndividualsMain";
import CreditScorePage from "./pages/CreditScore";
import ImportantInfo from "./pages/ImportantInfo";
import PaymentGrid from "./pages/PaymentGrid";
import Business from "./pages/Business";
const App: React.FC = () => {
  return (
    <Router>
      <GlobalHeader />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/individuals" element={<Individuals />}>
          <Route index element={<IndividualsMain />} />
          <Route path="credit-score" element={<CreditScorePage />} />
          <Route path="important-info" element={<ImportantInfo />} />
        </Route>
        <Route path="/business" element={<Business />} />
        <Route path="/instant-payments" element={<PaymentGrid />} />
      </Routes>

      <GlobalFooter />
    </Router>
  );
};

export default App;
