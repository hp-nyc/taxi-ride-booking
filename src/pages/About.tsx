export default function About() {
  return (
    <section className="hero">
      <h1>About Us</h1>
      <p>
        MetroCab is a lightweight React starter taxi booking site. It demonstrates multi-page navigation
        (via React Router), a booking workflow, and basic validation you can extend into a full stack application.
      </p>

      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <h2>Our mission</h2>
          <p>Make transportation easy to request, simple to dispatch, and clear to manage.</p>
        </div>
        <div className="card">
          <h2>What’s next</h2>
          <p>Add login, payments, driver location tracking, and admin dispatch tools.</p>
        </div>
      </div>
    </section>
  );
}
