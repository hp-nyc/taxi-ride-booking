import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="hero">
      <h1>Contacts</h1>
      <p>Questions, feedback, or partnership inquiries—reach us here.</p>

      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <h2>Support</h2>
          <p><strong>Email:</strong> support@metrocab.example</p>
          <p><strong>Phone:</strong> (555) 555-0100</p>
          <p className="help">This is placeholder content for your starter app.</p>
        </div>

        <div className="card">
          <h2>Office</h2>
          <p>123 Starter Ave<br />New York, NY</p>
          <p><strong>Hours:</strong> Mon–Fri, 9am–6pm</p>
        </div>
      </div>

      <div className="button-row">
        <Link className="btn" to="/services">See Services</Link>
        <Link className="btn primary" to="/book">Book a Ride</Link>
      </div>
    </section>
  );
}
