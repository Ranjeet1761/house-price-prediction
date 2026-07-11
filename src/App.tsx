import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import PredictionPage from "./pages/PredictionPage";
import EDAPage from "./pages/EDAPage";
import DashboardPage from "./pages/DashboardPage";
import MapPage from "./pages/MapPage";
import ModelsPage from "./pages/ModelsPage";
import MonitoringPage from "./pages/MonitoringPage";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/prediction" element={<PredictionPage />} />
            <Route path="/eda" element={<EDAPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/monitoring" element={<MonitoringPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
