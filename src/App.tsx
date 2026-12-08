import { useState, type FormEvent } from "react";
import { EMOJI_SCALE, QUESTIONS, DEPARTMENT_NAME, EVENT_NAME } from "./config";
import { submitFeedback } from "./api";

type Identity = { firstName: string; lastName: string; email: string };
type Screen = "identity" | "feedback" | "success" | "duplicate";

export default function App() {
  const [screen, setScreen] = useState<Screen>("identity");
  const [identity, setIdentity] = useState<Identity>({ firstName: "", lastName: "", email: "" });
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function continueToFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const firstName = identity.firstName.trim();
    const lastName = identity.lastName.trim();
    const email = identity.email.trim().toLowerCase();
    if (!firstName || !lastName || !email) {
      setError("Please complete your first name, last name, and email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setIdentity({ firstName, lastName, email });
    setScreen("feedback");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function sendFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (QUESTIONS.some((question) => !ratings[question.id])) {
      setError("Please answer all five rating questions before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitFeedback({ ...identity, ratings, comments });
      setScreen(result.alreadySubmitted ? "duplicate" : "success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your feedback could not be submitted.");
    } finally {
      setSubmitting(false);
    }
  }

  function startAgain() {
    setIdentity({ firstName: "", lastName: "", email: "" });
    setRatings({});
    setComments("");
    setError("");
    setScreen("identity");
  }

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="Zephyr home">
          <span className="brand-mark">Z</span>
          <span><strong>ZEPHYR</strong><small>2026–2027</small></span>
        </a>
        <span className="topbar-note">Sanskriti The Gurukul</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-dot" /> FEEDBACK · {EVENT_NAME.toUpperCase()}</div>
        <h1>Every experience<br /><span>leaves a mark.</span></h1>
        <p>Your perspective helps us celebrate what worked beautifully and make every Zephyr experience even better.</p>
      </section>

      {(screen === "identity" || screen === "feedback") && (
        <div className="progress-wrap">
          <div className="progress-label"><span>{screen === "identity" ? "STEP 1 OF 2 · YOUR DETAILS" : "STEP 2 OF 2 · YOUR FEEDBACK"}</span><span>{screen === "identity" ? "50%" : "100%"}</span></div>
          <div className="progress-track"><span style={{ width: screen === "identity" ? "50%" : "100%" }} /></div>
        </div>
      )}

      {screen === "identity" && (
        <section className="panel identity-panel">
          <div className="panel-heading">
            <span className="step-icon">01</span>
            <div><p className="section-kicker">LET'S BEGIN</p><h2>Tell us who you are</h2><p className="muted">Please enter your details before sharing your feedback for {DEPARTMENT_NAME}.</p></div>
          </div>
          <form onSubmit={continueToFeedback} className="identity-form">
            <label>First name<input autoComplete="given-name" value={identity.firstName} onChange={(event) => setIdentity({ ...identity, firstName: event.target.value })} placeholder="Your first name" maxLength={80} required /></label>
            <label>Last name<input autoComplete="family-name" value={identity.lastName} onChange={(event) => setIdentity({ ...identity, lastName: event.target.value })} placeholder="Your last name" maxLength={80} required /></label>
            <label className="full-field">Email address<input autoComplete="email" type="email" value={identity.email} onChange={(event) => setIdentity({ ...identity, email: event.target.value })} placeholder="you@example.com" maxLength={254} required /></label>
            {error && <p className="error-message full-field" role="alert">{error}</p>}
            <button className="primary-button full-field" type="submit">Continue to feedback <span>→</span></button>
          </form>
          <p className="privacy-note">Your details are used only to record and manage department feedback. One submission is accepted per person for this department.</p>
        </section>
      )}

      {screen === "feedback" && (
        <section className="panel feedback-panel">
          <div className="panel-heading">
            <span className="step-icon">02</span>
            <div><p className="section-kicker">YOUR EXPERIENCE</p><h2>{DEPARTMENT_NAME}</h2><p className="muted">Choose one emoji for each question. All five ratings are required.</p></div>
          </div>
          <div className="respondent-chip"><span className="avatar">{identity.firstName.charAt(0).toUpperCase()}</span><span><strong>{identity.firstName} {identity.lastName}</strong><small>{identity.email}</small></span><button type="button" onClick={() => setScreen("identity")}>Edit</button></div>
          <form onSubmit={sendFeedback}>
            <div className="question-list">
              {QUESTIONS.map((question, index) => (
                <section className="question-card" key={question.id}>
                  <div className="question-top"><span className="question-number">{String(index + 1).padStart(2, "0")}</span><span className="required-tag">REQUIRED</span></div>
                  <h3>{question.title}</h3>
                  <p>{question.subtitle}</p>
                  <div className="rating-grid" role="group" aria-label={question.title}>
                    {EMOJI_SCALE.map((option) => (
                      <button
                        type="button"
                        key={option.score}
                        aria-pressed={ratings[question.id] === option.score}
                        className={"rating-option" + (ratings[question.id] === option.score ? " selected" : "") + " rating-" + option.score}
                        onClick={() => setRatings((current) => ({ ...current, [question.id]: option.score }))}
                      >
                        <span className="rating-emoji">{option.emoji}</span>
                        <span className="rating-label">{option.label}</span>
                        <span className="rating-range">{option.rangeLabel}</span>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <section className="comments-card">
              <div className="question-top"><span className="question-number">+</span><span className="optional-tag">OPTIONAL</span></div>
              <h3>Additional comments & suggestions</h3>
              <p>Share a memorable moment or an idea that could make this experience even better.</p>
              <textarea value={comments} onChange={(event) => setComments(event.target.value)} maxLength={2000} rows={4} placeholder="Your thoughts (optional)..." />
              <div className="character-count">{comments.length}/2000</div>
            </section>
            {error && <p className="error-message" role="alert">{error}</p>}
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setScreen("identity")} disabled={submitting}>← Back</button>
              <button type="submit" className="primary-button submit-button" disabled={submitting || QUESTIONS.some((question) => !ratings[question.id])}>
                {submitting ? "Submitting…" : "Submit feedback"} <span>→</span>
              </button>
            </div>
            <p className="privacy-note">You can submit once to this department. Your answers are recorded securely for the Zephyr organising team.</p>
          </form>
        </section>
      )}

      {(screen === "success" || screen === "duplicate") && (
        <section className="panel completion-panel">
          <div className="completion-icon">{screen === "success" ? "✓" : "♥"}</div>
          <p className="section-kicker">{screen === "success" ? "FEEDBACK RECEIVED" : "THANK YOU"}</p>
          <h2>{screen === "success" ? "Thank you for sharing!" : "Feedback Already Submitted."}</h2>
          <p className="completion-copy">{screen === "success" ? "Your feedback has been recorded successfully. Your voice helps make Zephyr even better." : "Thank you for sharing your feedback!"}</p>
          <div className="completion-divider" />
          <p className="muted">We appreciate you being part of {EVENT_NAME}.</p>
        </section>
      )}

      <footer className="footer"><span>Made for the spirit of Zephyr</span><span>✦</span><span>Sanskriti The Gurukul</span></footer>
    </main>
  );
}