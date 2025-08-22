import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddEvent.css";
import Header from "../components/Header"; // adjust path
import axios from "axios";

function AddEvent() {
    const [formData, setFormData] = useState({
        eventName: "",
        organization: "",
        contactPerson: "",
        phone: "",
        email: "",
        location: "",
        description: "",
        date: "",
        time: "",
        goal: "",
        category: "",
    });

  const [media, setMedia] = useState([]);
  const navigate = useNavigate();

  const handleChange = (e) => {
  const { name, value } = e.target;
  
  if (name === "phone") {
    // Allow only numbers
    if (/^\d*$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    }
  } else {
    setFormData({ ...formData, [name]: value });
  }
};


  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileURLs = files.map((file) => URL.createObjectURL(file));
    setMedia([...media, ...fileURLs]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/events", {
        formData,
        media
      });
      alert("Event Created Successfully!");
      navigate("/currentactivities");
    } catch (err) {
      console.error(err);
      alert("Failed to create event. Try again.");
    }
  };

  return (
    <div className="addevent-container">
      <h2>Create New Event</h2>

      <form onSubmit={handleSubmit} className="addevent-form">
        <div className="form-columns">
          {/* LEFT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Add Media</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleMediaUpload}
              />
              <div className="media-preview">
                {media.map((src, i) => (
                  <img key={i} src={src} alt={`upload-${i}`} />
                ))}
              </div>
            </div>

            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

            <label>Time:</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />

            <label>Goal:</label>
            <input
              type="text"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
            />

            <label>Category:</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>
              <option value="cleanup">Cleanup</option>
              <option value="awareness">Awareness</option>
              <option value="fundraising">Fundraising</option>
              <option value="research">Research</option>
            </select>
          </div>

          {/* RIGHT COLUMN */}
          <div className="form-column">
            <label>Event Name:</label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              placeholder="Enter Event Name"
              required
            />

            <label>Organization:</label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              placeholder="Name of Organization"
              required
            />

            <input
              type="text"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              placeholder="Contact Person (Optional)"
            />

            <input
              type="tel"
              pattern="[0-9]{10}"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone No."
              maxLength={10}
              onInvalid={(e) =>
                e.target.setCustomValidity("Please enter a 10 digit phone number")
              }
              onInput={(e) => e.target.setCustomValidity("")}
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />

            <label>Location:</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter location"
            />

            <label>Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>
        </div>

        <button type="submit" className="create-btn">
          CREATE EVENT
        </button>
      </form>
    </div>
  );
}

export default AddEvent;
