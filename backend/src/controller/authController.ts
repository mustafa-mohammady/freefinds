import { APIError } from 'better-auth/api';
import { fromNodeHeaders } from 'better-auth/node';
import type { Request, Response } from 'express';
import { auth } from '../lib/auth';

// Better Auth gives the login cookie in the headers. Send it to the browser.
function sendCookies(res: Response, headers: Headers) {
  const cookies = headers.getSetCookie();
  if (cookies.length > 0) {
    res.setHeader('Set-Cookie', cookies);
  }
}

// Send Better Auth errors (e.g. "Username is already taken") with the right status
function sendError(res: Response, error: unknown) {
  if (error instanceof APIError) {
    return res.status(error.statusCode).json({ message: error.body?.message ?? error.message });
  }
  console.error(error);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
}

// POST /api/auth/signup   body: { username, email, password }
export async function signup(req: Request, res: Response) {
  const { username, email, password } = req.body ?? {};
  try {
    // The name starts as the username; it can be changed in the profile
    await auth.api.signUpEmail({ body: { name: username, username, email, password } });
    res.status(201).json({ message: 'Account created' });
  } catch (error) {
    sendError(res, error);
  }
}

// POST /api/auth/login   body: { usernameOrEmail, password }
export async function login(req: Request, res: Response) {
  const { usernameOrEmail, password } = req.body ?? {};
  const headers = fromNodeHeaders(req.headers);
  try {
    // With "@" it is an email, otherwise a username
    const result = String(usernameOrEmail).includes('@')
      ? await auth.api.signInEmail({
          body: { email: usernameOrEmail, password },
          headers,
          returnHeaders: true,
        })
      : await auth.api.signInUsername({
          body: { username: usernameOrEmail, password },
          headers,
          returnHeaders: true,
        });

    sendCookies(res, result.headers);
    res.json({ user: result.response?.user });
  } catch (error) {
    sendError(res, error);
  }
}

// POST /api/auth/logout
export async function logout(req: Request, res: Response) {
  try {
    const result = await auth.api.signOut({
      headers: fromNodeHeaders(req.headers),
      returnHeaders: true,
    });
    sendCookies(res, result.headers);
    res.json({ message: 'Logged out' });
  } catch (error) {
    sendError(res, error);
  }
}

// GET /api/auth/me   the logged-in user
export async function me(req: Request, res: Response) {
  const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
  if (!session) {
    return res.status(401).json({ message: 'Not logged in' });
  }
  res.json({ user: session.user });
}
