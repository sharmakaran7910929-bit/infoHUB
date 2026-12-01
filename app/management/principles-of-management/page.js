
import Link from "next/link";
import {
  ArrowRight,
  Target,
  Users,
  Network,
  Scale,
  ShieldCheck,
  UserCheck,
  ClipboardCheck,
  Lightbulb,
  Building2,
  BriefcaseBusiness,
  Workflow,
  RefreshCw,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Handshake,
  Settings2,
  BookOpen,
  Compass,
  MessageSquare,
  BarChart3,
  Clock3,
  Gauge,
  HeartHandshake,
  Layers3,
  Search,
  Award,
  GitBranch,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Principles Of Management: Meaning, Importance & Practical Examples | PriceTag HUB",
  description:
    "Understand the fundamental principles of effective management, including planning, coordination, delegation, accountability, communication, decision-making, and continuous improvement with real-world business examples.",
};

const roadmap = [
  { label: "Meaning Of Management Principles", href: "#meaning", icon: BookOpen },
  { label: "Why Management Principles Matter", href: "#importance", icon: Target },
  { label: "Core Principles Of Effective Management", href: "#core-principles", icon: Layers3 },
  { label: "Management In A Real Business", href: "#business-example", icon: Building2 },
  { label: "Management Mistakes And Reality", href: "#reality", icon: AlertTriangle },
  { label: "Applying Principles In Practice", href: "#application", icon: Workflow },
];

