
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Compass,
  GitBranch,
  GraduationCap,
  Handshake,
  Layers3,
  Lightbulb,
  Network,
  Settings2,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata = {
  title: "Management: Principles, Skills, Theories & Practices Explained | PriceTag HUB",
  description:
    "Understand management in the real world. Explore management principles, functions, skills, theories, leadership levels, conflict resolution, and practical business management concepts.",
  keywords: [
    "management",
    "principles of management",
    "management skills",
    "management theories",
    "functions of management",
    "levels of management",
    "scientific management",
    "time management",
    "conflict management",
  ],
};

const topics = [
  {
    title: "Principles Of Management",
    href: "/management/principles-of-management",
    description:
      "Understand the fundamental guidelines that help managers organize people, resources, responsibilities, and business activities effectively.",
    icon: Compass,
    tag: "Fundamentals",
  },
  {
    title: "14 Principles Of Management",
    href: "/management/14-principles-of-management",
    description:
      "Explore Henri Fayol's 14 management principles and understand how ideas like unity of command, discipline, and division of work apply to modern organizations.",
    icon: BookOpen,
    tag: "Fayol's Framework",
  },
  {
    title: "Management Theories",
    href: "/management/management-theories",
    description:
      "Discover how different management approaches explain workplace behavior, productivity, leadership, organizational structure, and decision-making.",
    icon: Brain,
    tag: "Management Approaches",
  },
  {
    title: "Scientific Management",
    href: "/management/scientific-management",
    description:
      "Learn how Frederick Taylor introduced systematic work methods, efficiency measurement, task specialization, and productivity improvement.",
    icon: Settings2,
    tag: "Efficiency",
  },
  {
    title: "Levels Of Management",
    href: "/management/levels-of-management",
    description:
      "Understand top-level, middle-level, and lower-level management, and how responsibilities change from strategic decisions to daily operations.",
    icon: Layers3,
    tag: "Organizational Structure",
  },
  {
    title: "Management Skills",
    href: "/management/management-skills",
    description:
      "Explore technical, human, and conceptual skills that help managers solve problems, guide employees, and achieve organizational goals.",
    icon: GraduationCap,
    tag: "Professional Skills",
  },
  {
    title: "Management Vs Administration",
    href: "/management/management-vs-administration",
    description:
      "Understand the differences between management and administration, including their responsibilities, decision-making roles, and practical overlap.",
    icon: GitBranch,
    tag: "Comparison",
  },
  {
    title: "Controlling In Management",
    href: "/management/controlling-in-management",
    description:
      "Learn how organizations measure performance, compare actual results with targets, identify deviations, and take corrective action.",
    icon: ClipboardCheck,
    tag: "Performance Control",
  },
  {
    title: "Conflict Management",
    href: "/management/conflict-management",
    description:
      "Understand why workplace disagreements happen and how managers handle different opinions, competing interests, and employee conflicts.",
    icon: Handshake,
    tag: "Workplace Relationships",
  },
  {
    title: "Self Management Skills",
    href: "/management/self-management-skills",
    description:
      "Develop personal discipline, emotional control, responsibility, and independent decision-making to manage your work and behavior effectively.",
    icon: ShieldCheck,
    tag: "Personal Development",
  },
  {
    title: "Time Management",
    href: "/management/time-management",
    description:
      "Understand how to prioritize tasks, reduce wasted time, manage deadlines, and use available time more productively.",
    icon: Clock3,
    tag: "Productivity",
  },
  {
    title: "Theory X And Theory Y",
    href: "/management/theory-x-and-theory-y",
    description:
      "Explore Douglas McGregor's two contrasting assumptions about employee motivation and how managerial beliefs influence workplace culture.",
    icon: Users,
    tag: "Motivation",
  },
];

const managementFunctions = [
  {
    number: "01",
    title: "Planning",
    description: "Deciding what needs to be achieved and how.",
    icon: Target,
  },
  {
    number: "02",
    title: "Organizing",
    description: "Arranging people, responsibilities, and resources.",
    icon: Network,
  },
  {
    number: "03",
    title: "Leading",
    description: "Guiding, motivating, and coordinating people.",
    icon: Users,
  },
  {
    number: "04",
    title: "Controlling",
    description: "Measuring results and correcting deviations.",
    icon: CheckCircle2,
  },
];

