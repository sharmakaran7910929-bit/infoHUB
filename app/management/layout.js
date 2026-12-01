
import Breadcrumbs from "../../components/Breadcrumb";
import RelatedTopics from "../../components/ContinueReading";

export default function ManagementLayout({ children }) {
 
const relatedTopics = [
  {
    label: "Principles Of Management",
    href: "/management/principles-of-management",
  },
  {
    label: "14 Principles Of Management",
    href: "/management/14-principles-of-management",
  },
  {
    label: "Management Theories",
    href: "/management/management-theories",
  },
  {
    label: "Scientific Management",
    href: "/management/scientific-management",
  },
  {
    label: "Levels Of Management",
    href: "/management/levels-of-management",
  },
  {
    label: "Management Skills",
    href: "/management/management-skills",
  },
  {
    label: "Management Vs Administration",
    href: "/management/management-vs-administration",
  },
  {
    label: "Controlling In Management",
    href: "/management/controlling-in-management",
  },
  {
    label: "Conflict Management",
    href: "/management/conflict-management",
  },
  {
    label: "Self Management Skills",
    href: "/management/self-management-skills",
  },
  {
    label: "Time Management",
    href: "/management/time-management",
  },
  {
    label: "Theory X And Theory Y",
    href: "/management/theory-x-and-theory-y",
  },
];


  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900">
      {/* Management Section Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Section Information */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-blue-600">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                PriceTag HUB / Management
              </div>

              <h1 className="text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
                Management Learning Hub
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Understand management principles, organizational
                structures, leadership, management theories, employee
                motivation, productivity, and decision-making through
                clear explanations and practical business examples.
              </p>
            </div>

            {/* Knowledge Hub Card */}
            <div className="hidden rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 sm:block">
              <div className="text-xs font-medium uppercase tracking-widest text-blue-600">
                Knowledge Hub
              </div>

              <div className="mt-1 text-sm font-medium text-blue-900">
                Understand management step by step
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <Breadcrumbs />
      </div>

      {/* Page Content */}
      <div className="relative w-full">
        {children}
      </div>

      {/* Related Management Topics */}
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <RelatedTopics links={relatedTopics} />
      </div>
    </div>
  );
}
