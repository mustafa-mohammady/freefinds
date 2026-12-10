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
