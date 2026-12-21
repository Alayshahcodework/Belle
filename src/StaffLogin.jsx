import { useState } from 'react';
import { staffLogin } from './api.js';
import { DEMO_PASSWORD, DEMO_STAFF } from '../shared/demo.js';

export default function StaffLogin({ onSignedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const fillIn = (name) => {
    setUsername(name);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onSignedIn(await staffLogin(username, password));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <form className="login-card" onSubmit={submit}>
        <a className="back-link" href="#/">
          ‹ Back to patient screen
        </a>
        <h1>Belle · staff sign in</h1>
        <p className="muted">Nurses, care techs, housekeeping, food services, unit clerks.</p>

        <div className="demo-hint">
          <strong>Just trying Belle out?</strong>
          <p>
            Sign in with one of these example accounts. The password for each is{' '}
            <code>{DEMO_PASSWORD}</code>. Tap one to fill it in.
          </p>
          <div className="demo-hint-list">
            {DEMO_STAFF.map((account) => (
              <button key={account.username} type="button" onClick={() => fillIn(account.username)}>
                <code>{account.username}</code>
                <span>{account.note}</span>
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Username</span>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            autoFocus
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error ? <p className="login-error">{error}</p> : null}

        <button type="submit" className="primary wide" disabled={busy || !username}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="login-warning">
          Demo authentication only — passwords are not hashed and sessions are in memory.
          Not a security control.
        </p>
      </form>
    </div>
  );
}