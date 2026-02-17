import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Booking = {
  service: string;
  pickup: string;
  dropoff: string;
  date: string;   // yyyy-mm-dd
  time: string;   // hh:mm
  name: string;
  passengers: string;
  email: string;
  phone: string;
  notes: string;
};

type Errors = Partial<Record<keyof Booking, string>>;

const initial: Booking = {
  service: "",
  pickup: "",
  dropoff: "",
  date: "",
  time: "",
  name: "",
  passengers: "1",
  email: "",
  phone: "",
  notes: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function normalizePhone(phone: string) {
  return phone.replace(/[^\d+]/g, "").trim();
}

function isValidPhone(phone: string) {
  const p = normalizePhone(phone);
  return /^(\+?\d{10,15})$/.test(p);
}

function combineDateTime(dateStr: string, timeStr: string) {
  const [yyyy, mm, dd] = dateStr.split("-").map(Number);
  const [hh, min] = timeStr.split(":").map(Number);
  return new Date(yyyy, mm - 1, dd, hh, min, 0, 0);
}

export default function BookRide() {
  const [booking, setBooking] = useState<Booking>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<Booking | null>(null);

  const now = useMemo(() => new Date(), []);

  function setField<K extends keyof Booking>(key: K, value: Booking[K]) {
    setBooking((b) => ({ ...b, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" })); // clear on edit
  }

  function validate(b: Booking): Errors {
    const e: Errors = {};

    if (!b.service) e.service = "Please choose a service.";

    const pickup = b.pickup.trim();
    const dropoff = b.dropoff.trim();

    if (!pickup) e.pickup = "Pickup location is required.";
    else if (pickup.length < 3) e.pickup = "Pickup location looks too short.";

    if (!dropoff) e.dropoff = "Dropoff location is required.";
    else if (dropoff.length < 3) e.dropoff = "Dropoff location looks too short.";

    if (pickup && dropoff && pickup.toLowerCase() === dropoff.toLowerCase()) {
      e.dropoff = "Dropoff must be different from pickup.";
    }

    if (!b.date) e.date = "Please select a date.";
    if (!b.time) e.time = "Please select a time.";

    if (b.date && b.time) {
      const when = combineDateTime(b.date, b.time);
      const minLeadMs = 5 * 60 * 1000;
      if (when.getTime() < now.getTime() + minLeadMs) {
        e.time = "Please choose a time at least 5 minutes from now.";
      }
    }

    const name = b.name.trim();
    if (!name) e.name = "Your name is required.";
    else if (name.length < 2) e.name = "Name looks too short.";

    const email = b.email.trim();
    if (!email) e.email = "Email is required.";
    else if (!isValidEmail(email)) e.email = "Please enter a valid email.";

    const phone = b.phone.trim();
    if (!phone) e.phone = "Phone number is required.";
    else if (!isValidPhone(phone)) e.phone = "Use 10–15 digits (optionally starting with +).";

    return e;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitted(null);

    const e = validate(booking);
    setErrors(e);

    const hasErrors = Object.values(e).some(Boolean);
    if (hasErrors) return;

    // In a real app: POST booking to backend. For now: show a confirmation.
    setSubmitted(booking);
    setBooking(initial);
  }

  return (
    <section className="hero">
      <h1>Book a Ride</h1>
      <p>Fill out the details below. This starter form validates inputs and shows a confirmation message.</p>

      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <h2>Booking details</h2>

          <form onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="service">Service</label>
              <select
                id="service"
                name="service"
                value={booking.service}
                onChange={(e) => setField("service", e.target.value)}
                aria-invalid={Boolean(errors.service)}
              >
                <option value="">Choose a service…</option>
                <option value="economy">Economy</option>
                <option value="premium">Premium</option>
                <option value="xl">XL / Group</option>
                <option value="airport">Airport</option>
                <option value="scheduled">Scheduled</option>
                <option value="accessible">Accessible</option>
              </select>
              {errors.service ? <div className="error">{errors.service}</div> : null}
            </div>

            <div className="field">
              <label htmlFor="pickup">Pickup location</label>
              <input
                id="pickup"
                name="pickup"
                type="text"
                placeholder="e.g., 5th Ave & W 34th St"
                value={booking.pickup}
                onChange={(e) => setField("pickup", e.target.value)}
                aria-invalid={Boolean(errors.pickup)}
              />
              {errors.pickup ? <div className="error">{errors.pickup}</div> : null}
            </div>

            <div className="field">
              <label htmlFor="dropoff">Dropoff location</label>
              <input
                id="dropoff"
                name="dropoff"
                type="text"
                placeholder="e.g., JFK Terminal 4"
                value={booking.dropoff}
                onChange={(e) => setField("dropoff", e.target.value)}
                aria-invalid={Boolean(errors.dropoff)}
              />
              {errors.dropoff ? <div className="error">{errors.dropoff}</div> : null}
            </div>

            <div className="grid cols-2">
              <div className="field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={booking.date}
                  onChange={(e) => setField("date", e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date ? <div className="error">{errors.date}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="time">Time</label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  value={booking.time}
                  onChange={(e) => setField("time", e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                />
                {errors.time ? <div className="error">{errors.time}</div> : null}
              </div>
            </div>

            <div className="grid cols-2">
              <div className="field">
                <label htmlFor="name">Rider name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={booking.name}
                  onChange={(e) => setField("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <div className="error">{errors.name}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="passengers">Passengers</label>
                <select
                  id="passengers"
                  name="passengers"
                  value={booking.passengers}
                  onChange={(e) => setField("passengers", e.target.value)}
                >
                  {["1","2","3","4","5","6"].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <div className="help">Tip: XL recommended for 5–6 riders.</div>
              </div>
            </div>

            <div className="grid cols-2">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={booking.email}
                  onChange={(e) => setField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <div className="error">{errors.email}</div> : null}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 555-0100"
                  value={booking.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone ? <div className="error">{errors.phone}</div> : null}
              </div>
            </div>

            <div className="field">
              <label htmlFor="notes">Notes (optional)</label>
              <textarea
                id="notes"
                name="notes"
                placeholder="Any special instructions?"
                value={booking.notes}
                onChange={(e) => setField("notes", e.target.value)}
              />
            </div>

            <button className="btn primary" type="submit">Confirm Booking</button>

            {Object.values(errors).some(Boolean) ? (
              <div className="error" style={{ marginTop: 12 }}>
                Please fix the highlighted fields and try again.
              </div>
            ) : null}

            {submitted ? (
              <div className="success" style={{ marginTop: 12 }}>
                <strong>Booking confirmed (demo)!</strong>
                <div className="help" style={{ marginTop: 6 }}>
                  Service: <strong>{submitted.service}</strong><br />
                  Pickup: <strong>{submitted.pickup}</strong><br />
                  Dropoff: <strong>{submitted.dropoff}</strong><br />
                  When: <strong>{submitted.date} {submitted.time}</strong><br />
                  Rider: <strong>{submitted.name}</strong>
                </div>
              </div>
            ) : null}
          </form>
        </div>

        <div className="card">
          <h2>What happens next?</h2>
          <p>
            In a full app, you’d send this form to a backend endpoint, create a ride request,
            and dispatch a nearby driver. For now, we validate inputs and show a confirmation.
          </p>
          <p className="help">
            To extend this: add pricing estimates, map autocomplete, and a backend API for storing bookings.
          </p>
          <div className="button-row">
            <Link className="btn" to="/services">Compare services</Link>
            <Link className="btn" to="/contact">Need help?</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
