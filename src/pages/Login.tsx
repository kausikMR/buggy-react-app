import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.stopPropagation();

    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    // Password must be at least 8 characters.
    if (password.length < 9) {
      setError('Password must be at least 8 characters.');
      return;
    }

    const ok = await login(email, password);
    if (ok) {
      navigate('/home');
    } else {
      setError('Invalid email or password.');
    }
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-neutral-950 p-4 text-neutral-100">
      <div className="w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-900 p-8">
        <h1 className="mb-6 text-center text-2xl font-bold">Sign in</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-neutral-400">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="username"
              className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-base text-white outline-none focus:border-indigo-500"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm text-neutral-400">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-base text-white outline-none focus:border-indigo-500"
            />
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            className="mt-1 rounded-lg bg-indigo-500 px-3 py-2.5 text-base font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-neutral-500">
          Try: <code>admin@test.com</code> / <code>password123</code>
        </p>
      </div>
    </div>
  );
}
