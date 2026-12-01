
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Building2,
  CheckCircle2,
  Clock3,
  Cog,
  Compass,
  Factory,
  GitBranch,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Network,
  Settings,
  Target,
  Users,
  Workflow,
  BarChart3,
  ShieldCheck,
  RefreshCw,
  Scale,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Management Theories: Types, Evolution & Real-World Examples",
  description:
    "Understand major management theories, from scientific and classical management to human relations, systems, contingency, and modern approaches, with practical business examples.",
};

const theories = [
  {
    number: "01",
    title: "Scientific Management Theory",
    founder: "Frederick Winslow Taylor",
    period: "Early 20th Century",
    icon: Cog,
    question: "How can work be performed more efficiently?",
    explanation:
      "Scientific management focuses on improving productivity by studying how tasks are performed and identifying more efficient methods. Instead of relying only on personal habits or guesswork, managers analyze work processes, tools, time, and employee performance.",
    example:
      "A manufacturing company studies how workers assemble a product. It identifies unnecessary movements, improves the workstation layout, and standardizes the most efficient process.",
    reality:
      "Standardization can reduce waste and improve output, but treating employees like machines can reduce motivation. Efficiency should not come at the cost of safety, dignity, or reasonable working conditions.",
    applications: [
      "Production process improvement",
      "Workflow standardization",
      "Time and motion studies",
      "Operational efficiency",
    ],
  },
  {
    number: "02",
    title: "Administrative Management Theory",
    founder: "Henri Fayol",
    period: "Early 20th Century",
    icon: Building2,
    question: "How should an entire organization be managed?",
    explanation:
      "Administrative management focuses on the overall organization rather than only the efficiency of individual workers. Fayol explained management through functions such as planning, organizing, commanding, coordinating, and controlling, along with principles for effective administration.",
    example:
      "A growing retail company establishes department responsibilities, reporting relationships, coordinated objectives, and management procedures so that different stores operate consistently.",
    reality:
      "Clear management structure is useful as an organization grows. However, excessive hierarchy and approval procedures can slow decisions and discourage employees from taking initiative.",
    applications: [
      "Organizational structure",
      "Department coordination",
      "Management responsibilities",
      "Authority and accountability",
    ],
  },
  {
    number: "03",
    title: "Bureaucratic Management Theory",
    founder: "Max Weber",
    period: "Early 20th Century",
    icon: ShieldCheck,
    question: "How can large organizations operate consistently and fairly?",
    explanation:
      "Bureaucratic management emphasizes formal rules, defined responsibilities, hierarchical authority, documented procedures, and selection based on qualifications. Weber studied bureaucracy as a structured form of organization that could make administration more predictable.",
    example:
      "A bank follows documented procedures for approving loans. Employees have defined responsibilities, decisions are recorded, and customers are evaluated using established criteria.",
    reality:
      "Rules and documentation can reduce arbitrary decisions and improve accountability. But excessive paperwork, rigid procedures, and too many approval levels can make organizations slow and frustrating.",
    applications: [
      "Government administration",
      "Banking and compliance",
      "Formal reporting structures",
      "Standard operating procedures",
    ],
  },
  {
    number: "04",
    title: "Human Relations Theory",
    founder: "Elton Mayo and associated researchers",
    period: "1920s–1930s",
    icon: HeartHandshake,
    question: "Why do employee relationships and social conditions affect performance?",
    explanation:
      "Human relations theory brought attention to the social and psychological side of work. It emphasized that employees are not motivated only by wages and physical working conditions. Social relationships, recognition, group belonging, communication, and management attention can also influence workplace behavior.",
    example:
      "A company notices that one team has low morale despite receiving similar salaries to other teams. Managers improve communication, listen to employee concerns, recognize contributions, and encourage cooperation.",
    reality:
      "A supportive workplace matters, but good relationships cannot compensate for unfair salaries, unsafe conditions, unrealistic workloads, or poor management decisions. The famous Hawthorne studies are also more complex than the simplified claim that observation alone increases productivity.",
    applications: [
      "Employee engagement",
      "Team communication",
      "Workplace relationships",
      "Employee satisfaction",
    ],
  },
  {
    number: "05",
    title: "Behavioral Management Theory",
    founder: "Multiple contributors, including Maslow, McGregor and others",
    period: "Mid-20th Century",
    icon: Brain,
    question: "How do human needs, motivation, and behavior influence work?",
    explanation:
      "Behavioral management uses ideas from psychology and behavioral sciences to understand employees and managers. It examines motivation, leadership, decision-making, individual needs, group behavior, and workplace relationships.",
    example:
      "A manager discovers that employees are not responding to financial incentives alone. The organization introduces career development, greater responsibility, feedback, and opportunities to contribute ideas.",
    reality:
      "People have different motivations. A method that works for one employee may not work for another. Behavioral theories offer useful ways to understand people, but they should not be treated as universal formulas.",
    applications: [
      "Employee motivation",
      "Leadership development",
      "Organizational behavior",
      "Performance management",
    ],
  },
  {
    number: "06",
    title: "Quantitative Management Theory",
    founder: "Operations researchers and management scientists",
    period: "Developed During World War II; Expanded Afterward",
    icon: BarChart3,
    question: "How can data and mathematical models improve management decisions?",
    explanation:
      "Quantitative management applies mathematics, statistics, optimization, forecasting, and analytical models to management problems. It helps managers evaluate alternatives and make decisions using measurable information.",
    example:
      "An e-commerce business uses sales data and demand forecasts to estimate how much inventory to keep in different warehouses and how to allocate delivery resources.",
    reality:
      "Data can reveal patterns and improve decisions, but models depend on assumptions and data quality. A mathematically optimal decision may still fail if it ignores customers, employees, unexpected events, or practical constraints.",
    applications: [
      "Inventory optimization",
      "Demand forecasting",
      "Resource allocation",
      "Scheduling and logistics",
    ],
  },
  {
    number: "07",
    title: "Systems Management Theory",
    founder: "Ludwig von Bertalanffy influenced general systems thinking",
    period: "Mid-20th Century",
    icon: Network,
    question: "How do different parts of an organization affect one another?",
    explanation:
      "Systems theory views an organization as an interconnected system made up of different parts. Departments, employees, technology, suppliers, customers, and external conditions influence one another. A change in one area can create effects elsewhere.",
    example:
      "A manufacturer increases production without informing its logistics team. Products accumulate in storage, deliveries are delayed, and customer satisfaction falls. The problem is not limited to production; it is a system-wide coordination failure.",
    reality:
      "Thinking in systems helps managers see connections that individual departments may overlook. However, understanding every relationship can be difficult, especially in large organizations with changing conditions.",
    applications: [
      "Cross-department coordination",
      "Supply chain management",
      "Process improvement",
      "Organizational planning",
    ],
  },
  {
    number: "08",
    title: "Contingency Management Theory",
    founder: "Multiple contributors, including Fred Fiedler",
    period: "1960s Onward",
    icon: Compass,
    question: "Why does the same management approach not work in every situation?",
    explanation:
      "Contingency theory argues that there is no single management style or organizational structure that is best for every situation. Effective management depends on factors such as the environment, task, technology, employee capability, organizational size, and uncertainty.",
    example:
      "During a safety emergency, a factory manager may need to make quick, direct decisions. During a product design project, the same manager may encourage discussion and employee creativity.",
    reality:
      "Flexibility is valuable, but constantly changing management approaches without clear reasoning can confuse employees. Managers need to understand the situation before adapting their approach.",
    applications: [
      "Situational leadership",
      "Crisis management",
      "Organizational design",
      "Adapting to market changes",
    ],
  },
  {
    number: "09",
    title: "Total Quality Management (TQM)",
    founder: "Developed through contributions from quality thinkers such as W. Edwards Deming and Joseph Juran",
    period: "Expanded During the Mid-to-Late 20th Century",
    icon: CheckCircle2,
    question: "How can an organization improve quality continuously?",
    explanation:
      "Total Quality Management is an organization-wide approach to improving products, services, and processes. It emphasizes customer satisfaction, employee involvement, prevention of defects, measurement, and continuous improvement.",
    example:
      "A food processing company regularly examines customer complaints, production defects, packaging errors, and delivery problems. Teams use the findings to improve the entire process rather than simply blaming individual workers.",
    reality:
      "Quality improvement requires consistent leadership and employee involvement. Merely creating quality checklists or certificates does not guarantee better products or customer experiences.",
    applications: [
      "Quality assurance",
      "Customer satisfaction",
      "Defect reduction",
      "Continuous improvement",
    ],
  },
  {
    number: "10",
    title: "Learning Organization Theory",
    founder: "Strongly associated with Peter Senge",
    period: "Popularized in the 1990s",
    icon: GraduationCap,
    question: "How can an organization keep learning and adapting?",
    explanation:
      "The learning organization approach emphasizes continuous learning, shared knowledge, reflection, collaboration, and the ability to adapt. Organizations improve when employees and teams learn from both success and failure.",
    example:
      "A software company conducts project reviews after product launches. Teams document what worked, what failed, and what should change in the next release.",
    reality:
      "Encouraging learning is not enough if employees have no time, resources, or authority to apply what they learn. A learning culture must influence actual decisions and processes.",
    applications: [
      "Knowledge sharing",
      "Employee development",
      "Organizational learning",
      "Innovation and adaptation",
    ],
  },
];

const roadmap = [
  { label: "What Are Management Theories?", href: "#meaning" },
  { label: "Evolution Of Management Thinking", href: "#evolution" },
  { label: "Major Management Theories", href: "#major-theories" },
  { label: "How Theories Differ", href: "#comparison" },
  { label: "Real-World Business Example", href: "#business-example" },
  { label: "Modern Management Reality", href: "#modern-management" },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

export default function ManagementTheoriesPage() {
  return (
    <main className="bg-white text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-blue-700">
                <Brain size={16} />
                Management Knowledge
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Management Theories: How Organizations Learn To Manage Better
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Why do some managers focus on rules and efficiency, while
                others prioritize employee motivation, data, or flexibility?
                Management theories explain how different approaches to
                organizing people and work developed, what problems they solve,
                and when they are useful in the real world.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#major-theories"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Explore Management Theories
                  <ArrowRight size={17} />
                </a>
                <a
                  href="#evolution"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                >
                  See Their Evolution
                </a>
              </div>
            </div>

            {/* Conceptual diagram */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-900/5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Management Thinking
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      Different Approaches
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Brain size={27} />
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
                  <Target className="mx-auto mb-2 text-blue-600" size={25} />
                  <p className="font-bold text-slate-900">
                    Organizational Goals
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    What the organization wants to achieve
                  </p>
                </div>

                <div className="mx-auto h-7 w-px bg-blue-300" />

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Cog, label: "Efficiency" },
                    { icon: Users, label: "People" },
                    { icon: BarChart3, label: "Data" },
                    { icon: Compass, label: "Adaptation" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center"
                      >
                        <Icon
                          className="mx-auto mb-2 text-blue-600"
                          size={22}
                        />
                        <p className="text-xs font-semibold text-slate-700">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mx-auto h-7 w-px bg-blue-300" />

                <div className="rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 p-4 text-center text-white">
                  <Workflow className="mx-auto mb-1" size={23} />
                  <p className="text-sm font-semibold">
                    Effective Management
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  Different theories offer different ways to address
                  organizational challenges.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap - hidden on mobile */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4">
            <p className="text-sm font-semibold text-blue-600">
              What You Will Understand
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Explore This Topic
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {roadmap.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                  {index + 1}
                </span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">
                  {item.label}
                </span>
                <ArrowRight
                  size={15}
                  className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </section>

        {/* Introduction */}
        <section id="meaning" className="mx-auto mt-16 max-w-5xl scroll-mt-24">
          <SectionHeading
            eyebrow="Start With The Problem"
            title="What Are Management Theories?"
            description="Management theories are organized ideas and approaches that explain how managers can plan, organize, lead, and control work."
          />

          <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-4 leading-8 text-slate-600">
              <p>
                Imagine a company with 200 employees. Production is delayed,
                departments blame one another, employees are leaving, and
                managers cannot decide which problem to solve first.
              </p>
              <p>
                One manager may focus on improving the production process.
                Another may examine employee motivation. A third may analyze
                operational data, while someone else may redesign the
                organization's reporting structure.
              </p>
              <p>
                These different approaches reflect different ways of thinking
                about management. Management theories help explain why such
                approaches developed and what each one contributes.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
              <Lightbulb className="mb-4 text-blue-600" size={29} />
              <h3 className="text-lg font-bold text-slate-900">
                The Central Idea
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                There is more than one way to manage an organization. The
                appropriate approach depends on the problem, people,
                objectives, resources, and business environment.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Evolution */}
        <section
          id="evolution"
          className="mx-auto mt-16 max-w-5xl scroll-mt-24"
        >
          <SectionHeading
            eyebrow="How Management Thinking Changed"
            title="Evolution Of Management Theories"
            description="Management thinking developed as organizations became larger, technology changed, workers' expectations evolved, and business problems became more complex."
          />

          <div className="relative space-y-5">
            {[
              {
                period: "Early 1900s",
                title: "Focus On Structure And Efficiency",
                description:
                  "Industrial organizations needed higher productivity, clear responsibilities, and more systematic ways to organize large workforces.",
                examples:
                  "Scientific management, administrative management, and bureaucracy.",
                icon: Factory,
              },
              {
                period: "1920s–1940s",
                title: "Focus On People And Relationships",
                description:
                  "Researchers and managers increasingly examined employee behavior, social relationships, group dynamics, and workplace motivation.",
                examples:
                  "Human relations and early behavioral approaches.",
                icon: HeartHandshake,
              },
              {
                period: "1940s–1960s",
                title: "Focus On Data And Organizational Systems",
                description:
                  "Complex operations encouraged the use of mathematics, statistics, analytical models, and broader systems thinking.",
                examples:
                  "Quantitative management and systems theory.",
                icon: BarChart3,
              },
              {
                period: "1960s Onward",
                title: "Focus On Situations And Adaptability",
                description:
                  "Managers increasingly recognized that organizational success depends on the environment, technology, tasks, and people involved.",
                examples:
                  "Contingency theory and modern organizational approaches.",
                icon: RefreshCw,
              },
              {
                period: "Late 20th Century To Today",
                title: "Focus On Quality, Learning And Innovation",
                description:
                  "Organizations place greater emphasis on customer experience, continuous improvement, knowledge sharing, and the ability to adapt.",
                examples:
                  "Total Quality Management and learning organization approaches.",
                icon: GraduationCap,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.period}
                  className="relative flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-6 sm:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {item.period}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      Associated approaches: {item.examples}
                    </p>
                  </div>
                  <span className="hidden shrink-0 text-sm font-bold text-slate-300 sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            These periods are approximate. Management theories overlap, and
            many approaches developed alongside one another rather than
            replacing earlier ideas completely.
          </p>
        </section>

        {/* Major theories */}
        <section
          id="major-theories"
          className="mx-auto mt-16 max-w-5xl scroll-mt-24"
        >
          <SectionHeading
            eyebrow="The Major Approaches"
            title="10 Important Management Theories Explained"
            description="Each theory highlights a different management problem. Understanding the problem behind an approach makes it easier to recognize where that approach is useful."
          />

          <div className="space-y-5">
            {theories.map((theory) => {
              const Icon = theory.icon;

              return (
                <article
                  key={theory.number}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={24} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-blue-600">
                            THEORY {theory.number}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                            {theory.period}
                          </span>
                        </div>

                        <h3 className="mt-2 text-xl font-bold text-slate-900">
                          {theory.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Associated with: {theory.founder}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl bg-blue-50/80 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        The Problem It Tries To Solve
                      </p>
                      <p className="mt-2 font-semibold leading-7 text-slate-800">
                        {theory.question}
                      </p>
                    </div>

                    <p className="mt-5 leading-8 text-slate-600">
                      {theory.explanation}
                    </p>

                    <div className="mt-5 grid gap-3 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Real-World Example
                        </p>
                        <p className="mt-2 text-sm leading-7 text-slate-700">
                          {theory.example}
                        </p>
                      </div>

                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                          Practical Reality
                        </p>
                        <p className="mt-2 text-sm leading-7 text-slate-700">
                          {theory.reality}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Where It Can Be Applied
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {theory.applications.map((application) => (
                          <span
                            key={application}
                            className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800"
                          >
                            {application}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
<AdSlot />
        {/* Comparison */}
        <section
          id="comparison"
          className="mx-auto mt-16 max-w-5xl scroll-mt-24"
        >
          <SectionHeading
            eyebrow="Understand The Differences"
            title="How Do Management Theories Differ?"
            description="The theories are easier to remember when compared by the main issue they focus on."
          />

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-blue-50 text-slate-800">
                  <th className="p-4 font-bold">Approach</th>
                  <th className="p-4 font-bold">Main Focus</th>
                  <th className="p-4 font-bold">Typical Management Question</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {[
                  ["Scientific", "Work efficiency", "How can tasks be performed better?"],
                  ["Administrative", "Overall organization", "How should management coordinate the organization?"],
                  ["Bureaucratic", "Rules and authority", "How can decisions remain consistent?"],
                  ["Human Relations", "Social relationships", "How do workplace relationships affect performance?"],
                  ["Behavioral", "Human behavior", "What motivates people at work?"],
                  ["Quantitative", "Data and models", "How can decisions be analyzed?"],
                  ["Systems", "Interconnected parts", "How does one department affect another?"],
                  ["Contingency", "Situational fit", "What approach suits this situation?"],
                  ["TQM", "Quality improvement", "How can quality improve continuously?"],
                  ["Learning Organization", "Organizational learning", "How can the organization keep improving?"],
                ].map((row) => (
                  <tr key={row[0]} className="align-top">
                    <td className="p-4 font-semibold text-slate-900">
                      {row[0]}
                    </td>
                    <td className="p-4 text-slate-600">{row[1]}</td>
                    <td className="p-4 leading-6 text-slate-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Business example */}
        <section
          id="business-example"
          className="mx-auto mt-16 max-w-5xl scroll-mt-24"
        >
          <SectionHeading
            eyebrow="Theory In Action"
            title="One Business, Different Management Approaches"
            description="Imagine an online shopping company experiencing delayed deliveries, rising customer complaints, and employee turnover. Different theories help managers examine different parts of the problem."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-gradient-to-r from-blue-600 to-sky-500 p-6 text-white">
              <div className="flex items-center gap-3">
                <Building2 size={28} />
                <div>
                  <h3 className="text-xl font-bold">
                    An Online Retail Company
                  </h3>
                  <p className="mt-1 text-sm text-blue-100">
                    Business challenge: Growth is creating operational problems
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100 bg-white">
              {[
                {
                  title: "Improve Warehouse Productivity",
                  theory: "Scientific Management",
                  description:
                    "Study picking, packing, and dispatch processes to remove unnecessary steps.",
                },
                {
                  title: "Clarify Department Responsibilities",
                  theory: "Administrative Management",
                  description:
                    "Define who is responsible for inventory, customer service, logistics, and operations.",
                },
                {
                  title: "Reduce Employee Turnover",
                  theory: "Human Relations And Behavioral Management",
                  description:
                    "Investigate employee concerns, workload, recognition, management behavior, and development opportunities.",
                },
                {
                  title: "Find The Delivery Bottleneck",
                  theory: "Quantitative Management",
                  description:
                    "Analyze delivery times, order volumes, route data, and warehouse capacity.",
                },
                {
                  title: "Fix Coordination Between Teams",
                  theory: "Systems Management",
                  description:
                    "Understand how inventory, sales, warehouse operations, and delivery influence one another.",
                },
                {
                  title: "Adapt To Seasonal Demand",
                  theory: "Contingency Management",
                  description:
                    "Adjust staffing, inventory, and delivery capacity when demand changes.",
                },
                {
                  title: "Prevent Repeated Service Problems",
                  theory: "Total Quality Management",
                  description:
                    "Track customer complaints, identify recurring causes, and improve processes.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4 p-5 sm:p-6">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      Approach: {item.theory}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-semibold text-blue-900">
              What Should The Manager Learn?
            </p>
            <p className="mt-2 leading-7 text-blue-800">
              A complex business problem rarely has only one cause. Improving
              warehouse efficiency will not automatically solve employee
              dissatisfaction or poor coordination. Managers often need to
              combine insights from multiple theories.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Modern reality */}
        <section
          id="modern-management"
          className="mx-auto mt-16 max-w-5xl scroll-mt-24"
        >
          <SectionHeading
            eyebrow="The Modern Workplace"
            title="Which Management Theory Is Best Today?"
            description="There is no universally best theory. The right approach depends on what the organization is trying to achieve and the conditions in which it operates."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-emerald-700">
                <CheckCircle2 size={25} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                What Modern Managers Can Combine
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• Scientific methods for improving efficiency</li>
                <li>• Administrative principles for clear responsibilities</li>
                <li>• Behavioral insights for understanding employees</li>
                <li>• Quantitative analysis for informed decisions</li>
                <li>• Systems thinking for cross-team coordination</li>
                <li>• Contingency thinking for adapting to situations</li>
                <li>• Quality and learning approaches for improvement</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-amber-700">
                <Lightbulb size={25} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Common Management Mistakes
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• Applying one theory to every situation</li>
                <li>• Focusing on output while ignoring employee well-being</li>
                <li>• Collecting data without understanding its context</li>
                <li>• Creating rules that slow down necessary decisions</li>
                <li>• Improving departments without coordinating the whole system</li>
                <li>• Treating management models as guaranteed solutions</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900">
              Management Is About Choosing The Right Approach
            </h3>
            <p className="mt-3 leading-8 text-slate-600">
              A factory may need strict safety procedures and standardized
              processes. A creative agency may benefit from collaboration and
              employee initiative. A hospital needs clear authority and
              coordination, but also responsive decisions when patient needs
              change.
            </p>
            <p className="mt-3 leading-8 text-slate-600">
              The same organization may need different approaches in different
              departments or situations. Good managers understand the
              underlying problem before selecting a management method.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Key Takeaway
            </h2>
            <p className="mt-4 leading-8 text-slate-700">
              Management theories represent the evolution of how people
              understand organizations, work, leadership, efficiency, and
              human behavior. Each approach contributes a different
              perspective, from improving individual tasks to understanding
              entire organizational systems.
            </p>
            <p className="mt-3 leading-8 text-slate-700">
              The most useful lesson is not to memorize theories as isolated
              definitions. It is to recognize the management problem each
              theory addresses and understand when its ideas can be applied
              effectively.
            </p>
          </div>
        </section>

        
      </div>
    </main>
  );
}
