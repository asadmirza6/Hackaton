import React, { useState } from 'react';
import Layout from '@theme/Layout';
import { useAuth } from '@site/src/auth/AuthProvider';

const AuthPage: React.FC = () => {
  const { session, login, signup, verifyEmail, logout } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [needsVerification, setNeedsVerification] = useState(false);

  const isEmailValid = email.includes('@') && email.length > 5;

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isEmailValid || !password) {
      setMessage('Enter a valid email and password.');
      return;
    }
    const result = await login(email, password);
    setMessage(result.message);
    if (result.success) {
      window.location.assign('/');
    }
  };

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isEmailValid) {
      setMessage('Provide a valid email address.');
      return;
    }
    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    const result = await signup(email, password);
    setMessage(result.message);
    if (result.success) {
      setNeedsVerification(true);
    }
  };

  const handleVerify = () => {
    if (!email) {
      setMessage('Provide the email you signed up with.');
      return;
    }
    const result = verifyEmail(email);
    setMessage(result.message);
    if (result.success) {
      window.location.assign('/');
    }
  };

  const handleSignOut = () => {
    logout();
    setMessage('Signed out.');
    setMode('login');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setNeedsVerification(false);
  };

  if (session) {
    return (
      <Layout title="Account" description="Physical AI account area">
        <main className="auth-page">
          <h1>Welcome back!</h1>
          <p>
            Signed in as <strong>{session.email}</strong>.
          </p>
          <p>Head back to the modules or chat with the tutor shortcut once you close this page.</p>
          <button type="button" className="button button--outline" onClick={handleSignOut}>
            Sign out
          </button>
        </main>
      </Layout>
    );
  }

  return (
    <Layout title="Login" description="Sign in to the Physical AI portal">
      <main className="auth-page">
        <h1>{mode === 'login' ? 'Login' : 'Sign up'}</h1>
        <p>Use the same credentials everywhere on this site, including the Physical AI Tutor.</p>
        <div className="auth-page__modes">
          <button
            type="button"
            className={`button button--secondary${mode === 'login' ? ' button--active' : ''}`}
            onClick={() => {
              setMode('login');
              setMessage('');
              setNeedsVerification(false);
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`button button--secondary${mode === 'signup' ? ' button--active' : ''}`}
            onClick={() => {
              setMode('signup');
              setMessage('');
              setNeedsVerification(false);
            }}
          >
            Sign up
          </button>
        </div>
        <form className="auth-page__form" onSubmit={mode === 'login' ? handleLogin : handleSignup}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {mode === 'signup' && (
            <label>
              Confirm password
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </label>
          )}
          <button type="submit" className="button button--primary">
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>
        </form>
        {needsVerification && (
          <div className="auth-page__verify">
            <p>An email verification link has been sent to {email}. Verify the address to continue.</p>
            <button type="button" className="button button--secondary" onClick={handleVerify}>
              Verify email and continue
            </button>
          </div>
        )}
        {message && <p className="auth-page__message">{message}</p>}
        <style>{`
          .auth-page {
            padding: 3rem 1.25rem;
            max-width: 540px;
            margin: 0 auto;
          }
          .auth-page__modes {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
          }
          .auth-page__form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .auth-page__form label {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            font-weight: 600;
          }
          .auth-page__form input {
            padding: 0.5rem;
            font-size: 1rem;
          }
          .auth-page__message {
            margin-top: 1rem;
            color: #0f172a;
            background: #f1f5f9;
            padding: 0.5rem 0.75rem;
            border-radius: 6px;
          }
          .auth-page__verify {
            margin-top: 1.5rem;
            padding: 1rem;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            background: #f8fafc;
          }
          .button--active {
            border-color: #0ea5e9;
            color: #0ea5e9;
          }
        `}</style>
      </main>
    </Layout>
  );
};

export default AuthPage;
