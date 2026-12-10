// Talks to the backend for logging in.
// The backend route is built in the issue "Backend: Login".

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
