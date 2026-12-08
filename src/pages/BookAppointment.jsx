
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
    message: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const appointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const newAppointment = {
      ...form,
      id: Date.now(),
      status: "Confirmed"
    };

    appointments.push(newAppointment);

    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );

    alert("Appointment booked successfully!");

    navigate("/appointments");
  }

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Book an Appointment</h1>
        <p>Fill in your details to schedule your visit.</p>

        <form onSubmit={handleSubmit}>
          <label>Patient Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

          <label>Select Doctor / Service</label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            required
          >
            <option value="">Choose a doctor</option>
            <option>Dr. Anjali - Cardiology</option>
            <option>Dr. Rahul - Neurology</option>
            <option>Dr. Meera - General Medicine</option>
            <option>Dr. Arjun - Dentistry</option>
          </select>

          <label>Appointment Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString("en-CA")}
            required
          />

          <label>Appointment Time</label>
          <select
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          >
            <option value="">Choose a time</option>
            <option>09:00 AM</option>
            <option>10:00 AM</option>
            <option>11:00 AM</option>
            <option>12:00 PM</option>
            <option>02:00 PM</option>
            <option>03:00 PM</option>
            <option>04:00 PM</option>
          </select>

          <label>Additional Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Optional message"
          />

          <button type="submit" className="btn">
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
