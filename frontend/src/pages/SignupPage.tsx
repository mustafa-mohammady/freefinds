import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { signup } from '../api/auth';
import AuthLayout from '../components/AuthLayout';
import FormField, { inputClass } from '../components/FormField';
import { GitHubIcon } from '../components/icons';
import { loginWithGitHub } from '../lib/authClient';
import { isValidEmail } from '../utils/validation';

type Errors = {
  empty?: string;
  email?: string;
  password?: string;
  repeatPassword?: string;
};

// Checks the form. Returns the messages to show (empty object = all OK).
function checkForm(username: string, email: string, password: string, repeatPassword: string) {
  const errors: Errors = {};

  if (!username.trim() || !email.trim() || !password || !repeatPassword) {
    errors.empty = 'Please fill in all fields';
    return errors;
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email';
  }
  if (password.length < 8) {
    errors.password = 'Password must have at least 8 characters';
  }
  if (password !== repeatPassword) {
    errors.repeatPassword = 'Passwords do not match';
  }
  return errors;
}

export default function SignupPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [isSending, setIsSending] = useState(false);

  const [errors, setErrors] = useState<Errors>({});
  // Red box above the button (problem from the server, e.g. username taken)
  const [errorBox, setErrorBox] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorBox('');

    const newErrors = checkForm(username, email, password, repeatPassword);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSending(true);
    try {
      await signup(username.trim(), email.trim(), password);
      // The Login page shows this message in a green box
      navigate('/login', { state: { message: 'Account created! Please log in.' } });
    } catch (error) {
      setErrorBox(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join FreeFinds and give things a second life."
      hideSubtitleOnMobile
    >
      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <FormField id="username" label="Username">
          <input
            id="username"
            type="text"
            autoComplete="username"
            placeholder="e.g. ali_k"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField id="email" label="Email" invalid={!!errors.email} className="mt-4">
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </FormField>
        {errors.email ? (
          <p className="mt-1 text-sm text-red-700">{errors.email}</p>
        ) : (
          <p className="mt-1 hidden px-1 text-sm text-gray-600 sm:block">
            For resetting your password. Never shown to others.
          </p>
        )}

        <FormField id="password" label="Password" invalid={!!errors.password} className="mt-4">
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </FormField>
        {errors.password && <p className="mt-1 text-sm text-red-700">{errors.password}</p>}

        <FormField
          id="repeatPassword"
          label="Repeat password"
          invalid={!!errors.repeatPassword}
          className="mt-4"
        >
          <input
            id="repeatPassword"
            type="password"
            autoComplete="new-password"
            value={repeatPassword}
            onChange={(event) => setRepeatPassword(event.target.value)}
            className={inputClass}
          />
        </FormField>
        {errors.repeatPassword ? (
          <p className="mt-1 text-sm text-red-700">{errors.repeatPassword}</p>
        ) : (
          <p className="mt-2 text-sm text-gray-600 sm:hidden">At least 8 characters.</p>
        )}

        {errors.empty && <p className="mt-3 text-sm text-red-700">{errors.empty}</p>}

        {errorBox && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-700">
            {errorBox}
          </p>
        )}

        <button
          type="submit"
          disabled={isSending}
          className="mt-6 w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70"
        >
          {isSending ? 'Creating account…' : 'Create account'}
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
        Sign up with GitHub
      </button>

      <p className="mt-6 text-center text-gray-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-brand underline hover:text-brand-dark">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