const principles = [
  {
    number: "01",
    title: "Goal Alignment",
    icon: Target,
    meaning:
      "Every important activity should contribute towards clearly defined organizational objectives. Employees and departments need to understand what the organization is trying to achieve.",
    example:
      "A company wants to improve customer satisfaction. Its sales team focuses on honest product information, its support team reduces complaint resolution time, and its operations team improves delivery reliability.",
    reality:
      "Departments can achieve their individual targets while the organization still fails. For example, increasing sales through misleading promises may damage long-term customer relationships.",
    application: "Connect individual and departmental targets with organizational goals.",
  },
  {
    number: "02",
    title: "Planning Before Action",
    icon: ClipboardCheck,
    meaning:
      "Managers should think ahead, identify requirements, evaluate possible challenges, and decide how available resources will be used before starting important activities.",
    example:
      "Before opening a new store, management evaluates location, customer demand, rent, staffing requirements, inventory, and expected operating costs.",
    reality:
      "Planning cannot predict everything. Market conditions, unexpected expenses, and customer behavior can change. Good plans need room for revision.",
    application: "Set objectives, estimate resources, identify risks, and prepare alternatives.",
  },
  {
    number: "03",
    title: "Effective Coordination",
    icon: Network,
    meaning:
      "Different people and departments should work in a coordinated manner so that their activities support one another instead of creating unnecessary delays or conflicts.",
    example:
      "During a product launch, marketing communicates promotional dates to sales, production confirms stock availability, and logistics prepares deliveries.",
    reality:
      "Even skilled departments can produce poor results when they do not share information or coordinate their schedules.",
    application: "Create shared plans, clear communication channels, and regular coordination.",
  },
  {
    number: "04",
    title: "Delegation Of Authority",
    icon: UserCheck,
    meaning:
      "Managers should distribute suitable responsibilities and decision-making authority to employees instead of keeping every decision at the top.",
    example:
      "A regional manager allows individual store managers to handle routine staffing and customer service decisions within defined limits.",
    reality:
      "Delegating tasks without granting enough authority creates frustration. Delegating without clear boundaries can also create inconsistent decisions.",
    application: "Match responsibilities with appropriate authority, resources, and decision limits.",
  },
  {
    number: "05",
    title: "Accountability And Responsibility",
    icon: ShieldCheck,
    meaning:
      "People should understand what they are responsible for and be answerable for the decisions and results within their assigned roles.",
    example:
      "A project manager is responsible for coordinating project activities, monitoring progress, and reporting delays instead of blaming individual team members for every problem.",
    reality:
      "Accountability should not mean finding someone to blame. Managers must also examine whether employees had the information, authority, and resources required to perform.",
    application: "Define ownership, measurable expectations, and fair performance reviews.",
  },
  {
    number: "06",
    title: "Effective Communication",
    icon: MessageSquare,
    meaning:
      "Information, instructions, expectations, and feedback should reach the right people clearly and at the right time.",
    example:
      "When a supplier delays an important shipment, purchasing immediately informs production and sales so that delivery commitments can be adjusted.",
    reality:
      "Sending more messages does not automatically improve communication. Unclear instructions, missing context, and information overload can make coordination worse.",
    application: "Encourage clear instructions, active listening, timely updates, and feedback.",
  },
  {
    number: "07",
    title: "Informed Decision-Making",
    icon: Scale,
    meaning:
      "Managers should evaluate available information, consider alternatives, understand risks, and make decisions that suit the situation.",
    example:
      "A business notices declining sales and investigates customer feedback, competitor pricing, product quality, and changing demand before reducing prices.",
    reality:
      "Managers rarely have perfect information. Delaying every decision until all facts are available can be as harmful as making decisions without analysis.",
    application: "Use relevant evidence, compare alternatives, assess risks, and review outcomes.",
  },
  {
    number: "08",
    title: "Efficiency And Effectiveness",
    icon: Gauge,
    meaning:
      "Management should focus on achieving the intended objectives while using time, money, people, and other resources responsibly.",
    example:
      "A delivery company improves its route planning to serve more customers without unnecessarily increasing fuel consumption and delivery costs.",
    reality:
      "Doing something quickly does not mean doing it correctly. Similarly, achieving a target at an unsustainable cost may not be a genuine success.",
    application: "Measure both the results achieved and the resources consumed.",
  },
  {
    number: "09",
    title: "Employee Motivation And Participation",
    icon: HeartHandshake,
    meaning:
      "Employees should receive appropriate support, recognition, opportunities, and involvement so that they can contribute effectively.",
    example:
      "A company invites employees to suggest process improvements, recognizes useful contributions, and provides training for career development.",
    reality:
      "Different employees respond to different forms of motivation. A financial reward may encourage one employee, while professional growth or flexibility may matter more to another.",
    application: "Understand employee needs and create opportunities for meaningful participation.",
  },
  {
    number: "10",
    title: "Adaptability And Flexibility",
    icon: RefreshCw,
    meaning:
      "Management practices should change when business conditions, technology, customer expectations, or organizational requirements change.",
    example:
      "A retailer introduces online ordering and home delivery when customers increasingly prefer shopping through digital channels.",
    reality:
      "Changing everything whenever a new trend appears creates instability. Managers need to distinguish meaningful changes from temporary distractions.",
    application: "Monitor changing conditions and adjust plans when evidence supports a change.",
  },
  {
    number: "11",
    title: "Ethics And Fairness",
    icon: Scale,
    meaning:
      "Management decisions should consider honesty, fairness, legal responsibilities, employee dignity, and the interests of affected stakeholders.",
    example:
      "A company communicates product limitations honestly instead of hiding defects to increase short-term sales.",
    reality:
      "A profitable decision is not necessarily an ethical decision. Unfair practices can damage employee trust, customer confidence, and organizational reputation.",
    application: "Use transparent policies, fair processes, and responsible decision-making.",
  },
  {
    number: "12",
    title: "Customer And Stakeholder Focus",
    icon: Users,
    meaning:
      "Organizations should understand the needs of customers and other stakeholders while balancing their legitimate interests with business objectives.",
    example:
      "A software company studies customer complaints and improves its product instead of focusing only on the number of new subscriptions.",
    reality:
      "Satisfying every stakeholder is not always possible. Managers must make reasonable trade-offs without ignoring important obligations.",
    application: "Collect feedback, understand expectations, and consider long-term relationships.",
  },
  {
    number: "13",
    title: "Continuous Improvement",
    icon: TrendingUp,
    meaning:
      "Organizations should regularly examine their processes, identify weaknesses, learn from mistakes, and look for practical ways to improve performance.",
    example:
      "A manufacturing business studies product defects every month and changes its inspection process to reduce recurring quality problems.",
    reality:
      "Not every change improves performance. Unnecessary process changes can increase costs and create confusion. Improvements should be evaluated.",
    application: "Measure performance, identify root causes, test improvements, and review results.",
  },
  {
    number: "14",
    title: "Monitoring And Feedback",
    icon: BarChart3,
    meaning:
      "Managers should regularly compare actual performance with expectations and use feedback to identify problems and improve future decisions.",
    example:
      "A retail manager reviews sales, customer complaints, inventory levels, and employee workload to identify operational weaknesses.",
    reality:
      "Measuring too many indicators can distract managers from what really matters. Performance data must be interpreted in context.",
    application: "Use relevant performance indicators and take corrective action when necessary.",
  },
];

