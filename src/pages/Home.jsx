
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">YOUR HEALTH, OUR PRIORITY</span>

          <h1>
            Better Health Starts
            <br />
            With <span>Better Care</span>
          </h1>

          <p>
            Book your appointment with trusted doctors.
            Get quality healthcare with a simple booking process.
          </p>

          <Link to="/book" className="btn">
            Book Appointment →
          </Link>
        </div>

        <div className="hero-image">
          <div className="doctor-icon">🩺</div>
          <h2>Trusted Healthcare</h2>
          <p>Professional doctors. Better care.</p>
        </div>
      </section>

      <section className="services">
        <h2>Our Services</h2>
        <p>Choose the care you need</p>

        <div className="service-grid">
          <div className="service-card">
            <span>🫀</span>
            <h3>Cardiology</h3>
            <p>Heart health and specialist consultations.</p>
          </div>

          <div className="service-card">
            <span>🧠</span>
            <h3>Neurology</h3>
            <p>Expert care for brain and nervous system.</p>
          </div>

          <div className="service-card">
            <span>🩺</span>
            <h3>General Medicine</h3>
            <p>Everyday health checkups and consultations.</p>
          </div>

          <div className="service-card">
            <span>🦷</span>
            <h3>Dentistry</h3>
            <p>Professional dental health services.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
