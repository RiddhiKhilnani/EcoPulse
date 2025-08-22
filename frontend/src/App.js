// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";  // Header component
import AddEvent from "./pages/AddEvent";
import CurrentActivities from "./pages/CurrentActivities";
import LandingPage from "./pages/LandingPage";
import CitizenReport from "./pages/CitizenReport";
import LearningModule from "./pages/LearningModule"; // Import LearningModule

function App() {
  return (
    <Router>
      <Header /> {/* Header will show on all pages */}
      <Routes>
        <Route path="/" element={<LandingPage />} />   {/* Default landing page */}
        <Route path="/landing" element={<LandingPage />} /> {/* Optional alternative path */}
        <Route path="/addevent" element={<AddEvent />} />
        <Route path="/currentactivities" element={<CurrentActivities />} />
        <Route path="/citizenreport" element={<CitizenReport />} />
        <Route path="/learningmodules" element={<LearningModule />} /> {/* Learning Module page */}
      </Routes>
    </Router>
  );
}

export default App;
