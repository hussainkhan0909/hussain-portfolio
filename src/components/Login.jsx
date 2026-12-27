import {useState} from 'react';
import {Link} from 'react-router-dom';
import {AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail} from 'lucide-react';
import Logo from './Logo';

const input = 'field pl-11 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30';
const iconStyle = 'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400';

export default function Login({onLogin}) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const r = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      const body = await r.json();
      if (!r.ok) return setError(body.error);
      sessionStorage.setItem('token', body.token);
      onLogin(body.token);
    } catch {
      setError('The server is not responding. Check that the API is running.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center py-12">
      <div className="relative w-full max-w-md">
        <div aria-hidden="true" className="bg-grad absolute -inset-2 rounded-3xl opacity-25 blur-2xl" />

        <div className="card relative overflow-hidden !p-8 shadow-2xl">
          <span aria-hidden="true" className="bg-grad absolute inset-x-0 top-0 h-1" />

          <div className="mb-8 flex flex-col items-center text-center">
            <Logo size="h-16 w-16" />
            <h1 className="mt-4 text-2xl font-extrabold">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Sign in to manage your portfolio
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold">Email</span>
              <span className="relative block">
                <Mail size={18} className={iconStyle} aria-hidden="true" />
                <input name="email" type="email" autoComplete="username" required className={input} />
              </span>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold">Password</span>
              <span className="relative block">
                <Lock size={18} className={iconStyle} aria-hidden="true" />
                <input name="password" type={show ? 'text' : 'password'} autoComplete="current-password"
                  required className={`${input} pr-12`} />
                <button type="button" onClick={() => setShow(!show)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-brand">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            {error && (
              <p role="alert" className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">
                <AlertCircle size={16} aria-hidden="true" /> {error}
              </p>
            )}

            <button disabled={busy}
              className="bg-grad flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60">
              {busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {busy ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <Link to="/" className="mt-6 flex items-center justify-center gap-2 text-sm hover:text-brand">
            <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}