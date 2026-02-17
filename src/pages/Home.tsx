import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="badge">🚕 Fast • Safe • Reliable</span>
        <h1>Book a taxi in minutes.</h1>
        <p>
          MetroCab is a React starter taxi booking experience: pick a service, choose pickup & dropoff,
          and we’ll simulate a booking confirmation.
        </p>
        <div className="button-row">
          <Link className="btn primary" to="/book">Book a Ride</Link>
          <Link className="btn" to="/services">Explore Services</Link>
        </div>
      </section>

      <section style={{ marginTop: 16 }} className="grid cols-3">
        <div className="card">
          <h2>Transparent pricing</h2>
          <p>Choose from economy, premium, XL, airport, scheduled, or accessible.</p>
        </div>
        <div className="card">
          <h2>Driver updates</h2>
          <p>Starter UI ready for live tracking integration later.</p>
        </div>
        <div className="card">
          <h2>Business ready</h2>
          <p>Add accounts, invoicing, and dispatch workflows next.</p>
        </div>
      </section>
    </>
  );
}
