// Talks to the backend about items

// Save a new item with its photos. Throws the server message on error.
export async function addItem(formData: FormData) {
  const response = await fetch('/api/items', {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }
  return data;
}
