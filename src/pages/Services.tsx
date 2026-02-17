import { Link } from "react-router-dom";

const items = [
  { title: "Economy", desc: "Affordable rides for everyday travel." },
  { title: "Premium", desc: "More comfort, newer vehicles, top-rated drivers." },
  { title: "XL / Group", desc: "Extra seats for families, teams, and luggage." },
  { title: "Airport", desc: "Flight-friendly pickup times and luggage space." },
  { title: "Scheduled", desc: "Book ahead for important appointments." },
  { title: "Accessible", desc: "Wheelchair accessible options (extendable)." },
];

export default function Services() {
  return (
    <section className="hero">
      <h1>Services</h1>
      <p>Pick the ride type that fits your needs.</p>

      <div className="grid cols-3" style={{ marginTop: 14 }}>
        {items.map((x) => (
          <div className="card" key={x.title}>
            <h2>{x.title}</h2>
            <p>{x.desc}</p>
          </div>
        ))}
      </div>

      <div className="button-row">
        <Link className="btn primary" to="/book">Book a Ride</Link>
      </div>
    </section>
  );
}
