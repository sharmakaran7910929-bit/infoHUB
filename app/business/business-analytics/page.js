
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Brain,
  BriefcaseBusiness,
  Calculator,
  ChartColumnIncreasing,
  ChartLine,
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Database,
  Eye,
  Filter,
  Gauge,
  Lightbulb,
  PieChart,
  Search,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";

export const metadata = {
  title: "Business Analytics: Meaning, Methods & Applications",
  description:
    "Understand business analytics, how companies transform data into decisions, its four analytical approaches, practical applications, key metrics and real-world examples.",
};

const learningGuide = [
  { id: "meaning", label: "What Business Analytics Means" },
  { id: "problem", label: "Why Businesses Need Analytics" },
  { id: "approaches", label: "Four Approaches to Business Analytics" },
  { id: "process", label: "How Business Analytics Works" },
  { id: "applications", label: "Real Business Applications" },
  { id: "metrics", label: "Business Metrics and KPIs" },
  { id: "example", label: "A Practical Business Example" },
  { id: "limitations", label: "Limitations and Reality" },
  { id: "decisions", label: "Making Better Business Decisions" },
];

const approaches = [
  {
    number: "01",
    title: "Descriptive Analytics",
    question: "What happened?",
    description:
      "Organizes historical business information to explain what has already happened. It helps identify patterns in sales, expenses, customer activity and performance.",
    example:
      "A retailer discovers that its monthly sales declined by 12% compared with the previous month.",
    color: "blue",
    icon: BarChart3,
  },
  {
    number: "02",
    title: "Diagnostic Analytics",
    question: "Why did it happen?",
    description:
      "Investigates the factors behind an observed result. It compares different variables, segments and circumstances to understand possible causes.",
    example:
      "Further analysis reveals that fewer customers visited the store and a popular product was frequently unavailable.",
    color: "violet",
    icon: Search,
  },
  {
    number: "03",
    title: "Predictive Analytics",
    question: "What might happen?",
    description:
      "Uses historical patterns, statistical techniques and forecasting models to estimate possible future outcomes.",
    example:
      "Based on previous demand and current purchasing patterns, a retailer estimates next month's product requirements.",
    color: "cyan",
    icon: ChartLine,
  },
  {
    number: "04",
    title: "Prescriptive Analytics",
    question: "What should we do?",
    description:
      "Evaluates possible actions and their expected consequences to help identify a suitable course of action.",
    example:
      "The retailer considers adjusting inventory, changing promotions and reallocating its purchasing budget.",
    color: "emerald",
    icon: Target,
  },
];

const applications = [
  {
    title: "Sales and Revenue",
    icon: Wallet,
    text: "Understand revenue trends, sales performance, product contribution and changes in profitability.",
    example: "Identify which product categories generate the highest revenue.",
  },
  {
    title: "Customer Behaviour",
    icon: Users,
    text: "Study customer purchasing patterns, preferences, repeat purchases and reasons behind customer loss.",
    example: "Discover why customers purchase once but do not return.",
  },
  {
    title: "Inventory Management",
    icon: Database,
    text: "Examine stock movement, product demand, availability and storage requirements.",
    example: "Identify products that frequently run out of stock.",
  },
  {
    title: "Marketing Performance",
    icon: Target,
    text: "Measure campaign results, customer acquisition costs, conversion rates and marketing effectiveness.",
    example: "Compare which advertising campaign produces more actual customers.",
  },
  {
    title: "Financial Management",
    icon: Calculator,
    text: "Evaluate expenses, margins, cash flow, budgets and financial performance.",
    example: "Identify why operating expenses are increasing faster than revenue.",
  },
  {
    title: "Operational Efficiency",
    icon: Workflow,
    text: "Evaluate processes, resource utilization, delivery performance and operational bottlenecks.",
    example: "Find the stage responsible for delays in order processing.",
  },
];

const metrics = [
  {
    name: "Revenue",
    meaning: "Money generated through business sales.",
    purpose: "Measures sales generation.",
  },
  {
    name: "Profit Margin",
    meaning: "The proportion of revenue retained as profit.",
    purpose: "Helps evaluate profitability.",
  },
  {
    name: "Conversion Rate",
    meaning: "The percentage of visitors or prospects completing a desired action.",
    purpose: "Measures effectiveness in turning interest into action.",
  },
  {
    name: "Customer Acquisition Cost",
    meaning: "The average cost of acquiring a new customer.",
    purpose: "Evaluates customer acquisition efficiency.",
  },
  {
    name: "Customer Retention Rate",
    meaning: "The percentage of existing customers retained over a period.",
    purpose: "Measures the ability to maintain customer relationships.",
  },
  {
    name: "Inventory Turnover",
    meaning: "How frequently inventory is sold and replenished during a period.",
    purpose: "Helps assess inventory movement.",
  },
];

