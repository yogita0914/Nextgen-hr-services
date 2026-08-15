import { Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Employers from "./pages/Employers";
import Candidates from "./pages/Candidates";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#07111f] text-white">

      {/* ================= HEADER ================= */}
      <Header />

      {/* ================= MAIN CONTENT ================= */}
      <main>
        <Routes>

          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* About Us */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* Services */}
          <Route
            path="/services"
            element={<Services />}
          />

          {/* All Jobs */}
          <Route
            path="/jobs"
            element={<Jobs />}
          />

          {/* Individual Job Details */}
          <Route
            path="/jobs/:id"
            element={<JobDetails />}
          />

          {/* For Employers */}
          <Route
            path="/employers"
            element={<Employers />}
          />

          {/* For Candidates */}
          <Route
            path="/candidates"
            element={<Candidates />}
          />

          {/* Contact */}
          <Route
            path="/contact"
            element={<Contact />}
          />

        </Routes>
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />

    </div>
  );
}

export default App;