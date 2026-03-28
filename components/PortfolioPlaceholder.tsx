import Link from "next/link";

type PortfolioPlaceholderProps = {
  title: string;
  description?: string;
};

export default function PortfolioPlaceholder({
  title,
  description = "This portfolio style is coming soon.",
}: PortfolioPlaceholderProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-md text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-slate-500 mb-3">
          Coming soon
        </p>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">{title}</h1>
        <p className="text-slate-600 mb-10">{description}</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to portfolio types
        </Link>
      </div>
    </main>
  );
}
