import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  CodeExpiredError,
  requestResetCode,
  resetPassword,
  verifyResetCode,
  WrongCodeError,
} from '../api/auth';
import CodeInput from '../components/CodeInput';
import FormField, { inputClass } from '../components/FormField';
import { ArrowLeftIcon, CheckIcon, LockIcon, MailIcon } from '../components/icons';
import StepLayout from '../components/StepLayout';
import { isValidEmail } from '../utils/validation';

type Step = 'email' | 'code' | 'password' | 'done' | 'expired';

const RESEND_SECONDS = 60;
const emptyCode = ['', '', '', '', '', ''];

const buttonClass =
  'mt-6 w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70';
const errorBoxClass = 'mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-700';

// "Back to log in" link at the bottom (desktop only, mobile has the back arrow)
function BackToLogin() {
  return (
    <Link
      to="/login"
      className="mt-8 hidden items-center justify-center gap-2 font-semibold text-brand hover:text-brand-dark sm:flex"
    >
      <ArrowLeftIcon className="size-4" />
      Back to log in
    </Link>
  );
}

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(emptyCode);
  const [resetToken, setResetToken] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  // Resend countdown: one second less every second while on the code step
  useEffect(() => {
    if (step !== 'code' || secondsLeft <= 0) {
      return;
    }
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [step, secondsLeft]);

  function goToStep(next: Step) {
    setError('');
    setStep(next);
  }

  // ---------- Step 1: email ----------
  async function sendCode() {
    setIsSending(true);
    try {
      await requestResetCode(email.trim());
      setCode(emptyCode);
      setSecondsLeft(RESEND_SECONDS);
      goToStep('code');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setIsSending(false);
    }
  }

  async function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('Please enter a valid email');
      return;
    }
    await sendCode();
  }

  // ---------- Step 2: code ----------
  async function handleCodeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    setIsSending(true);
    try {
      const result = await verifyResetCode(email.trim(), fullCode);
      setResetToken(result.resetToken);
      setUsername(result.username);
      goToStep('password');
    } catch (err) {
      if (err instanceof CodeExpiredError) {
        goToStep('expired');
      } else {
        setError(err instanceof WrongCodeError ? err.message : 'Something went wrong.');
      }
    } finally {
      setIsSending(false);
    }
  }

  // ---------- Step 3: new password ----------
  const hasEightCharacters = password.length >= 8;
  const passwordsMatch = password.length > 0 && password === repeatPassword;

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!hasEightCharacters || !passwordsMatch) {
      setError('Please check the password rules above');
      return;
    }

    setIsSending(true);
    try {
      await resetPassword(resetToken, password);
      goToStep('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setIsSending(false);
    }
  }

  // ---------- The steps ----------
  if (step === 'email') {
    return (
      <StepLayout
        icon={<LockIcon className="size-7" />}
        title="Forgot your password?"
        subtitle="Enter the email of your account. We'll send you a 6-digit code to reset your password."
        onBack={() => navigate('/login')}
      >
        <form onSubmit={handleEmailSubmit} noValidate className="mt-8">
          <FormField id="email" label="Email" invalid={!!error}>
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
          {error && <p className="mt-1 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={isSending} className={buttonClass}>
            {isSending ? 'Sending…' : 'Send code'}
          </button>
        </form>
        <BackToLogin />
      </StepLayout>
    );
  }

  if (step === 'code') {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, '0');

    return (
      <StepLayout
        icon={<MailIcon className="size-7" />}
        title="Enter the code"
        subtitle={
          <>
            We sent a 6-digit code to <strong className="text-ink">{email}</strong>. It is valid for
            10 minutes.
          </>
        }
        onBack={() => goToStep('email')}
      >
        <form onSubmit={handleCodeSubmit} noValidate className="mt-8">
          <CodeInput value={code} onChange={setCode} />

          <div className="mt-3 flex justify-between gap-2 text-gray-600">
            <span className="sm:hidden">No email? Check spam.</span>
            <span className="hidden sm:inline">Didn't get it? Check your spam folder.</span>
            <button
              type="button"
              onClick={sendCode}
              disabled={secondsLeft > 0 || isSending}
              className="shrink-0 font-semibold text-brand underline disabled:cursor-not-allowed disabled:opacity-80"
            >
              Resend{secondsLeft > 0 && ` (${minutes}:${seconds})`}
            </button>
          </div>

          {error && (
            <p role="alert" className={errorBoxClass}>
              {error}
            </p>
          )}

          <button type="submit" disabled={isSending} className={buttonClass}>
            {isSending ? 'Checking…' : 'Continue'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => goToStep('email')}
          className="mx-auto mt-6 hidden font-semibold text-brand hover:text-brand-dark sm:block"
        >
          Use a different email
        </button>
        <BackToLogin />
      </StepLayout>
    );
  }

  if (step === 'password') {
    return (
      <StepLayout
        icon={<LockIcon className="size-7" />}
        title="Choose a new password"
        subtitle={
          <>
            For the account <strong className="text-ink">@{username}</strong>
          </>
        }
        onBack={() => navigate('/login')}
      >
        <form onSubmit={handlePasswordSubmit} noValidate className="mt-8">
          <FormField id="newPassword" label="New password">
            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </FormField>

          <FormField id="repeatNewPassword" label="Repeat new password" className="mt-4">
            <input
              id="repeatNewPassword"
              type="password"
              autoComplete="new-password"
              value={repeatPassword}
              onChange={(event) => setRepeatPassword(event.target.value)}
              className={inputClass}
            />
          </FormField>

          {/* Live checklist: updates while typing */}
          <ul className="mt-4 space-y-1">
            <ChecklistItem ok={hasEightCharacters} text="At least 8 characters" />
            <ChecklistItem ok={passwordsMatch} text="Both passwords are the same" />
          </ul>

          {error && (
            <p role="alert" className={errorBoxClass}>
              {error}
            </p>
          )}

          <button type="submit" disabled={isSending} className={buttonClass}>
            {isSending ? 'Saving…' : 'Save new password'}
          </button>
        </form>
      </StepLayout>
    );
  }

  if (step === 'done') {
    return (
      <StepLayout
        icon={<CheckIcon className="size-7" />}
        title="Password changed"
        subtitle="You can now log in with your new password. For your security, you were logged out on all other devices."
      >
        <button type="button" onClick={() => navigate('/login')} className={buttonClass}>
          Go to log in
        </button>
      </StepLayout>
    );
  }

  // step === 'expired'
  return (
    <StepLayout
      icon={<MailIcon className="size-7" />}
      title="Code expired"
      subtitle="This code has expired. Please request a new one."
      onBack={() => goToStep('email')}
    >
      <button type="button" onClick={() => goToStep('email')} className={buttonClass}>
        Request a new code
      </button>
      <BackToLogin />
    </StepLayout>
  );
}

// One line of the password checklist: ✓ green when OK, ✕ red when not
function ChecklistItem({ ok, text }: { ok: boolean; text: string }) {
  return (
    <li className={`flex items-center gap-2 text-sm ${ok ? 'text-brand' : 'text-red-700'}`}>
      <span aria-hidden="true">{ok ? '✓' : '✕'}</span>
      {text}
    </li>
  );
}
