import React, { useState } from "react";
import "./Signin.css";

function Signin() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    // Connect your sign-in API or authentication logic here.
  }

  return (
    <main className="signin-page">
      <section className="signin-card">
        <div className="signin-brand">
          <span className="signin-logo" aria-hidden="true">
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
          <span className="signin-brand-name">
            sprout <b>&amp; spoon</b>
            <small>GOOD FOOD, GROWN WITH CARE</small>
          </span>
        </div>

        <div className="signin-heading">
          <p className="signin-eyebrow">WELCOME BACK</p>
          <h1>Sign in to your account</h1>
          <p>Pick up where your next delicious meal begins.</p>
        </div>

        <form className="signin-form" onSubmit={handleSubmit}>
          <label htmlFor="signin-email">Email address</label>
          <input
            id="signin-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <div className="signin-password-label">
            <label htmlFor="signin-password">Password</label>
            <a href="/forgot-password">Forgot password?</a>
          </div>

          <div className="signin-password-wrap">
            <input
              id="signin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
            <button
              className="signin-show-password"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <label className="signin-remember">
            <input type="checkbox" name="remember" />
            <span>Keep me signed in</span>
          </label>

          <button className="signin-submit" type="submit">
            Sign in <span>→</span>
          </button>
        </form>

        <div className="signin-divider">
          <span />
          <p>GOOD FOOD IS BETTER SHARED</p>
          <span />
        </div>

        <p className="signin-signup">
          New to Sprout &amp; Spoon? <a href="/signup">Create an account</a>
        </p>

        <div className="signin-footer">
          <span>✳</span> Fresh picks. Thoughtfully delivered.
        </div>
      </section>

      <aside className="signin-side">
        <img
          src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85"
          alt="Fresh vegetables ready to be enjoyed"
        />
        <div className="signin-side-overlay">
          <span className="signin-side-kicker">A FRESH START</span>
          <h2>Make room for good things.</h2>
          <p>Fresh ingredients and everyday favourites, all in one basket.</p>
        </div>
      </aside>
    </main>
  );
}

export default Signin;