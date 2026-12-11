import PageHeader from '../components/PageHeader';

type ComingSoonPageProps = {
  title: string;
  subtitle?: string;
};

// Temporary page inside the app layout, for pages built in later issues
export default function ComingSoonPage({ title, subtitle }: ComingSoonPageProps) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <p className="rounded-xl border border-gray-200 bg-white p-6 text-gray-600">
        This page is coming soon.
      </p>
    </>
  );
}
