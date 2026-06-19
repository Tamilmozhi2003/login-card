import React, { useState } from 'react';
import './Auth.css';

// ─── Mock registered users (simulate a database) ──────────────────
const MOCK_USERS = [
  { username: 'anu', email: 'anu@456.com', password: 'anu@123' },
  { username: 'tamil', email: 'tamil@123.com', password: 'tamil@123' },
  { username: 'preethi', email: 'preethi@123.com', password: 'preethi@123' },
  
];

const Login = () => {
  // ── View state: 'login' | 'forgot' | 'success'
  const [view, setView] = useState('login');

  // ── Login form state
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  // ── UI feedback state
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // ── Forgot password state
  const [forgotEmail, setForgotEmail]       = useState('');
  const [forgotLoading, setForgotLoading]   = useState(false);
  const [forgotError, setForgotError]       = useState('');
  const [forgotSuccess, setForgotSuccess]   = useState('');

  // ─── Sign In Handler ──────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('⚠ All fields are required.');
      return;
    }

    setLoading(true);

    // Simulate async API call (1.5s)
    setTimeout(() => {
      const user = MOCK_USERS.find(
        (u) =>
          u.username.toLowerCase() === username.toLowerCase() &&
          u.email.toLowerCase()    === email.toLowerCase()    &&
          u.password               === password
      );

      setLoading(false);

      if (user) {
        setSuccessMsg(`✅ Welcome back, ${user.username}!`);
        setView('success');
      } else {
        setError('❌ Invalid username, email or password. Please try again.');
      }
    }, 1500);
  };

  // ─── Forgot Password Handler ──────────────────────────────────────
  const handleForgot = (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess('');

    if (!forgotEmail.trim()) {
      setForgotError('⚠ Please enter your registered email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(forgotEmail)) {
      setForgotError('⚠ Enter a valid email address.');
      return;
    }

    setForgotLoading(true);

    // Simulate sending reset link (2s)
    setTimeout(() => {
      setForgotLoading(false);

      const exists = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === forgotEmail.toLowerCase()
      );

      if (exists) {
        setForgotSuccess(`📧 Reset link sent to ${forgotEmail}. Check your inbox!`);
      } else {
        setForgotError('❌ No account found with that email address.');
      }
    }, 2000);
  };

  // ─── Reset to login view ──────────────────────────────────────────
  const goBack = () => {
    setView('login');
    setForgotEmail('');
    setForgotError('');
    setForgotSuccess('');
    setError('');
  };

  // ─── Card expanded height depends on current view ─────────────────
  const cardClass = `card-box ${isExpanded ? 'expanded' : ''} ${view === 'forgot' ? 'forgot-mode' : ''} ${view === 'success' ? 'success-mode' : ''}`;

  return (
    <div className="login-wrapper">
      <div
        className={cardClass}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        <div className="card-inner">

          {/* ══ LOGIN VIEW ══════════════════════════════════════════ */}
          {view === 'login' && (
            <form className="login-form" onSubmit={handleSubmit}>

              {/* Header — click to toggle expand */}
              <h2
                className="form-title"
                onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
              >
                <i className="fa-solid fa-right-to-bracket"></i>
                LOGIN
                <i className="fa-solid fa-heart"></i>
              </h2>

              {/* Form fields */}
              <div className="form-content">

                {/* Error message */}
                {error && <div className="msg msg-error">{error}</div>}

                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); setError(''); }}
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    required
                  />
                </div>

                {/* Sign In button */}
                <div className="input-group">
                  <button
                    type="submit"
                    className={`btn-signin ${loading ? 'btn-loading' : ''}`}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-wrap">
                        <span className="spinner"></span> Signing in…
                      </span>
                    ) : 'Sign in'}
                  </button>
                </div>

                <div className="links-group center">
                  <button
                    type="button"
                    className="link-btn"
                    onClick={(e) => { e.stopPropagation(); setView('forgot'); }}
                  >
                    Forgot Password?
                  </button>
                </div>

              </div>
            </form>
          )}

          {/* ══ FORGOT PASSWORD VIEW ════════════════════════════════ */}
          {view === 'forgot' && (
            <form className="login-form" onSubmit={handleForgot}>

              <h2 className="form-title forgot-title">
                <i className="fa-solid fa-lock"></i>
                RESET
                <i className="fa-solid fa-key"></i>
              </h2>

              <div className="form-content visible">

                <p className="forgot-hint">
                  Enter your registered email and we'll send you a reset link.
                </p>

                {forgotError   && <div className="msg msg-error">{forgotError}</div>}
                {forgotSuccess && <div className="msg msg-success">{forgotSuccess}</div>}

                {!forgotSuccess && (
                  <>
                    <div className="input-group">
                      <input
                        type="email"
                        placeholder="Registered Email"
                        value={forgotEmail}
                        onChange={(e) => { setForgotEmail(e.target.value); setForgotError(''); }}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <button
                        type="submit"
                        className={`btn-signin btn-cyan ${forgotLoading ? 'btn-loading' : ''}`}
                        disabled={forgotLoading}
                      >
                        {forgotLoading ? (
                          <span className="spinner-wrap">
                            <span className="spinner"></span> Sending…
                          </span>
                        ) : 'Send Reset Link'}
                      </button>
                    </div>
                  </>
                )}

                <div className="links-group center">
                  <button type="button" className="link-btn" onClick={goBack}>
                    ← Back to Login
                  </button>
                </div>

              </div>
            </form>
          )}

          {/* ══ SUCCESS VIEW ════════════════════════════════════════ */}
          {view === 'success' && (
            <div className="success-view">
              <div className="success-icon">✅</div>
              <p className="success-text">{successMsg}</p>
              <p className="success-sub">You're now signed in to your account.</p>
              <button
                className="btn-signin btn-cyan"
                onClick={() => {
                  setView('login');
                  setUsername(''); setEmail(''); setPassword('');
                  setSuccessMsg(''); setIsExpanded(false);
                }}
              >
                Sign Out
              </button>
            </div>
          )}

        </div>
      </div>


    </div>
  );
};

export default Login;