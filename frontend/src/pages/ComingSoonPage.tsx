import { Link } from 'react-router';

// Temporary page for screens that are built in later issues
export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page font-sans text-ink">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-gray-600">This page is coming soon.</p>
      <Link to="/login" className="font-semibold text-brand underline">
        Back to log in
      </Link>
    </main>
  );
}
