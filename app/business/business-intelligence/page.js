
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  BarChart4,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Database,
  Eye,
  FileSpreadsheet,
  Filter,
  Gauge,
  Globe2,
  Lightbulb,
  LineChart,
  Monitor,
  PieChart,
  Search,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import AdSlot from '../../../components/AdSlot'

export const metadata = {
  title: "What Is Business Intelligence? Meaning, Process, Examples & Uses",
  description:
    "Understand Business Intelligence (BI), how businesses transform raw data into useful insights, its process, tools, real-world examples, benefits and limitations.",
};

const learningTopics = [
  { label: "Meaning of Business Intelligence", href: "#meaning" },
  { label: "How Business Intelligence Works", href: "#how-it-works" },
  { label: "Real-World Examples", href: "#examples" },
  { label: "BI vs Business Analytics", href: "#bi-vs-analytics" },
  { label: "BI Tools and Technologies", href: "#tools" },
  { label: "Business Intelligence Applications", href: "#applications" },
  { label: "Benefits and Limitations", href: "#reality" },
  { label: "A Practical Business Situation", href: "#visualization" },
];

const processSteps = [
  {
    number: "01",
    title: "Collect Data",
    description:
      "Gather information from sales systems, websites, customer records, inventory software and other business sources.",
    icon: Database,
    color: "bg-blue-50 text-blue-700 border-blue-100",
  },
  {
    number: "02",
    title: "Prepare Data",
    description:
      "Remove inconsistencies, correct errors, organize formats and combine information so that it can be compared meaningfully.",
    icon: Filter,
    color: "bg-violet-50 text-violet-700 border-violet-100",
  },
  {
    number: "03",
    title: "Analyze Information",
    description:
      "Compare performance, identify patterns, examine changes and investigate areas that need attention.",
    icon: Search,
    color: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    number: "04",
    title: "Present Insights",
    description:
      "Convert findings into dashboards, reports, charts and understandable summaries for decision-makers.",
    icon: BarChart3,
    color: "bg-cyan-50 text-cyan-700 border-cyan-100",
  },
  {
    number: "05",
    title: "Make Decisions",
    description:
      "Use the findings to adjust business activities, allocate resources and evaluate whether the decisions improve results.",
    icon: Target,
    color: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
];

const examples = [
  {
    title: "Retail Store",
    icon: ShoppingCart,
    color: "bg-blue-50 text-blue-700",
    situation:
      "A clothing store notices that winter jackets sell quickly in one location but remain unsold in another.",
    insight:
      "Sales data, seasonal patterns and location-wise demand reveal where stock should be increased or reduced.",
    decision:
      "The store adjusts inventory distribution instead of ordering the same quantity for every branch.",
  },
  {
    title: "Online Business",
    icon: Globe2,
    color: "bg-violet-50 text-violet-700",
    situation:
      "An online retailer receives many visitors, but a large number leave without completing a purchase.",
    insight:
      "Website reports show which pages customers leave, which products receive attention and where purchases are abandoned.",
    decision:
      "The company investigates checkout problems, improves product information and evaluates whether conversion improves.",
  },
  {
    title: "Manufacturing Company",
    icon: Building2,
    color: "bg-amber-50 text-amber-700",
    situation:
      "A factory experiences increasing production costs even though the number of products manufactured remains similar.",
    insight:
      "Production reports reveal machine downtime, material wastage and differences in operating costs across shifts.",
    decision:
      "Management investigates the most expensive production bottlenecks and plans maintenance or process improvements.",
  },
  {
    title: "Banking Organization",
    icon: CircleDollarSign,
    color: "bg-emerald-50 text-emerald-700",
    situation:
      "A bank wants to understand why some branches process customer requests more slowly than others.",
    insight:
      "Operational dashboards compare request volumes, processing times, pending cases and branch-level performance.",
    decision:
      "The bank can review staffing, workload distribution and service procedures where delays are consistently high.",
  },
];

const applications = [
  {
    title: "Sales Performance",
    description:
      "Understand revenue, product performance, customer demand, regional sales and progress against targets.",
    icon: TrendingUp,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Financial Monitoring",
    description:
      "Review expenses, profit margins, budgets, cash-flow trends and differences between planned and actual performance.",
    icon: CircleDollarSign,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Customer Understanding",
    description:
      "Identify purchasing patterns, customer retention, repeat purchases and differences between customer groups.",
    icon: Users,
    color: "bg-violet-50 text-violet-700",
  },
  {
    title: "Inventory Management",
    description:
      "Monitor stock levels, product movement, shortages and slow-moving inventory to improve stock planning.",
    icon: Database,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Operational Efficiency",
    description:
      "Measure delivery times, production output, resource utilization and operational delays.",
    icon: Gauge,
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    title: "Strategic Planning",
    description:
      "Give management a clearer picture of business performance before setting targets or allocating resources.",
    icon: BrainCircuit,
    color: "bg-rose-50 text-rose-700",
  },
];

const tools = [
  {
    name: "Microsoft Power BI",
    description:
      "A business intelligence platform used to connect data sources, build interactive reports and create dashboards.",
    type: "Reporting and dashboards",
  },
  {
    name: "Tableau",
    description:
      "A data visualization platform used to explore information and communicate patterns through interactive visualizations.",
    type: "Data visualization",
  },
  {
    name: "Looker Studio",
    description:
      "A reporting tool that helps users create shareable dashboards and reports from connected data sources.",
    type: "Reports and dashboards",
  },
  {
    name: "Microsoft Excel",
    description:
      "A widely used spreadsheet application for organizing data, calculating results, creating charts and preparing reports.",
    type: "Spreadsheets and analysis",
  },
  {
    name: "SQL",
    description:
      "A language used to retrieve, filter and combine information stored in relational databases.",
    type: "Data querying",
  },
];

export default function BusinessIntelligencePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">

            {/* HERO CONTENT */}
            <div className="min-w-0">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
                <BrainCircuit size={16} />
                Business & Data Intelligence
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl xl:text-6xl">
                What Is{" "}
                <span className="text-blue-600">
                  Business Intelligence
                </span>
                ?
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 lg:text-lg">
                Every business generates information through its daily
                activities. But information alone does not create better
                decisions. Business Intelligence helps organizations
                understand what is happening, identify important patterns
                and turn business data into useful insights.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#meaning"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Understand The Concept
                  <ArrowRight size={17} />
                </a>

                <a
                  href="#examples"
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-400"
                >
                  Explore Examples
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Practical Understanding
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Real-World Applications
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full min-w-0 max-w-lg md:max-w-none">
              <div className="absolute inset-8 rounded-full bg-blue-300/20 blur-3xl" />

              <div className="relative rounded-3xl border border-blue-100 bg-white/95 p-4 shadow-xl shadow-blue-900/5 sm:p-6 lg:p-7">

                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Business Intelligence Model
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
                      From Data To Decisions
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                    <BrainCircuit size={25} />
                  </div>
                </div>

                {/* DATA SOURCES */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-3 sm:p-4">
                  <p className="mb-3 text-center text-xs font-bold uppercase tracking-wide text-slate-500">
                    Business Data Sources
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: ShoppingCart, label: "Sales" },
                      { icon: Users, label: "Customers" },
                      { icon: Database, label: "Operations" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex flex-col items-center gap-2 rounded-xl border border-white bg-white p-2.5"
                        >
                          <Icon size={21} className="text-blue-600" />
                          <span className="text-[11px] font-bold text-slate-600 sm:text-xs">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowDown size={21} className="text-blue-400" />
                </div>

                {/* BI PROCESS */}
                <div className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50 p-3 sm:p-4">
                  <div className="flex items-center justify-center gap-2">
                    <div className="rounded-lg bg-white p-2 text-violet-600 shadow-sm">
                      <Workflow size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Business Intelligence
                      </p>
                      <p className="text-xs text-slate-500">
                        Organize • Analyze • Understand
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowDown size={21} className="text-blue-400" />
                </div>

                {/* OUTPUTS */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <BarChart3 size={19} className="text-emerald-700" />
                      <span className="text-xs font-bold text-slate-800">
                        Reports
                      </span>
                    </div>
                    <p className="text-[11px] leading-5 text-slate-500">
                      Performance and trends
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-amber-50 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <PieChart size={19} className="text-amber-700" />
                      <span className="text-xs font-bold text-slate-800">
                        Dashboards
                      </span>
                    </div>
                    <p className="text-[11px] leading-5 text-slate-500">
                      Visual business insights
                    </p>
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowDown size={21} className="text-blue-400" />
                </div>

                {/* FINAL RESULT */}
                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-center text-white sm:p-4">
                  <div className="flex items-center justify-center gap-2">
                    <Target size={20} />
                    <span className="text-sm font-bold sm:text-base">
                      Better Business Decisions
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-blue-100">
                    Understand Performance • Identify Opportunities
                  </p>
                </div>

              </div>

              <div className="absolute -bottom-3 right-2 rounded-xl border border-blue-100 bg-white px-3 py-2.5 shadow-lg sm:-right-3 sm:px-4 sm:py-3">
                <div className="flex items-center gap-2">
                  <Lightbulb size={20} className="shrink-0 text-amber-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Data With Purpose
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Insights Into Action
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND */}
      <section className="hidden border-b border-slate-100 bg-white md:block">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="grid grid-cols-[220px_1fr] gap-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                Learning Guide
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Explore the concept step by step.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
              {learningTopics.map((topic, index) => (
                <a
                  key={topic.href}
                  href={topic.href}
                  className="group flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
                >
                  <span className="text-xs font-bold text-blue-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{topic.label}</span>
                  <ChevronRight
                    size={14}
                    className="ml-auto shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

        {/* MEANING */}
        <section id="meaning" className="scroll-mt-24">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <BrainCircuit size={18} />
              Understanding The Foundation
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              What Is <span className="text-blue-600">Business Intelligence</span>?
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Business Intelligence (BI) is the process of collecting,
              organizing, analyzing and presenting business data so that
              people can understand performance and make more informed
              decisions.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              A business may have thousands of records about sales,
              customers, expenses, products and daily operations. However,
              those records do not automatically explain what is going
              well, where money is being lost or which areas need
              improvement. BI helps connect these pieces of information
              and present them in a useful form.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              For example, knowing that a company earned ₹10 lakh in sales
              last month is useful. But understanding which products
              generated that revenue, which locations performed poorly
              and whether expenses increased at the same time provides
              much more value.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
                <FileSpreadsheet size={21} />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Data Tells What Happened
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Records show transactions, quantities, dates, costs,
                customers and other measurable business activities.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600">
                <Lightbulb size={21} />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Intelligence Helps Understand It
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Comparisons and patterns help people understand what
                those records mean for the business.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border-l-4 border-blue-500 bg-slate-50 p-5 sm:p-6">
            <p className="text-sm font-bold text-blue-700">
              Think About It
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A sales report may show that revenue has fallen. Business
              Intelligence helps a manager investigate whether the
              change is connected to fewer customers, lower product
              demand, regional performance or another measurable factor.
            </p>
          </div>
        </section>
<AdSlot />
        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Workflow size={18} />
              The BI Process
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              How Does <span className="text-blue-600">Business Intelligence</span> Work?
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Business Intelligence is not simply about opening a
              dashboard or creating charts. It involves a series of
              connected activities that turn scattered business records
              into information that people can use.
            </p>
          </div>

          <div className="mt-9 space-y-4">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number}>
                  <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
                    <div className="flex shrink-0 items-center gap-3 sm:w-48">
                      <span className="text-sm font-bold text-slate-400">
                        {step.number}
                      </span>
                      <div className={`rounded-xl border p-3 ${step.color}`}>
                        <Icon size={23} />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 sm:hidden">
                        {step.title}
                      </h3>
                    </div>

                    <div className="min-w-0">
                      <h3 className="hidden text-base font-bold text-slate-900 sm:block">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-7 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {index !== processSteps.length - 1 && (
                    <div className="flex justify-center py-1">
                      <ArrowDown size={18} className="text-blue-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-500">
            In a real organization, these activities may run continuously
            or at scheduled intervals. Some dashboards refresh frequently,
            while other reports are prepared daily, weekly or monthly.
          </p>
        </section>

        {/* REAL WORLD EXAMPLES */}
        <section id="examples" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Eye size={18} />
              Business Intelligence In Practice
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Real-World <span className="text-blue-600">Examples</span> Of Business Intelligence
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              BI becomes easier to understand when we look at ordinary
              business problems. The objective is not to collect the
              largest amount of data, but to find information that
              helps solve a genuine business question.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {examples.map((example, index) => {
              const Icon = example.icon;

              return (
                <article
                  key={example.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-center gap-3 border-b border-slate-100 p-5">
                    <div className={`rounded-xl p-3 ${example.color}`}>
                      <Icon size={23} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                        Example {index + 1}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {example.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4 p-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        The Situation
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {example.situation}
                      </p>
                    </div>

                    <div className="rounded-xl bg-blue-50/80 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                        The Insight
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {example.insight}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                        The Possible Decision
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {example.decision}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* BI VS ANALYTICS */}
        <section id="bi-vs-analytics" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <BarChart4 size={18} />
              Understanding The Difference
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Business Intelligence vs <span className="text-blue-600">Business Analytics</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              These terms are closely related and are sometimes used
              interchangeably. However, they often describe different
              emphases within the broader practice of using data to
              improve business decisions.
            </p>
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid md:grid-cols-2">
              <div className="bg-blue-50/80 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-blue-600">
                    <BarChart3 size={23} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Business Intelligence
                  </h3>
                </div>

                <p className="mt-4 text-sm font-bold text-blue-700">
                  Often focuses on:
                </p>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                  <li>• What is happening in the business?</li>
                  <li>• What happened during the previous period?</li>
                  <li>• Which products or departments perform well?</li>
                  <li>• Where are the important performance gaps?</li>
                </ul>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Common outputs include dashboards, performance
                  reports, comparisons and business monitoring.
                </p>
              </div>

              <div className="border-t border-slate-200 bg-violet-50/70 p-5 sm:p-6 md:border-l md:border-t-0">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-violet-600">
                    <LineChart size={23} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Business Analytics
                  </h3>
                </div>

                <p className="mt-4 text-sm font-bold text-violet-700">
                  Often focuses on:
                </p>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                  <li>• Why did a particular result happen?</li>
                  <li>• What may happen under certain conditions?</li>
                  <li>• Which factors influence an outcome?</li>
                  <li>• What action may produce a better result?</li>
                </ul>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Common methods include statistical analysis,
                  forecasting, predictive models and optimization.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50/70 p-5">
            <p className="text-sm font-bold text-amber-800">
              Important Reality
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              The boundary is not absolute. Modern BI platforms may
              include advanced analytics, while analytics projects
              frequently use BI dashboards to communicate their results.
              The difference is mainly about the questions being asked
              and the methods being used.
            </p>
          </div>
        </section>

        {/* TOOLS */}
        <section id="tools" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Monitor size={18} />
              Technology Behind BI
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Common <span className="text-blue-600">Business Intelligence Tools</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Organizations use different software depending on the
              size of their operations, the amount of data they handle
              and the type of reporting they need. Some tools help
              prepare data, while others focus on visualization or
              retrieving information.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {tools.map((tool, index) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                      Tool {index + 1}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {tool.name}
                    </h3>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <Monitor size={19} />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {tool.description}
                </p>

                <div className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                  {tool.type}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            These technologies are not identical alternatives. For
            example, SQL can retrieve information from a database,
            Excel can organize and analyze it, and Power BI can
            present it through interactive reports. A complete
            business intelligence setup may use several tools together.
          </p>
        </section>
<AdSlot />
        {/* APPLICATIONS */}
        <section id="applications" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Target size={18} />
              Where BI Creates Value
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Applications Of <span className="text-blue-600">Business Intelligence</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              BI can support almost every department that generates
              measurable information. Its usefulness depends on
              whether the information answers a meaningful business
              question.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* BENEFITS AND LIMITATIONS */}
        <section id="reality" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Activity size={18} />
              Practical Value And Limitations
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Benefits And <span className="text-blue-600">Real-World Limitations</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Business Intelligence can make information easier to
              understand, but it does not automatically make an
              organization successful. Its impact depends on data
              quality, interpretation, business knowledge and the
              decisions people actually take.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-emerald-600">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  What BI Can Improve
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {[
                  ["Better Visibility", "Management can see performance across departments and locations."],
                  ["Faster Reporting", "Repeated manual reporting tasks can be reduced through automated data refreshes."],
                  ["Problem Identification", "Unusual changes and performance gaps become easier to investigate."],
                  ["Resource Planning", "Historical patterns can support inventory, staffing and budget decisions."],
                  ["Shared Understanding", "Teams can work with consistent reports instead of disconnected spreadsheets."],
                ].map(([title, description]) => (
                  <li key={title} className="flex gap-3">
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-rose-600">
                  <TrendingDown size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  What BI Cannot Guarantee
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {[
                  ["Accurate Results", "Incorrect, incomplete or outdated data can produce misleading reports."],
                  ["Automatic Decisions", "A dashboard highlights information, but people still need to evaluate the situation."],
                  ["Future Certainty", "Past performance does not guarantee that future customer behavior or market conditions will remain the same."],
                  ["Easy Implementation", "Connecting different systems and maintaining reliable data can require time, money and skilled people."],
                  ["Business Success", "Even a correct insight may not improve results if the organization cannot act on it effectively."],
                ].map(([title, description]) => (
                  <li key={title} className="flex gap-3">
                    <Zap size={17} className="mt-1 shrink-0 text-rose-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900">
              The Most Important Practical Lesson
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A company does not need hundreds of charts to become
              data-driven. Sometimes one reliable report that identifies
              a serious stock shortage or an unexplained increase in
              expenses is more valuable than a complex dashboard that
              nobody uses.
            </p>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="max-w-4xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Lightbulb size={18} />
              Apply What You Have Learned
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Visualization: <span className="text-blue-600">You Are Running A Business</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Imagine that you manage a supermarket. At the end of the
              month, you discover that total sales have increased, but
              the actual profit has decreased. What would you do next?
            </p>
          </div>

          {/* BUSINESS SITUATION */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-5 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <Building2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Your Business Situation
                  </p>
                  <h3 className="mt-1 text-lg font-bold">
                    Sales Are Up, But Profit Is Down
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                More products are being sold, but the business is earning
                less profit than expected.
              </p>
            </div>

            {/* SAMPLE DATA */}
            <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-xs font-bold text-slate-500">
                  Monthly Sales
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  ₹12 Lakh
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <TrendingUp size={14} />
                  Increased
                </div>
              </div>

              <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4">
                <p className="text-xs font-bold text-slate-500">
                  Monthly Expenses
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  ₹10.8 Lakh
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs font-bold text-rose-700">
                  <TrendingUp size={14} />
                  Increased
                </div>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <p className="text-xs font-bold text-slate-500">
                  Monthly Profit
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  ₹1.2 Lakh
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs font-bold text-amber-700">
                  <TrendingDown size={14} />
                  Lower Than Expected
                </div>
              </div>
            </div>

            <div className="px-4 pb-5 sm:px-6 sm:pb-6">
              <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <Search size={19} className="text-violet-700" />
                  <h4 className="text-sm font-bold text-slate-900">
                    Your BI Investigation
                  </h4>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xs font-bold text-blue-700">
                      Check Product Costs
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Have purchase prices increased?
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xs font-bold text-blue-700">
                      Review Discounts
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Are discounts reducing margins?
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xs font-bold text-blue-700">
                      Examine Wastage
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Are damaged or expired goods increasing?
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-4 flex justify-center">
                <ArrowDown size={22} className="text-blue-500" />
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <BrainCircuit size={21} className="text-emerald-700" />
                  <h4 className="text-sm font-bold text-slate-900">
                    Make An Informed Decision
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Suppose the reports reveal that supplier prices have
                  increased and excessive discounts are reducing profit
                  margins. You can now review supplier agreements and
                  revise discount policies based on the evidence.
                </p>
              </div>

              <div className="mt-4 flex flex-col items-center gap-2 rounded-2xl bg-blue-600 p-5 text-center text-white">
                <CheckCircle2 size={25} />
                <p className="text-base font-bold">
                  From Confusion To A Clearer Business Decision
                </p>
                <p className="max-w-xl text-xs leading-6 text-blue-100">
                  This is the practical purpose of Business Intelligence:
                  understand the situation before deciding what to change.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-slate-400">
            Note: The figures above are illustrative. In an actual
            business, the cause of a profit decline must be verified
            through complete and reliable financial records.
          </p>
        </section>

        {/* CONCLUSION */}
        <section className="mt-16 border-t border-slate-200 pt-10 sm:mt-20">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Conclusion: <span className="text-blue-600">Turning Information Into Better Decisions</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Business Intelligence helps organizations move beyond
              simply storing business records. It connects information
              from different activities, makes performance easier to
              understand and helps people investigate problems using
              evidence rather than assumptions.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Its real value is not the number of reports or charts
              created. Its value comes from whether the information
              helps people understand a business situation and take
              more informed action.
            </p>

            <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-600">
                  <Lightbulb size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Remember The Core Idea
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Data provides the evidence. Business Intelligence
                    organizes and explains that evidence. People use
                    the resulting insights to make business decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