export default function ManagementPage() {
  return (
    <main className="bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-6 py-10 sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BriefcaseBusiness size={14} />
                MANAGEMENT KNOWLEDGE HUB
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Management: How Organizations Turn People And Resources Into Results
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Why do some organizations work efficiently while others
                struggle despite having talented employees and sufficient
                resources? The difference often lies in how work is planned,
                organized, guided, and controlled.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Explore the principles, skills, theories, and practical
                decisions behind management. Understand how managers handle
                people, solve problems, allocate resources, and move
                organizations towards their goals.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#management-topics"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-800"
                >
                  Explore Management Topics
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/management/principles-of-management"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
                >
                  Start Learning
                </Link>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-100/70 sm:p-6">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      The Management System
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      From decisions to results
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
                    <Workflow size={23} />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-blue-700">
                      <Lightbulb size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Goals & Planning
                      </p>
                      <p className="text-xs text-slate-500">
                        Decide the direction
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-400" size={19} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-indigo-700">
                      <Network size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        People & Resources
                      </p>
                      <p className="text-xs text-slate-500">
                        Organize the work
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-400" size={19} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-sky-700">
                      <Users size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Leadership & Action
                      </p>
                      <p className="text-xs text-slate-500">
                        Coordinate execution
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-400" size={19} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-emerald-700">
                      <Zap size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Performance & Results
                      </p>
                      <p className="text-xs text-slate-500">
                        Measure and improve
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-3 text-center text-xs font-medium text-white">
                  <Building2 size={16} />
                  Organizational Goals
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand - Hidden on Mobile */}
        <section className="mt-10 hidden rounded-2xl border border-blue-100 bg-blue-50/60 p-6 md:block">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Your Learning Roadmap
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Follow these interconnected areas to understand how management
              works in real organizations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="group flex items-start gap-3 rounded-xl border border-blue-100 bg-white p-3 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-700 transition group-hover:bg-blue-100">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                      {topic.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Explore Topic {index + 1}
                    </p>
                  </div>
                  <ArrowRight
                    size={15}
                    className="ml-auto mt-1 shrink-0 text-slate-400 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Introduction */}
        <section className="mt-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Understanding The Bigger Picture
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Is Management In The Real World?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Management is the process of working with and through people
              to achieve organizational objectives by planning, organizing,
              leading, and controlling available resources.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Imagine a company launching a new product. Someone must
              understand customer demand, prepare a budget, assign work to
              different teams, manage deadlines, solve disagreements, and
              check whether the launch is successful. These activities are
              connected parts of management.
            </p>
          </div>
        </section>

        {/* Functions Diagram */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Four Core Functions Of Management
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              These functions provide a practical framework for understanding
              how managers turn organizational objectives into actual work.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {managementFunctions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                      <Icon size={23} />
                    </div>
                    <span className="text-2xl font-bold text-blue-100">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
            <p className="text-sm leading-7 text-slate-700">
              <strong className="text-blue-800">Reality Check:</strong>{" "}
              These functions are not always performed in a fixed sequence.
              Managers frequently plan, organize, lead, and monitor activities
              simultaneously. A sudden supply problem, for example, may force
              a manager to revise a plan while coordinating employees and
              controlling costs.
            </p>
          </div>
        </section>

        {/* All Child Topics */}
        <section id="management-topics" className="mt-14 scroll-mt-8">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Explore The Knowledge Library
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Management Topics Explained
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Explore each topic to understand its concepts, practical
              applications, important differences, and relevance to modern
              workplaces and organizations.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/60"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl bg-gradient-to-br from-blue-50 to-sky-100 p-3 text-blue-700 transition group-hover:from-blue-100 group-hover:to-sky-200">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="mt-4 w-fit rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                    {topic.tag}
                  </span>

                  <h3 className="mt-3 text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                    {topic.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {topic.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                    Explore Topic
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Real World Example */}
        <section className="mt-14">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <BriefcaseBusiness size={24} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Practical Application
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                  Management In Action: A Growing Retail Business
                </h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              Consider a retail store that starts receiving more customer
              orders than it can handle. Sales are increasing, but deliveries
              are delayed, employees are confused, and customers are
              complaining.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <div className="mt-1 rounded-lg bg-white p-2 text-blue-700 shadow-sm">
                  <Target size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Planning The Response
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The manager estimates demand, sets delivery targets, and
                    decides how many additional workers may be required.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 rounded-lg bg-white p-2 text-blue-700 shadow-sm">
                  <Network size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Organizing Resources
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Employees receive clear responsibilities, inventory is
                    reorganized, and delivery operations are coordinated.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 rounded-lg bg-white p-2 text-blue-700 shadow-sm">
                  <Users size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Managing People
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The manager communicates expectations, resolves
                    disagreements, and motivates employees during busy periods.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 rounded-lg bg-white p-2 text-blue-700 shadow-sm">
                  <ClipboardCheck size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Monitoring Performance
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Delivery times, customer complaints, employee workload,
                    and operating costs are reviewed to identify problems.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-blue-100 bg-white p-4">
              <p className="text-sm leading-7 text-slate-700">
                <strong className="text-blue-800">The Real Lesson:</strong>{" "}
                Increasing the number of employees alone may not solve the
                problem. Without proper coordination, clear responsibilities,
                communication, and performance monitoring, adding more people
                can increase costs without improving results. Good management
                connects all these activities.
              </p>
            </div>
          </div>
        </section>

        {/* Management Reality */}
        <section className="mt-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Lightbulb size={23} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                What Management Looks Like In Reality
              </h2>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                Management is not simply giving instructions or supervising
                employees. It involves making decisions with incomplete
                information, balancing competing priorities, and responding
                to unexpected situations.
              </p>

              <p>
                A manager may have a well-designed plan but still face
                employee turnover, supplier delays, changing customer
                preferences, budget limitations, or market competition.
                Management requires adapting to these conditions rather than
                blindly following a plan.
              </p>

              <p>
                Another important reality is that effective management does
                not guarantee success in every situation. External factors
                such as economic conditions, regulations, technology, and
                competition can influence organizational results.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-14 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-7 text-white sm:p-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-100">
              <BookOpen size={17} />
              CONTINUE EXPLORING
            </div>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Start With The Foundations Of Management
            </h2>

            <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
              Build a clear understanding of management principles before
              exploring advanced theories, organizational structures, and
              practical management skills.
            </p>

            <Link
              href="/management/principles-of-management"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
            >
              Explore Principles Of Management
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
