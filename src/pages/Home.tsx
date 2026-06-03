import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-neutral-950 p-4 text-neutral-100">
      <div className="w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center">
        <h1 className="mb-2 text-2xl font-bold">Welcome back 👋</h1>
        <p className="mb-6 text-neutral-400">{user?.name}</p>
        <button
          onClick={handleLogout}
          className="w-full rounded-lg bg-indigo-500 px-3 py-2.5 text-base font-semibold text-white transition-colors hover:bg-indigo-600"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
