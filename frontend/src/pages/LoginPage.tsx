import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { login, WrongLoginError } from '../api/auth';
import { EyeIcon, EyeOffIcon, GiftIcon, GitHubIcon } from '../components/icons';

export default function LoginPage() {
  const navigate = useNavigate();

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Red text under the fields (empty input)
  const [emptyMessage, setEmptyMessage] = useState('');
  // Red box above the button (wrong data or server problem)
  const [errorBox, setErrorBox] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmptyMessage('');
    setErrorBox('');

    if (!usernameOrEmail.trim() || !password) {
      setEmptyMessage('Please enter username and password');
      return;
    }

    setIsSending(true);
    try {
      await login(usernameOrEmail.trim(), password);
      navigate('/'); // All items
    } catch (error) {
      if (error instanceof WrongLoginError) {
        setErrorBox('Wrong username, email or password');
      } else {
        setErrorBox('Something went wrong. Please try again.');
      }
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="flex min-h-screen justify-center bg-page px-6 py-10 font-sans text-ink sm:items-center">
      {/* On mobile there is no card, from "sm" (640px) on there is a white card */}
      <div className="w-full max-w-sm sm:max-w-md sm:rounded-2xl sm:border sm:border-gray-200 sm:bg-white sm:px-14 sm:py-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand text-white">
          <GiftIcon className="size-8" />
        </div>

        <h1 className="mt-4 text-center text-3xl font-bold">Welcome to FreeFinds</h1>
        <p className="mt-2 text-center text-gray-600">
          Share what you don't need, find what you do.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8">
          <fieldset className="rounded-lg border border-gray-300 bg-white px-3 pb-2 focus-within:border-brand">
            <legend className="px-1 text-sm font-semibold text-gray-700">
              <label htmlFor="usernameOrEmail">Username or email</label>
            </legend>
            <input
              id="usernameOrEmail"
              type="text"
              autoComplete="username"
              placeholder="e.g. ali_k or ali@example.com"
              value={usernameOrEmail}
              onChange={(event) => setUsernameOrEmail(event.target.value)}
              className="w-full bg-transparent py-1 outline-none placeholder:text-gray-400"
            />
          </fieldset>

          <fieldset className="mt-4 rounded-lg border border-gray-300 bg-white px-3 pb-2 focus-within:border-brand">
            <legend className="px-1 text-sm font-semibold text-gray-700">
              <label htmlFor="password">Password</label>
            </legend>
            <div className="flex items-center gap-2">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-transparent py-1 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-gray-500 hover:text-ink"
              >
                {showPassword ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
              </button>
            </div>
          </fieldset>

          {emptyMessage && <p className="mt-2 text-sm text-red-700">{emptyMessage}</p>}

          <div className="mt-3 text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-brand underline hover:text-brand-dark"
            >
              Forgot password?
            </Link>
          </div>

          {errorBox && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-700">
              {errorBox}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="mt-4 w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70"
          >
            {isSending ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-4 text-sm text-gray-500">
          <span className="h-px flex-1 bg-gray-200" />
          or
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        {/* The backend route for GitHub login is built in a later issue */}
        <a
          href="/api/auth/github"
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-ink py-3 font-semibold text-white hover:bg-black"
        >
          <GitHubIcon className="size-5" />
          Log in with GitHub
        </a>

        <p className="mt-6 text-center text-gray-600">
          No account yet?{' '}
          <Link to="/signup" className="font-semibold text-brand underline hover:text-brand-dark">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
