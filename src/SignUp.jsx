import React, { useState } from "react";
import "./Signup.css";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    // Connect your sign-up API or account-creation logic here.
  }

  return (
    <main className="signup-page">
      <section className="signup-card">
        <a className="signup-brand" href="/" aria-label="Sprout and Spoon home">
          <span className="signup-logo" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path
                d="M24 41V21"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M23 23C10 22 7 14 9 7c9 0 16 4 16 15" fill="currentColor" />
              <path d="M25 18c1-9 8-13 16-12 0 8-5 14-16 15" fill="currentColor" />
              <path
                d="M17 41h15"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="signup-brand-name">
            sprout <b>&amp; spoon</b>
            <small>GOOD FOOD, GROWN WITH CARE</small>
          </span>
        </a>

        <div className="signup-heading">
          <p className="signup-eyebrow">JOIN THE TABLE</p>
          <h1>Create your account</h1>
          <p>Sign up for fresh picks and favourites, delivered with care.</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Full name</label>
          <input
            id="signup-name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
          />

          <label htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <label htmlFor="signup-phone">Phone number</label>
          <input
            id="signup-phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            autoComplete="tel"
            required
          />

          <label htmlFor="signup-password">Create password</label>
          <div className="signup-password-wrap">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              minLength={8}
              required
            />
            <button
              className="signup-show-password"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <label className="signup-terms">
            <input type="checkbox" required />
            <span>
              I agree to the <a href="/terms">Terms of Service</a> and{" "}
              <a href="/privacy">Privacy Policy</a>.
            </span>
          </label>

          <button className="signup-submit" type="submit">
            Create account <span>→</span>
          </button>
        </form>

        <p className="signup-login">
          Already have an account? <a href="/signin">Sign in</a>
        </p>

        <div className="signup-footer">
          <span>✳</span> Fresh picks. Thoughtfully delivered.
        </div>
      </section>

      <aside className="signup-side">
        <img
          src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85"
          alt="Fresh vegetables ready to be enjoyed"
        />
        <div className="signup-side-overlay">
          <span className="signup-side-kicker">YOUR TABLE, YOUR WAY</span>
          <h2>Make every meal a little brighter.</h2>
          <p>Discover fresh ingredients and everyday favourites in one place.</p>
        </div>
      </aside>
    </main>
  );
}

export default SignUp;