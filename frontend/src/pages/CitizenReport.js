// src/pages/CitizenReport.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CitizenReport.css"; // similar styling as AddEvent

function CitizenReport() {
  const [formData, setFormData] = useState({
    location: "",
    date: "",
    description: "",
    problemType: "",
    duration: "",
  });

  const [media, setMedia] = useState([]);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle media upload
  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileURLs = files.map((file) => URL.createObjectURL(file));
    setMedia([...media, ...fileURLs]);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reports", {
        formData,
        media,
      });
      alert("Report submitted successfully!");
      navigate("/citizenreports"); // you can create this page later to list all reports
    } catch (err) {
      console.error(err);
      alert("Failed to submit report. Try again.");
    }
  };

  return (
    <div className="citizenreport-container">
      <h2>Submit a Citizen Report</h2>

      <form onSubmit={handleSubmit} className="citizenreport-form">
        <div className="form-columns">
          {/* LEFT COLUMN */}
          <div className="form-column">
            <label>Location:</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter location"
              required
            />

            <label>Media (optional):</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleMediaUpload}
            />
            <div className="media-preview">
              {media.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`upload-${i}`}
                  style={{ width: "150px", margin: "5px" }}
                />
              ))}
            </div>

            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="form-column">
            <label>Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue"
              required
            />

            <label>Type of Problem:</label>
            <input
              type="text"
              name="problemType"
              value={formData.problemType}
              onChange={handleChange}
              placeholder="E.g., Pollution, Deforestation"
              required
            />

            <label>For How Long:</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="E.g., 2 weeks, 3 months"
              required
            />
          </div>
        </div>

        <button type="submit" className="create-btn">
          SUBMIT REPORT
        </button>
      </form>
    </div>
  );
}

export default CitizenReport;
