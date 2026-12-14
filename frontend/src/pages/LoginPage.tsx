import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { login, WrongLoginError } from '../api/auth';
import AuthLayout from '../components/AuthLayout';
import FormField, { inputClass } from '../components/FormField';
import { EyeIcon, EyeOffIcon, GitHubIcon } from '../components/icons';
import { loginWithGitHub } from '../lib/authClient';

export default function LoginPage() {
  const navigate = useNavigate();

  // Green message from another page, e.g. "Account created! Please log in."
  const location = useLocation();
  const successMessage: string | undefined = location.state?.message;

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Red text under the fields (empty input)
  const [emptyMessage, setEmptyMessage] = useState('');

  // Red box above the button (wrong data or server problem).
  // The backend sends us back to /login?error=github when GitHub login fails.
  const [searchParams] = useSearchParams();
  const [errorBox, setErrorBox] = useState(
    searchParams.get('error') === 'github' ? 'GitHub login failed. Please try again.' : '',
  );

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
      navigate('/');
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
    <AuthLayout
      title="Welcome to FreeFinds"
      subtitle="Share what you don't need, find what you do."
    >
      {successMessage && (
        <p role="status" className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-brand">
          {successMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <FormField id="usernameOrEmail" label="Username or email">
          <input
            id="usernameOrEmail"
            type="text"
            autoComplete="username"
            placeholder="e.g. ali_k or ali@example.com"
            value={usernameOrEmail}
            onChange={(event) => setUsernameOrEmail(event.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField id="password" label="Password" className="mt-4">
          <div className="flex items-center gap-2">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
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
        </FormField>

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

      <button
        type="button"
        onClick={loginWithGitHub}
        className="flex w-full items-center justify-center gap-3 rounded-lg bg-ink py-3 font-semibold text-white hover:bg-black"
      >
        <GitHubIcon className="size-5" />
        Log in with GitHub
      </button>

      <p className="mt-6 text-center text-gray-600">
        No account yet?{' '}
        <Link to="/signup" className="font-semibold text-brand underline hover:text-brand-dark">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
