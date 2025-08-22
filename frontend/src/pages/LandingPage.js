import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./LandingPage.css"; // Make your own CSS for styling

// Sample data
const featuredProjects = [
  { name: "Ocean Cleanup", category: "Marine", status: "Ongoing", image: "ocean.jpg" },
  { name: "Tree Plantation", category: "Climate", status: "Ongoing", image: "trees.jpg" },
  { name: "Wildlife Survey", category: "Biodiversity", status: "Completed", image: "wildlife.jpg" },
];

const hotspots = [
  { lat: 28.6139, lng: 77.2090, title: "Deforestation Zone - Delhi" },
  { lat: 19.076, lng: 72.8777, title: "Marine Pollution - Mumbai" },
  { lat: 12.9716, lng: 77.5946, title: "Biodiversity Loss - Bangalore" },
];

function LandingPage() {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero">
        <p>
          Connecting governments, NGOs, researchers, and citizens to take action on climate,
          marine ecosystems, and biodiversity conservation.
        </p>
        <div className="cta-buttons">
          <button onClick={() => window.location.href = "/submit-data"}>Current Statistics</button>
          <button onClick={() => window.location.href = "/projects"}>Explore Projects</button>
          <button onClick={() => window.location.href = "/citizenreport"}>Citizen Reports</button>
          <button onClick={() => window.location.href = "/learningmodules"}>Learning Modules</button>
          <button onClick={() => window.location.href = "/submit-data"}>Resources</button>
          <button onClick={() => window.location.href = "/currentactivities"}>Current Activities</button>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <h2>Quick Access</h2>
        <div className="links-grid">
          <div className="link-card" onClick={() => window.location.href = "/projects"}>
            <h3>Projects</h3>
            <p>Join or monitor ongoing environmental projects.</p>
          </div>
          <div className="link-card" onClick={() => window.location.href = "/submit-data"}>
            <h3>Citizen Reports</h3>
            <p>Upload reports, sightings, and environmental measurements.</p>
          </div>
          <div className="link-card" onClick={() => window.location.href = "/education"}>
            <h3>Education</h3>
            <p>Learn, take challenges, and earn badges for participation.</p>
          </div>
          <div className="link-card" onClick={() => window.location.href = "/dashboard"}>
            <h3>Dashboard</h3>
            <p>View real-time maps, charts, and project progress.</p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {featuredProjects.map((project, i) => (
            <div key={i} className="project-card">
              <img src={project.image} alt={project.name} />
              <h3>{project.name}</h3>
              <p>{project.category} - {project.status}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map Preview */}
      <section className="map-preview">
        <h2>Environmental Hotspots</h2>
        <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: "400px", width: "100%" }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          {hotspots.map((spot, i) => (
            <Marker key={i} position={[spot.lat, spot.lng]}>
              <Popup>{spot.title}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </section>

      {/* Mini Stats */}
      <section className="mini-stats">
        <h2>Platform Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>1200+</h3>
            <p>Reports Submitted</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>Ongoing Projects</p>
          </div>
          <div className="stat-card">
            <h3>30+</h3>
            <p>Active NGOs</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
