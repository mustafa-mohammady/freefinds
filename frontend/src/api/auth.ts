// Talks to the backend for logging in and signing up.
// The backend routes are built in the issues "Backend: Login" and "Backend: Sign up".

export class WrongLoginError extends Error {}

export async function login(usernameOrEmail: string, password: string) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ usernameOrEmail, password }),
  });

  if (response.status === 401) {
    throw new WrongLoginError('Wrong username, email or password');
  }

  if (!response.ok) {
    throw new Error('Something went wrong. Please try again.');
  }

  return response.json();
}

export async function signup(username: string, email: string, password: string) {
  const response = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });

  if (!response.ok) {
    // The backend sends a message, e.g. "This username is already taken"
    const data = await response.json().catch(() => null);
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }

  return response.json();
}

// ---------- Forgot password ----------
// The backend routes are built in the issue "Backend: Forgot password".

// Step 1: send a 6-digit code to this email
export async function requestResetCode(email: string) {
  const response = await fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    throw new Error('Something went wrong. Please try again.');
  }
}

// The code is older than 10 minutes or was wrong 3 times
export class CodeExpiredError extends Error {}

// The code is wrong, but there are attempts left
export class WrongCodeError extends Error {
  attemptsLeft: number;

  constructor(attemptsLeft: number) {
    super(`Wrong code. ${attemptsLeft} ${attemptsLeft === 1 ? 'attempt' : 'attempts'} left.`);
    this.attemptsLeft = attemptsLeft;
  }
}

// Step 2: check the code. The backend answers with a reset token and the username.
export async function verifyResetCode(
  email: string,
  code: string,
): Promise<{ resetToken: string; username: string }> {
  const response = await fetch('/api/auth/verify-code', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code }),
  });

  const data = await response.json().catch(() => null);

  if (response.status === 410) {
    throw new CodeExpiredError('This code has expired. Please request a new one.');
  }
  if (response.status === 400 && typeof data?.attemptsLeft === 'number') {
    if (data.attemptsLeft <= 0) {
      throw new CodeExpiredError('This code has expired. Please request a new one.');
    }
    throw new WrongCodeError(data.attemptsLeft);
  }
  if (!response.ok) {
    throw new Error('Something went wrong. Please try again.');
  }

  return data;
}

// Step 3: save the new password
export async function resetPassword(resetToken: string, password: string) {
  const response = await fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resetToken, password }),
  });

  if (!response.ok) {
    throw new Error('Something went wrong. Please try again.');
  }
}
