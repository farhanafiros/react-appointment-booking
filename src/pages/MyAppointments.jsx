
import { useState } from "react";

function MyAppointments() {
  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("appointments")) || [];
  });

  function cancelAppointment(id) {
    const updated = appointments.filter(
      (appointment) => appointment.id !== id
    );

    setAppointments(updated);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );
  }

  return (
    <div className="appointments-page">
      <h1>My Appointments</h1>
      <p>Manage your scheduled appointments here.</p>

      {appointments.length === 0 ? (
        <div className="empty">
          <h2>No Appointments Yet</h2>
          <p>Your booked appointments will appear here.</p>
        </div>
      ) : (
        <div className="appointment-grid">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment.id}>
              <span className="status">{appointment.status}</span>

              <h2>{appointment.name}</h2>

              <p>
                <strong>Doctor:</strong> {appointment.doctor}
              </p>

              <p>
                <strong>Date:</strong> {appointment.date}
              </p>

              <p>
                <strong>Time:</strong> {appointment.time}
              </p>

              <p>
                <strong>Email:</strong> {appointment.email}
              </p>

              <p>
                <strong>Phone:</strong> {appointment.phone}
              </p>

              <p>
                <strong>Message:</strong> {appointment.message || "None"}
              </p>

              <button
                className="cancel-btn"
                onClick={() => cancelAppointment(appointment.id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