const importance = [
  {
    title: "Clear Organizational Direction",
    icon: Compass,
    description:
      "Employees understand priorities and how their activities contribute to the organization's larger objectives.",
  },
  {
    title: "Better Use Of Resources",
    icon: Gauge,
    description:
      "Time, money, equipment, and employee capabilities can be allocated more thoughtfully.",
  },
  {
    title: "Stronger Coordination",
    icon: Network,
    description:
      "Departments can share information and avoid conflicting priorities or duplicated work.",
  },
  {
    title: "Improved Decision Quality",
    icon: Lightbulb,
    description:
      "Managers can approach complex situations through structured evaluation rather than guesswork alone.",
  },
  {
    title: "Employee Development",
    icon: Users,
    description:
      "Delegation, communication, and participation help employees develop skills and take responsibility.",
  },
  {
    title: "Long-Term Sustainability",
    icon: TrendingUp,
    description:
      "Ethical practices, customer relationships, and continuous improvement support organizational stability.",
  },
];

export default function PrinciplesOfManagementPage() {
  return (
    <main className="w-full bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-8 sm:px-9 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />

          <div className="relative grid items-center gap-9 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BriefcaseBusiness size={14} />
                MANAGEMENT FUNDAMENTALS
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Principles Of Management: How To Manage People, Resources And Decisions Effectively
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Why do some businesses coordinate people, manage resources,
                and respond to problems effectively while others struggle
                with confusion, poor decisions, and wasted effort?
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Effective management depends on more than giving instructions.
                It requires clear objectives, thoughtful planning, coordination,
                accountability, communication, ethical decisions, and the
                ability to adapt when circumstances change.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#core-principles"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Explore Management Principles
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="#business-example"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
                >
                  See Business Examples
                </Link>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-100/70">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Effective Management
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Connecting decisions with results
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <Workflow size={24} />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <div className="flex items-center gap-3">
                      <Target size={22} className="text-blue-700" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          Organizational Goals
                        </p>
                        <p className="text-xs text-slate-500">
                          Define the desired results
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight size={18} className="rotate-90 text-blue-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-3 text-center">
                      <ClipboardCheck className="mx-auto text-indigo-700" size={22} />
                      <p className="mt-2 text-xs font-bold text-slate-800">
                        Planning
                      </p>
                    </div>
                    <div className="rounded-xl border border-sky-100 bg-sky-50 p-3 text-center">
                      <Network className="mx-auto text-sky-700" size={22} />
                      <p className="mt-2 text-xs font-bold text-slate-800">
                        Coordination
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight size={18} className="rotate-90 text-blue-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-center">
                      <Users className="mx-auto text-amber-700" size={22} />
                      <p className="mt-2 text-xs font-bold text-slate-800">
                        People
                      </p>
                    </div>
                    <div className="rounded-xl border border-purple-100 bg-purple-50 p-3 text-center">
                      <Scale className="mx-auto text-purple-700" size={22} />
                      <p className="mt-2 text-xs font-bold text-slate-800">
                        Decisions
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight size={18} className="rotate-90 text-blue-400" />
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                    <div className="flex items-center justify-center gap-2">
                      <TrendingUp size={21} className="text-emerald-700" />
                      <p className="text-sm font-bold text-slate-800">
                        Sustainable Results
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-slate-400">
                  A practical framework for effective organizational management
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mt-8 hidden rounded-2xl border border-blue-100 bg-blue-50/60 p-6 md:block">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Learning Roadmap
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Explore the foundations of effective management and how
              managers apply them to real organizational situations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {roadmap.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                    <Icon size={19} />
                  </div>
                  <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                    {item.label}
                  </span>
                  <ArrowRight
                    size={15}
                    className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* MEANING */}
        <section id="meaning" className="mt-12 scroll-mt-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Understanding The Concept
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              What Are The Principles Of Management?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Principles of management are general guidelines that help
              managers make decisions, organize work, coordinate people,
              use resources, and achieve organizational objectives.
              They provide a logical foundation for handling common
              management challenges.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Consider a business with 100 employees. Without clear
              responsibilities, communication, planning, and coordination,
              even talented employees may work in conflicting directions.
              Management principles help create an environment in which
              individual efforts contribute to shared goals.
            </p>

            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-1 shrink-0 text-blue-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Think Of Them As Management Guidelines
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    A manager needs to decide what should be done, who
                    should do it, what authority is required, how progress
                    will be measured, and what happens when something
                    goes wrong. Management principles help guide these
                    everyday decisions.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              Different management thinkers have proposed specific
              frameworks and principles. For example, Henri Fayol's
              well-known 14 principles form a separate historical
              framework, which we explore in detail in our dedicated guide.
            </p>

            <Link
              href="/management/14-principles-of-management"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
            >
              Explore Henri Fayol's 14 Principles
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
<AdSlot />
        {/* IMPORTANCE */}
        <section id="importance" className="mt-14 scroll-mt-8">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Why They Matter
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Why Are Management Principles Important?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Organizations face problems involving people, resources,
              deadlines, competition, and changing customer expectations.
              Management principles provide a structured way to handle
              these challenges.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {importance.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="w-fit rounded-xl bg-blue-50 p-3 text-blue-700">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CORE PRINCIPLES */}
        <section id="core-principles" className="mt-14 scroll-mt-8">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Practical Management Framework
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              14 Core Principles Of Effective Management
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              These are practical management guidelines covering
              organizational goals, people, processes, decisions,
              and performance. They are presented as a useful
              contemporary framework, not as a universally fixed
              or historically attributed list.
            </p>
          </div>

          <div className="space-y-4">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.number}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-700">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-blue-600">
                        MANAGEMENT PRINCIPLE {principle.number}
                      </span>

                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {principle.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {principle.meaning}
                      </p>

                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="rounded-xl bg-blue-50/70 p-4">
                          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800">
                            <Building2 size={15} />
                            Real-World Example
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-700">
                            {principle.example}
                          </p>
                        </div>

                        <div className="rounded-xl bg-amber-50/70 p-4">
                          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                            <Lightbulb size={15} />
                            Practical Reality
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-700">
                            {principle.reality}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-700" />
                        <p className="text-sm leading-6 text-slate-700">
                          <strong className="text-emerald-800">
                            Practical Application:
                          </strong>{" "}
                          {principle.application}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
<AdSlot />
        {/* BUSINESS EXAMPLE */}
        <section id="business-example" className="mt-14 scroll-mt-8">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Applied Management
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Real-World Example: Managing A Growing Retail Business
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Imagine a retail business that starts receiving more
              orders than it can handle. Sales are increasing, but
              deliveries are delayed, employees are confused, and
              customers are complaining.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                <Building2 size={25} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  The Business Challenge
                </h3>
                <p className="text-xs text-slate-500">
                  Increasing orders with operational difficulties
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Set Clear Objectives",
                  icon: Target,
                  detail:
                    "Management establishes realistic delivery targets and identifies the main causes of customer dissatisfaction.",
                },
                {
                  title: "Plan Resources",
                  icon: ClipboardCheck,
                  detail:
                    "The business reviews staffing, inventory, delivery capacity, and operating expenses before expanding operations.",
                },
                {
                  title: "Coordinate Teams",
                  icon: Network,
                  detail:
                    "Sales, inventory, packaging, and delivery teams share information and follow a common operational plan.",
                },
                {
                  title: "Delegate Decisions",
                  icon: UserCheck,
                  detail:
                    "Supervisors receive authority to handle routine customer issues and solve operational problems within defined limits.",
                },
                {
                  title: "Monitor And Improve",
                  icon: BarChart3,
                  detail:
                    "Management tracks delivery times, complaints, order accuracy, and costs to determine whether changes are working.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:gap-4 sm:p-5"
                  >
                    <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-700">
                      <Icon size={21} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <span className="text-xs font-semibold text-slate-400">
                          STEP {index + 1}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-emerald-700" size={21} />
                <h3 className="font-bold text-emerald-900">
                  The Expected Improvement
                </h3>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Better coordination, realistic planning, and clear
                responsibilities can reduce avoidable delays and
                improve customer experience. However, actual results
                depend on execution, available resources, and market
                conditions.
              </p>
            </div>
          </div>
        </section>

        {/* MANAGEMENT DIAGRAM */}
        <section className="mt-14">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Connecting The Principles
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              How Management Principles Work Together
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Management principles are not isolated activities.
              They influence one another throughout the life of
              an organization.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:p-7">
            <div className="mx-auto max-w-2xl space-y-3">
              <div className="rounded-xl border border-blue-200 bg-white p-4 text-center">
                <Target className="mx-auto text-blue-700" size={24} />
                <h3 className="mt-2 font-bold text-slate-900">
                  Organizational Objectives
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Define what success should look like
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-blue-400" size={20} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-indigo-100 bg-white p-4 text-center">
                  <ClipboardCheck className="mx-auto text-indigo-700" size={23} />
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    Planning
                  </p>
                </div>
                <div className="rounded-xl border border-sky-100 bg-white p-4 text-center">
                  <Network className="mx-auto text-sky-700" size={23} />
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    Coordination
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-blue-400" size={20} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-amber-100 bg-white p-4 text-center">
                  <Users className="mx-auto text-amber-700" size={23} />
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    People And Teams
                  </p>
                </div>
                <div className="rounded-xl border border-purple-100 bg-white p-4 text-center">
                  <Scale className="mx-auto text-purple-700" size={23} />
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    Decisions And Authority
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-blue-400" size={20} />
              </div>

              <div className="rounded-xl border border-emerald-200 bg-white p-4 text-center">
                <BarChart3 className="mx-auto text-emerald-700" size={24} />
                <h3 className="mt-2 font-bold text-slate-900">
                  Performance Evaluation
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Measure results and identify improvements
                </p>
              </div>

              <div className="flex justify-center">
                <RefreshCw className="text-blue-600" size={22} />
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-700 p-4 text-center text-white">
                <h3 className="font-bold">
                  Feedback And Continuous Improvement
                </h3>
                <p className="mt-1 text-xs text-blue-100">
                  Learn, adapt, and improve future decisions
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Notice the feedback connection: performance evaluation
            does not simply end the process. It provides information
            that managers can use to revise objectives, plans,
            responsibilities, and working methods.
          </p>
        </section>

        {/* REALITY */}
        <section id="reality" className="mt-14 scroll-mt-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Beyond Theory
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Management Principles Do Not Guarantee Success
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              A business can have good plans, skilled employees, and
              well-defined processes but still face serious problems.
              Management takes place in an environment where information
              is incomplete and circumstances are constantly changing.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Unexpected Market Changes",
                description:
                  "Customer preferences, competition, and economic conditions can make an otherwise reasonable business plan ineffective.",
              },
              {
                title: "Limited Resources",
                description:
                  "Managers may need to prioritize activities because budgets, employee availability, and time are limited.",
              },
              {
                title: "Human Differences",
                description:
                  "People have different skills, expectations, experiences, and motivations. One management approach may not work for everyone.",
              },
              {
                title: "Conflicting Priorities",
                description:
                  "Improving quality, reducing costs, increasing speed, and supporting employees may require difficult trade-offs.",
              },
              {
                title: "Incomplete Information",
                description:
                  "Managers sometimes need to make important decisions before all relevant information becomes available.",
              },
              {
                title: "Resistance To Change",
                description:
                  "Employees may resist new systems when they do not understand the reasons behind them or fear losing their responsibilities.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 p-5"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle size={18} className="shrink-0 text-amber-600" />
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              What Effective Managers Actually Do
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              They do not follow management guidelines mechanically.
              They understand the purpose behind each principle,
              evaluate the situation, listen to people, make reasonable
              decisions, and adjust their approach when necessary.
            </p>
          </div>
        </section>
<AdSlot />
        {/* APPLICATION */}
        <section id="application" className="mt-14 scroll-mt-8">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Practical Management
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              How To Apply Management Principles In Everyday Work
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              These principles are not limited to large companies.
              They can also help small businesses, startups,
              project teams, and individuals managing responsibilities.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
              <div className="p-5 sm:p-6">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <BriefcaseBusiness size={20} className="text-blue-700" />
                  For Business Owners
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Set clear business objectives.",
                    "Assign responsibilities to suitable people.",
                    "Track costs, performance, and customer feedback.",
                    "Review processes before expanding operations.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <Users size={20} className="text-blue-700" />
                  For Team Managers
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Explain expectations and priorities.",
                    "Encourage employees to share ideas.",
                    "Delegate work with appropriate authority.",
                    "Provide feedback and resolve conflicts fairly.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SUMMARY */}
        <section className="mt-14">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <ClipboardCheck size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Key Takeaways
              </h2>
            </div>

            <ul className="mt-5 space-y-3">
              {[
                "Management principles are general guidelines for making effective organizational decisions.",
                "They help managers coordinate people, resources, responsibilities, and business activities.",
                "Goal alignment, planning, communication, delegation, and accountability are important foundations of effective management.",
                "Ethics, employee participation, adaptability, and continuous improvement support sustainable performance.",
                "Management principles are not rigid rules and must be adapted to actual organizational conditions.",
                "Practical results depend on implementation, available resources, external conditions, and the quality of managerial decisions.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

       

        {/* FINAL CTA */}
        <section className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-7 text-white sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            Explore A Historical Management Framework
          </p>

          <h2 className="mt-3 max-w-2xl text-2xl font-bold sm:text-3xl">
            Understand Henri Fayol's 14 Principles Of Management
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100">
            Explore the separate classical management framework,
            including division of work, unity of command, scalar chain,
            equity, initiative, and other principles proposed by Henri Fayol.
          </p>

          <Link
            href="/management/14-principles-of-management"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
          >
            Explore Fayol's 14 Principles
            <ArrowRight size={17} />
          </Link>
        </section>

      </div>
    </main>
  );
}
