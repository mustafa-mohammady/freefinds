import { createAuthClient } from 'better-auth/react';

// Talks to Better Auth on the backend (/api/auth/..., through the Vite proxy)
export const authClient = createAuthClient();

// Sends the user to GitHub. After login GitHub brings them back to the home page.
export async function loginWithGitHub() {
  const { error } = await authClient.signIn.social({
    provider: 'github',
    callbackURL: '/',
    errorCallbackURL: '/login?error=github',
  });

  // e.g. the backend is not running: show "GitHub login failed" on the login page
  if (error) {
    window.location.href = '/login?error=github';
  }
}
