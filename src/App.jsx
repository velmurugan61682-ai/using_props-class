import { Routes, Route} from "react-router-dom";

import Nav from "./components/Nav";
import Home from "./pages/Home";
import AptitudePages from "./pages/AptitudePages";
import CommunicationPage from "./pages/CommunicationPage";
import TechnicalPage from "./pages/TechnicalPage";

function App() {
  return (
    <>
    <header>
      <Nav/>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aptitude" element={<AptitudePages />} />
        <Route path="/communication" element={<CommunicationPage />} />
        <Route path="/technical" element={<TechnicalPage />} />
      </Routes>
    </main>

      
    </>
  );
}

export default App;
