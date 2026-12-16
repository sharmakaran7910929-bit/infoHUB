
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function LegalPage({
  title,
  description,
  updated = "December 16, 2026",
  children,
}) {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <header className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-7 sm:p-10 lg:p-12">

          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-100/50 blur-3xl" />

          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700">
              <BookOpen size={14} />
              PriceTag HUB
            </div>

            <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              {description}
            </p>

            <p className="mt-6 text-xs font-medium text-slate-500">
              Last updated: {updated}
            </p>
          </div>
        </header>

        <article className="mx-auto mt-10 max-w-4xl text-[15px] leading-8 text-slate-700 sm:mt-14 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:leading-relaxed [&_h2]:text-slate-950 [&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-800 [&_p]:mb-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_li]:pl-1 [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-slate-950">

          {children}

        </article>

        <div className="mt-14 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">

          <h2 className="text-lg font-bold text-slate-900">
            Continue Exploring
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Explore clear explanations, practical guides, and useful knowledge across different subjects.
          </p>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Explore PriceTag HUB
            <ArrowLeft className="rotate-180" size={16} />
          </Link>

        </div>

      </div>
    </main>
  );
}
