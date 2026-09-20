import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Features from "../pages/Landing/Features";
import HowItWorks from "../pages/Landing/HowItWorks";
import About from "../pages/Landing/About";
import Contact from "../pages/Landing/Contact";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import Upload from "../pages/Upload/Upload";
import History from "../pages/History/History";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import Result from "../pages/Result/Result";
import PatientInfo from "../pages/PatientInfo/PatientInfo";
import Education from "../pages/Education/Education";
import FAQ from "../pages/FAQ/FAQ";
import NotFound from "../pages/NotFound/NotFound";

function AppRoutes() {
  return (
    <Routes>

      {/* Landing */}
      <Route path="/" element={<Landing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/history" element={<History />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/result" element={<Result />} />
      
      {/* New Pages */}
      <Route path="/patient-info" element={<PatientInfo />} />
      <Route path="/education" element={<Education />} />
      <Route path="/faq" element={<FAQ />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRoutes;