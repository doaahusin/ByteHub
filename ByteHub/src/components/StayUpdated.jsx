import { useState } from "react";
import "./css/StayUpdated.css";

function StayUpdated() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("You're subscribed! 🎉");
    setEmail("");
  };

  return (
    <section id="stay-updated" className="stay-updated">
      <div className="stay-content">
        <span className="stay-label">STAY UPDATED</span>

        <h2>
          Stay Ahead of the <span>Tech World.</span>
        </h2>

        <p>
          Get the latest technology news, trends, and updates delivered straight
          to your inbox.
        </p>

        <form className="subscribe-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">
            Subscribe <span>→</span>
          </button>
        </form>

        {message && <p className="subscribe-message">{message}</p>}

        <small>No spam. Just the latest tech news.</small>
      </div>

      <div className="stay-visual">
        <div className="mail-card">
          <span>✉</span>
        </div>

        <div className="visual-icon icon-top">⚡</div>
        <div className="visual-icon icon-bottom">▤</div>
        <div className="visual-icon icon-right">✦</div>
      </div>
    </section>
  );
}

export default StayUpdated;
