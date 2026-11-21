import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="auth-section">
      <h2>404</h2>
      <p>இந்தப் பக்கம் கிடைக்கவில்லை.</p>
      <p className="hint">
        <Link to="/">முகப்புக்குத் திரும்புங்கள்</Link>
      </p>
    </section>
  );
}

export default NotFound;
