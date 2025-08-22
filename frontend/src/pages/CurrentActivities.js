import React, { useEffect, useState } from "react";
// import Header from "../components/Header"; <- REMOVE THIS
import axios from "axios";

function CurrentActivities() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events");
        setEvents(res.data);
      } catch (err) {
        console.error("Failed to fetch events:", err);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      {events.length === 0 ? (
        <h2>No events created yet</h2>
      ) : (
        <div>
          <h2>Current Activities</h2>
          {events.map((event, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                margin: "15px 0",
                borderRadius: "8px",
              }}
            >
              <h3>{event.formData.eventName}</h3>
              <p>
                <strong>Organization:</strong> {event.formData.organization}
              </p>
              <p>
                <strong>Contact:</strong> {event.formData.contactPerson} (
                {event.formData.phone})
              </p>
              <p>
                <strong>Email:</strong> {event.formData.email}
              </p>
              <p>
                <strong>Location:</strong> {event.formData.location}
              </p>
              <p>
                <strong>Date:</strong> {event.formData.date}
              </p>
              <p>
                <strong>Time:</strong> {event.formData.time}
              </p>
              <p>
                <strong>Goal:</strong> {event.formData.goal}
              </p>
              <p>
                <strong>Category:</strong> {event.formData.category}
              </p>
              <p>
                <strong>Description:</strong> {event.formData.description}
              </p>

              {event.media && event.media.length > 0 && (
                <div>
                  <h4>Media:</h4>
                  {event.media.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`event-${i}`}
                      style={{ width: "150px", margin: "5px" }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CurrentActivities;