export default function BusinessAnalyticsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      {/* Main centered content */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 py-5 text-sm text-gray-500"
        >
          <a href="/" className="hover:text-blue-600">Home</a>
          <span>/</span>
          <a href="/business" className="hover:text-blue-600">Business</a>
          <span>/</span>
          <span className="text-gray-700">Business Analytics</span>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-10 sm:px-9 sm:py-14 lg:px-12">

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

            <div className="max-w-2xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <ChartColumnIncreasing size={15} />
                BUSINESS & MANAGEMENT
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                Business{" "}
                <span className="text-blue-600">Analytics</span>
                <span className="block mt-2 text-gray-900">
                  Turning Data Into Better Decisions
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                Every business generates information through sales,
                customers, operations and financial activities. But
                information becomes valuable only when it helps explain
                what is happening, why it is happening and what should
                happen next.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#meaning"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Understand Business Analytics
                  <ArrowRight size={17} />
                </a>

                <a
                  href="#example"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                >
                  See Practical Example
                </a>
              </div>

            </div>

            {/* Hero illustration */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-900/5 sm:p-6">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Business Overview
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Illustrative performance dashboard
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                    <Activity size={21} />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">

                  <div className="rounded-xl bg-blue-50 p-4">
                    <Wallet className="text-blue-600" size={20} />
                    <p className="mt-3 text-xs text-gray-500">Revenue</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      ₹8.4L
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <TrendingUp size={13} />
                      12% growth
                    </div>
                  </div>

                  <div className="rounded-xl bg-violet-50 p-4">
                    <Users className="text-violet-600" size={20} />
                    <p className="mt-3 text-xs text-gray-500">Customers</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      1,240
                    </p>
                    <div className="mt-2 text-xs font-bold text-violet-600">
                      Customer activity
                    </div>
                  </div>

                </div>

                <div className="mt-4 rounded-xl border border-gray-100 p-4">

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-gray-800">
                      Sales Performance
                    </p>
                    <span className="text-xs text-gray-400">
                      Monthly
                    </span>
                  </div>

                  <div className="mt-5 flex h-28 items-end justify-around gap-3 border-b border-gray-100 px-2">

                    {[38, 57, 45, 73, 64, 92, 78].map((height, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 items-end"
                      >
                        <div
                          className={`w-full rounded-t-md ${
                            index === 5
                              ? "bg-blue-600"
                              : "bg-blue-200"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}

                  </div>

                  <div className="mt-2 flex justify-between text-[10px] text-gray-400">
                    <span>Week 1</span>
                    <span>Week 2</span>
                    <span>Week 3</span>
                    <span>Week 4</span>
                  </div>

                </div>

                <div className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
                  <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600">
                    <Lightbulb size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-800">
                      Insight Matters
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">
                      Understand the reason behind the numbers.
                    </p>
                  </div>
                </div>

              </div>

              <div className="absolute -right-2 -top-4 rounded-xl bg-violet-600 p-3 text-white shadow-lg">
                <Brain size={23} />
              </div>

              <div className="absolute -bottom-4 -left-3 rounded-xl bg-emerald-500 p-3 text-white shadow-lg">
                <Target size={22} />
              </div>

            </div>

          </div>
        </section>

        {/* Learning guide: hidden on mobile */}
        <section className="mt-8 hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:block">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <ClipboardList size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                What You Will Understand
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Follow this learning guide to explore the topic.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3">
            {learningGuide.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-3 rounded-lg p-2 text-sm text-gray-600 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.label}</span>
                <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
              </a>
            ))}
          </div>

        </section>

        {/* Main article */}
        <article className="mx-auto mt-12 max-w-5xl space-y-16 pb-16">

          {/* Meaning */}
          <section id="meaning" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Brain size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                What Is <span className="text-blue-600">Business Analytics?</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Business Analytics is the systematic use of business data,
              statistical methods, analytical techniques and technology
              to understand business performance and support better
              decisions.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-700">
              Instead of relying entirely on assumptions or personal
              experience, businesses examine available evidence to
              understand their operations, identify opportunities and
              evaluate possible actions.
            </p>

            <div className="mt-6 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-5">
              <p className="font-bold text-gray-900">
                Consider a simple situation:
              </p>
              <p className="mt-2 text-sm leading-7 text-gray-700">
                A shopkeeper notices that the business has earned less
                money this month. Simply knowing that sales declined
                does not explain the situation. Business Analytics
                provides a structured way to investigate the numbers
                and understand the factors behind that result.
              </p>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              The important distinction is that analytics does not
              merely display information. It helps connect information
              with a business question and a possible decision.
            </p>

          </section>

          {/* Problem */}
          <section id="problem" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <CircleAlert size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Why Do Businesses <span className="text-blue-600">Need Analytics?</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              A business can have thousands of sales records, customer
              transactions, supplier bills and operational reports.
              Yet management may still struggle to answer basic
              questions about performance.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              {[
                {
                  icon: TrendingDown,
                  title: "Sales Are Declining",
                  problem: "Management sees falling revenue but does not know the underlying reason.",
                  result: "Analysis helps investigate products, prices, customer demand and sales channels.",
                  color: "rose",
                },
                {
                  icon: ShoppingCart,
                  title: "Excess Inventory",
                  problem: "Money remains tied up in products that are not selling quickly.",
                  result: "Analysis helps identify slow-moving items and purchasing patterns.",
                  color: "amber",
                },
                {
                  icon: Users,
                  title: "Customers Are Leaving",
                  problem: "The business attracts customers but struggles to retain them.",
                  result: "Analysis helps investigate repeat purchases, complaints and customer activity.",
                  color: "violet",
                },
                {
                  icon: Wallet,
                  title: "Expenses Are Increasing",
                  problem: "Revenue appears stable, but the business is retaining less profit.",
                  result: "Analysis helps locate cost increases and changes in profit margins.",
                  color: "emerald",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`rounded-xl bg-${item.color}-50 p-3 text-${item.color}-600`}>
                        <Icon size={22} />
                      </div>
                      <h3 className="font-bold text-gray-900">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {item.problem}
                    </p>

                    <div className="mt-4 rounded-xl bg-blue-50 p-3">
                      <p className="text-xs font-bold text-blue-700">
                        How Analytics Helps
                      </p>
                      <p className="mt-2 text-sm leading-6 text-gray-700">
                        {item.result}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            <p className="mt-6 text-base leading-8 text-gray-700">
              Without a systematic approach, managers may respond to
              these situations based on assumptions. Analytics makes
              the decision process more evidence-based, although
              managerial experience and business context remain
              important.
            </p>

          </section>

          {/* Four approaches */}
          <section id="approaches" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <PieChart size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Four Approaches to <span className="text-blue-600">Business Analytics</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Business Analytics can be understood through four
              complementary approaches. Each addresses a different
              question, moving from understanding past performance
              towards evaluating future actions.
            </p>

            {/* Colorful process diagram */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-slate-50 to-blue-50 p-5 sm:p-7">

              <h3 className="text-center text-lg font-bold text-gray-900">
                The Analytics Thinking Journey
              </h3>

              <p className="mt-2 text-center text-sm text-gray-500">
                From understanding results to selecting an action
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                {approaches.map((item, index) => {
                  const Icon = item.icon;
                  const colors = {
                    blue: "bg-blue-100 text-blue-700 border-blue-200",
                    violet: "bg-violet-100 text-violet-700 border-violet-200",
                    cyan: "bg-cyan-100 text-cyan-700 border-cyan-200",
                    emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
                  };

                  return (
                    <div key={item.number} className="relative">

                      <div className={`h-full rounded-2xl border p-4 ${colors[item.color]}`}>
                        <div className="flex items-center justify-between">
                          <Icon size={25} />
                          <span className="text-xs font-bold opacity-60">
                            {item.number}
                          </span>
                        </div>

                        <p className="mt-5 text-sm font-bold">
                          {item.title}
                        </p>

                        <p className="mt-2 text-sm font-bold">
                          {item.question}
                        </p>
                      </div>

                      {index !== 3 && (
                        <ArrowRight
                          className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-gray-400 lg:block"
                          size={20}
                        />
                      )}

                    </div>
                  );
                })}

              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-500">
                <Lightbulb size={15} className="text-amber-500" />
                <span>These approaches can work together rather than as isolated activities.</span>
              </div>

            </div>

            <div className="mt-8 space-y-5">

              {approaches.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="rounded-2xl border border-gray-200 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold text-blue-600">
                        {item.number}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600">
                        {item.question}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-700">
                      {item.description}
                    </p>

                    <div className="mt-4 flex gap-3 rounded-xl bg-gray-50 p-4">
                      <Icon className="mt-0.5 shrink-0 text-blue-600" size={19} />
                      <div>
                        <p className="text-xs font-bold text-gray-500">
                          REAL-WORLD EXAMPLE
                        </p>
                        <p className="mt-2 text-sm leading-6 text-gray-700">
                          {item.example}
                        </p>
                      </div>
                    </div>

                  </div>
                );
              })}

            </div>

            <p className="mt-6 text-sm leading-7 text-gray-600">
              An important reality: a prediction is not a guarantee,
              and a suggested action is not automatically the best
              decision. Results depend on the quality of information,
              assumptions and the situation in which the business
              operates.
            </p>

          </section>

          {/* Process */}
          <section id="process" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                <Workflow size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                How Does <span className="text-blue-600">Business Analytics Work?</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Analytics is not simply opening a spreadsheet and
              calculating totals. It involves a sequence of activities
              that connects a business problem with usable evidence
              and a decision.
            </p>

            <div className="mt-8 space-y-3">

              {[
                {
                  step: "01",
                  title: "Define the Business Question",
                  text: "Identify the actual problem that needs investigation. For example, why did monthly sales decline?",
                  icon: Search,
                  color: "blue",
                },
                {
                  step: "02",
                  title: "Collect Relevant Data",
                  text: "Gather appropriate information from sales records, invoices, customer databases, inventory systems and other sources.",
                  icon: Database,
                  color: "violet",
                },
                {
                  step: "03",
                  title: "Prepare and Organize Information",
                  text: "Check missing values, inconsistent entries, duplicate records and other data-quality issues before analysis.",
                  icon: Filter,
                  color: "cyan",
                },
                {
                  step: "04",
                  title: "Analyze the Information",
                  text: "Use comparisons, calculations, statistical techniques and visualizations to identify meaningful patterns.",
                  icon: ChartColumnIncreasing,
                  color: "amber",
                },
                {
                  step: "05",
                  title: "Interpret the Findings",
                  text: "Connect the observed patterns with business circumstances and evaluate possible explanations.",
                  icon: Brain,
                  color: "violet",
                },
                {
                  step: "06",
                  title: "Take Action and Monitor Results",
                  text: "Choose an appropriate response, implement it and examine whether the outcome improves.",
                  icon: CircleCheck,
                  color: "emerald",
                },
              ].map((item, index, arr) => {
                const Icon = item.icon;

                return (
                  <div key={item.step}>
                    <div className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">

                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Icon size={21} />
                        </div>
                        <span className="text-xs font-bold text-gray-400">
                          {item.step}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-gray-600">
                          {item.text}
                        </p>
                      </div>

                    </div>

                    {index !== arr.length - 1 && (
                      <div className="flex justify-center py-1">
                        <ArrowDown size={18} className="text-blue-300" />
                      </div>
                    )}

                  </div>
                );
              })}

            </div>

          </section>

          {/* Applications */}
          <section id="applications" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <BriefcaseBusiness size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Real Business <span className="text-blue-600">Applications</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Business Analytics is not restricted to large corporations
              or technology companies. Small retailers, manufacturers,
              service providers and online businesses can all use
              analytical thinking to understand their operations.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {applications.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon size={23} />
                    </div>

                    <h3 className="font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {item.text}
                    </p>

                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <p className="text-xs font-bold text-blue-600">
                        EXAMPLE
                      </p>
                      <p className="mt-2 text-sm leading-6 text-gray-700">
                        {item.example}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </section>

          {/* Metrics */}
          <section id="metrics" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Gauge size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Business Metrics and <span className="text-blue-600">KPIs</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              A business needs measurable indicators to understand
              whether its activities are producing the intended
              results. Metrics provide measurements, while Key
              Performance Indicators (KPIs) are selected measurements
              used to evaluate progress towards important objectives.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-gray-200">

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">

                  <thead className="bg-blue-50 text-gray-900">
                    <tr>
                      <th className="p-4 font-bold">Metric</th>
                      <th className="p-4 font-bold">What It Measures</th>
                      <th className="p-4 font-bold">Business Purpose</th>
                    </tr>
                  </thead>

                  <tbody>
                    {metrics.map((metric) => (
                      <tr key={metric.name} className="border-t border-gray-100">
                        <td className="p-4 font-bold text-blue-700">
                          {metric.name}
                        </td>
                        <td className="p-4 leading-6 text-gray-600">
                          {metric.meaning}
                        </td>
                        <td className="p-4 leading-6 text-gray-600">
                          {metric.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

            </div>

            <div className="mt-6 rounded-2xl bg-amber-50 p-5">
              <div className="flex items-center gap-3">
                <Lightbulb size={21} className="text-amber-600" />
                <h3 className="font-bold text-gray-900">
                  A Metric Is Not Always a KPI
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Imagine a business tracking the number of website
                visitors. This is a useful metric. However, if its
                primary objective is increasing profitable sales,
                conversion rate and profit may be more directly
                relevant KPIs. The importance of a measurement depends
                on the business objective.
              </p>
            </div>

          </section>

          {/* Practical example */}
          <section id="example" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <ShoppingCart size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                A Practical <span className="text-blue-600">Business Example</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Consider a small electronics retailer. The owner notices
              that monthly revenue has declined and wants to understand
              whether the problem is related to customer demand,
              inventory or pricing.
            </p>

            <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-blue-600">
                    ILLUSTRATIVE BUSINESS DATA
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">
                    Monthly Sales Comparison
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <ChartColumnIncreasing size={23} />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Previous Month</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    ₹5,00,000
                  </p>
                </div>

                <div className="rounded-xl bg-rose-50 p-4">
                  <p className="text-xs text-gray-500">Current Month</p>
                  <p className="mt-2 text-2xl font-bold text-rose-700">
                    ₹4,00,000
                  </p>
                </div>

              </div>

              <div className="mt-5 rounded-xl bg-rose-50 p-4">
                <div className="flex items-center gap-2 text-rose-700">
                  <TrendingDown size={20} />
                  <span className="font-bold">20% Revenue Decline</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-700">
                  The business has generated ₹1,00,000 less revenue
                  than the previous month.
                </p>
              </div>

              <p className="mt-6 text-sm font-bold text-gray-900">
                What could explain this change?
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">

                {[
                  {
                    title: "Customer Demand",
                    text: "Fewer customers are purchasing products.",
                    icon: Users,
                  },
                  {
                    title: "Product Availability",
                    text: "Popular products were unavailable.",
                    icon: Database,
                  },
                  {
                    title: "Average Selling Price",
                    text: "Customers are purchasing lower-priced products.",
                    icon: Wallet,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-xl border border-gray-200 p-4">
                      <Icon size={21} className="text-blue-600" />
                      <p className="mt-3 text-sm font-bold text-gray-900">
                        {item.title}
                      </p>
                      <p className="mt-2 text-xs leading-6 text-gray-600">
                        {item.text}
                      </p>
                    </div>
                  );
                })}

              </div>

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm font-bold text-blue-800">
                  An Analytical Finding
                </p>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  After examining transaction records and inventory
                  information, the owner discovers that two
                  high-demand products were unavailable for much of
                  the month. This is a possible explanation for part
                  of the revenue decline.
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CircleCheck size={20} />
                  <p className="font-bold">A More Informed Decision</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-gray-700">
                  The owner can now review purchasing schedules,
                  supplier reliability and demand forecasts before
                  deciding how much inventory to replenish.
                </p>
              </div>

            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Notice that the revenue decline alone did not reveal
              its cause. The additional investigation provided a
              more useful explanation. The business should still
              validate the finding and examine other possible
              contributing factors before making a major decision.
            </p>

          </section>

          {/* Limitations */}
          <section id="limitations" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <Eye size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Limitations and the <span className="text-blue-600">Reality of Analytics</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              Business Analytics can improve the quality of
              decision-making, but it cannot eliminate uncertainty
              or guarantee successful business outcomes.
            </p>

            <div className="mt-7 space-y-4">

              {[
                {
                  title: "Poor Data Produces Unreliable Findings",
                  text: "Incorrect prices, duplicate transactions, missing records and inconsistent data can distort analytical results.",
                },
                {
                  title: "Historical Patterns Can Change",
                  text: "Customer preferences, competition, economic conditions and market behaviour may change, making earlier patterns less reliable.",
                },
                {
                  title: "Correlation Does Not Establish Causation",
                  text: "Two factors moving together does not automatically mean that one caused the other. Additional investigation is needed.",
                },
                {
                  title: "Analytics Cannot Replace Business Judgment",
                  text: "A numerical recommendation may overlook supplier relationships, employee conditions, customer trust, regulations or other practical circumstances.",
                },
                {
                  title: "Privacy and Security Matter",
                  text: "Customer and employee information must be collected, handled and analyzed responsibly, with appropriate privacy and security safeguards.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-sm font-bold text-orange-600">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            <div className="mt-6 rounded-2xl bg-gray-900 p-5 text-white sm:p-6">
              <p className="text-sm font-bold text-blue-300">
                THE PRACTICAL REALITY
              </p>
              <p className="mt-3 text-base leading-8 text-gray-100">
                Analytics provides evidence, not certainty. A strong
                business decision combines reliable information,
                contextual understanding, experience and continuous
                evaluation.
              </p>
            </div>

          </section>

          {/* Decisions */}
          <section id="decisions" className="scroll-mt-24">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <Target size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Making Better <span className="text-blue-600">Business Decisions</span>
              </h2>
            </div>

            <p className="mt-5 text-base leading-8 text-gray-700">
              The ultimate purpose of Business Analytics is to help
              organizations make more informed decisions. Its value
              is not determined by how many reports a business
              produces, but by whether the findings help improve
              meaningful business outcomes.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-gray-200 p-5">
                <div className="rounded-xl bg-gray-100 p-3 text-gray-600 w-fit">
                  <Brain size={22} />
                </div>
                <h3 className="mt-4 font-bold text-gray-900">
                  Without Analytical Thinking
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  A manager notices lower sales and immediately
                  increases advertising spending without examining
                  the underlying problem.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600 w-fit">
                  <Lightbulb size={22} />
                </div>
                <h3 className="mt-4 font-bold text-gray-900">
                  With Analytical Thinking
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-700">
                  The manager examines sales, customer behaviour
                  and inventory first, then selects an action that
                  addresses the identified issue.
                </p>
              </div>

            </div>

            <p className="mt-6 text-base leading-8 text-gray-700">
              This approach is useful whether an organization is
              making a small operational adjustment or planning a
              major business strategy. The scale of analysis may
              differ, but the underlying objective remains the same:
              making decisions with a better understanding of the
              available evidence.
            </p>

          </section>

          {/* Final visualization */}
          <section className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-8">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                <Target size={23} />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide text-blue-600">
                  PUTTING THE CONCEPT INTO PRACTICE
                </p>
                <h2 className="mt-1 text-xl font-bold text-gray-950 sm:text-2xl">
                  Imagine You Are Running a Business
                </h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-700">
              You manage a store. One morning, you discover that
              revenue has declined despite having the same number
              of employees and similar operating expenses. Instead
              of immediately changing prices or increasing
              advertising, you decide to investigate.
            </p>

            <div className="mt-7 space-y-3">

              <div className="rounded-xl border border-blue-100 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                    <Search size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-600">
                      FIRST
                    </p>
                    <p className="font-bold text-gray-900">
                      Examine the sales records
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  You compare current and previous sales to
                  understand where the decline occurred.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown size={19} className="text-blue-400" />
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-violet-100 p-2 text-violet-700">
                    <Brain size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-violet-600">
                      NEXT
                    </p>
                    <p className="font-bold text-gray-900">
                      Investigate the possible reasons
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  You examine customer demand, product availability
                  and purchasing patterns.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown size={19} className="text-blue-400" />
              </div>

              <div className="rounded-xl border border-emerald-100 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                    <Target size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-600">
                      FINALLY
                    </p>
                    <p className="font-bold text-gray-900">
                      Choose and evaluate an action
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  You make an evidence-based adjustment and
                  monitor whether business performance improves.
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-xl bg-blue-600 p-5 text-white">
              <p className="text-xs font-bold text-blue-100">
                THE KEY UNDERSTANDING
              </p>
              <p className="mt-2 text-base leading-7">
                You did not simply react to a falling revenue
                number. You investigated the situation, understood
                the evidence and made a more informed decision.
                That is Business Analytics in practice.
              </p>
            </div>

          </section>

        </article>

      </div>
    </main>
  );
}
