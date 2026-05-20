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
import AboutUs from "./pages/AboutUs";
import News from "./pages/News";
import Blog from "./pages/Blog";
import Career from "./pages/Career";
import Benefits from "./pages/Benefits";
import CareerMain from "./components/CareerMain";
import FAQ from "./pages/Faq";
import HowToApply from "./pages/HowToApply";
import SmeLoans from "./pages/SmeLoans";
import VisaInfinite from "./pages/VisaInfinite";
import VisaInfiniteMain from "./components/VisaInfiniteMain";
import Service from "./pages/Service";
import Social from "./pages/Social";
import McGold from "./pages/McGold";
import McGoldMain from "./components/McGoldMain";
import McService from "./pages/McService";
import McSocial from "./pages/McSocial";
import GlobalChat from "./components/GlobalChat";
import Loans from "./pages/Loans";
import VisaGold from "./pages/VisaGold";
import VisaGoldMain from "./components/VisaGoldMain";
import Deposits from "./pages/Deposits";
import DepositsMain from "./components/DepositsMain";
import Info from "./pages/Info";
import Calculation from "./pages/Calculation";
import CalculationMain from "./components/CalculationMain";
import Metal from "./pages/Metal";
import Resident from "./pages/Resident";
import Transfers from "./pages/Transfers";
import TransfersMain from "./components/TransfersMain";
import Systems from "./pages/Systems";
import Securities from "./pages/Securities";
import SecuritiesMain from "./components/SecuritiesMain";
import Bonds from "./pages/Bonds";
import Hkd from "./pages/Hkd";
import Repo from "./pages/Repo";
import Evocainvest from "./pages/Evocainvest";
import EvocaSalary from "./pages/EvocaSalary";
import EvocaBank from "./pages/EvocaBank";
import Repayment from "./pages/Repayment";
import EarlyRepayment from "./pages/EarlyRepayment";
import RegularRepayment from "./pages/RegularRepayment";
import AccountReplenishment from "./pages/AccountReplenishment";
import CardReplenishment from "./pages/CardReplenishment";
import InternationalOperators from "./pages/InternationalOperators";
import InternationalOperatorForm from "./pages/InternationalOperatorForm";
import Utilities from "./pages/Utilities";
import WiFi from "./pages/WiFi";
import RoadPolice from "./pages/RoadPolice";
import Organisations from "./pages/Organisations";
import Structure from "./pages/Structure";
import ShareHolders from "./pages/ShareHolders";
import Management from "./pages/Management";
import Partners from "./pages/Partners";
import Awards from "./pages/Awards";
import Reviews from "./pages/Reviews";
import CSR from "./pages/CSR";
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
        <Route path="/evocabank" element={<EvocaBank />} />
        <Route path="/evocabank/repayment" element={<Repayment />} />
        <Route path="/evocabank/repayment/early" element={<EarlyRepayment />} />
        <Route
          path="/evocabank/repayment/regular"
          element={<RegularRepayment />}
        />
        <Route
          path="/evocabank/account-replenishment"
          element={<AccountReplenishment />}
        />
        <Route
          path="/evocabank/card-replenishment"
          element={<CardReplenishment />}
        />

        <Route
          path="/international-operators"
          element={<InternationalOperators />}
        />
        <Route
          path="/international-operators/:operatorName"
          element={<InternationalOperatorForm />}
        />

        <Route path="/utilities" element={<Utilities />} />
        <Route path="/utilities/:utilitySlug" element={<Utilities />} />

        <Route path="/internet-tv" element={<WiFi />} />
        <Route path="/internet-tv/:providerSlug" element={<WiFi />} />

        <Route path="/road-police" element={<RoadPolice />} />
        <Route path="/road-police/:ticketSlug" element={<RoadPolice />} />

        <Route path="/loan-organizations" element={<Organisations />} />
        <Route
          path="/loan-organizations/:orgSlug"
          element={<Organisations />}
        />
        <Route
          path="/loan-organizations/:orgSlug/:typeSlug"
          element={<Organisations />}
        />

        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/about-us/structure" element={<Structure />} />
        <Route path="/about-us/shareholders" element={<ShareHolders />} />
        <Route path="/about-us/management" element={<Management />} />
        <Route path="/about-us/partners" element={<Partners />} />
        <Route path="/about-us/awards" element={<Awards />} />
        <Route path="/about-us/reviews" element={<Reviews />} />
        <Route path="/about-us/csr" element={<CSR />} />
        <Route path="/news" element={<News />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/career" element={<Career />}>
          <Route index element={<CareerMain />} />
          <Route path="benefits" element={<Benefits />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="how-to-apply" element={<HowToApply />} />
        </Route>

        <Route path="/sme-loans" element={<SmeLoans />} />

        <Route path="/cards" element={<VisaInfinite />}>
          <Route index element={<VisaInfiniteMain />} />
          <Route path="main" element={<Loans />} />
          <Route path="service" element={<Service />} />
          <Route path="social" element={<Social />} />
          <Route path="evoca-benefits" element={<Benefits />} />
        </Route>

        <Route path="/mc-gold" element={<McGold />}>
          <Route index element={<McGoldMain />} />
          <Route path="main" element={<Loans />} />
          <Route path="service" element={<McService />} />
          <Route path="social" element={<McSocial />} />
          <Route path="evoca-benefits" element={<Benefits />} />
        </Route>

        <Route path="/visa-gold" element={<VisaGold />}>
          <Route index element={<VisaGoldMain />} />
          <Route path="main" element={<Loans />} />
          <Route path="service" element={<Service />} />
          <Route path="social" element={<Social />} />
          <Route path="evoca-benefits" element={<Benefits />} />
        </Route>

        <Route path="/deposits" element={<Deposits />}>
          <Route index element={<DepositsMain />} />
          <Route path="info" element={<Info />} />
        </Route>

        <Route path="/calculation" element={<Calculation />}>
          <Route index element={<CalculationMain />} />
          <Route path="metal" element={<Metal />} />
          <Route path="resident" element={<Resident />} />
        </Route>

        <Route path="/transfers" element={<Transfers />}>
          <Route index element={<TransfersMain />} />
          <Route path="systems" element={<Systems />} />
        </Route>

        <Route path="/securities" element={<Securities />}>
          <Route index element={<SecuritiesMain />} />
          <Route path="bonds" element={<Bonds />} />
          <Route path="hkd" element={<Hkd />} />
          <Route path="repo" element={<Repo />} />
          <Route path="evocainvest" element={<Evocainvest />} />
        </Route>
        <Route path="/evoca-salary" element={<EvocaSalary />} />
      </Routes>

      <GlobalChat />
      <GlobalFooter />
    </Router>
  );
};

export default App;
