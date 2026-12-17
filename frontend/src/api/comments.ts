import type { FeedComment } from './items';

// Talks to the backend about comments (issue #207)

async function send(url: string, options: RequestInit) {
  const response = await fetch(url, { credentials: 'include', ...options });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }
  return data;
}

export function addComment(itemId: string, text: string): Promise<FeedComment> {
  return send(`/api/items/${itemId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
}

export function deleteComment(id: string) {
  return send(`/api/comments/${id}`, { method: 'DELETE' });
}
