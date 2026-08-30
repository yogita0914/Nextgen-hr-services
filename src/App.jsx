import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Employers from "./pages/Employers";
import Candidates from "./pages/Candidates";
import Contact from "./pages/Contact";
import AIChatbot from "./components/AIChatbot";

function App() {
  return (
    <div className="min-h-screen bg-white">

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/employers" element={<Employers />} />

        <Route path="/candidates" element={<Candidates />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />
      <AIChatbot />

    </div>
  );
}

export default App;