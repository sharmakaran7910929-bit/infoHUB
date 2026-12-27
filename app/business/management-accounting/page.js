
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calculator,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Coins,
  Factory,
  Gauge,
  Lightbulb,
  PieChart,
  Scale,
  Settings2,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
  AlertTriangle,
  Boxes,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileSpreadsheet,
  Landmark,
  Users,
  Workflow,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Management Accounting: Meaning, Methods & Business Decisions |",
  description:
    "Understand management accounting through real business examples, cost analysis, budgeting, performance measurement and practical decision-making.",
};

const learningTopics = [
  { id: "meaning", label: "Meaning And Purpose", icon: Lightbulb },
  { id: "how-it-works", label: "How It Works", icon: Workflow },
  { id: "financial-vs-management", label: "Management Vs Financial Accounting", icon: Scale },
  { id: "cost-analysis", label: "Cost Analysis", icon: Calculator },
  { id: "budgeting", label: "Budgeting And Planning", icon: ClipboardList },
  { id: "decision-making", label: "Business Decision-Making", icon: Target },
  { id: "performance", label: "Performance Measurement", icon: Gauge },
  { id: "limitations", label: "Limitations And Reality", icon: AlertTriangle },
];

function SectionHeading({ eyebrow, title, blue, description }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
        {title}{" "}
        {blue && <span className="text-blue-600">{blue}</span>}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}>
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function RealityBox({ title = "REALITY CHECK", children }) {
  return (
    <div className="my-7 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2">
        <AlertTriangle size={19} className="text-amber-600" />
        <p className="text-sm font-bold tracking-wide text-amber-800">
          {title}
        </p>
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function ProcessStep({ number, icon: Icon, title, description }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={20} />
        </div>
        <span className="text-xs font-bold text-slate-400">
          STEP {number}
        </span>
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {description}
      </p>
    </div>
  );
}

function ExampleMetric({ label, value, detail, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Icon size={16} className="text-blue-600" />
        {label}
      </div>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}

export default function ManagementAccountingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
              <BriefcaseBusiness size={15} />
              BUSINESS MANAGEMENT
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
              Management{" "}
              <span className="text-blue-600">Accounting</span>
              <span className="mt-3 block text-xl font-bold leading-snug text-slate-700 sm:text-2xl">
                Turning Business Numbers Into Better Decisions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              A business generates numbers every day: sales, expenses,
              salaries, inventory costs and profits. But numbers alone do
              not tell a manager what to do next. Management accounting
              helps transform this information into practical insights
              for planning, controlling operations and making informed
              business decisions.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <Calculator className="mr-1.5 inline text-blue-600" size={16} />
                Cost Understanding
              </span>
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <BarChart3 className="mr-1.5 inline text-blue-600" size={16} />
                Business Analysis
              </span>
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <Target className="mr-1.5 inline text-blue-600" size={16} />
                Decision Support
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hidden lg:block">
            <div className="relative rounded-3xl border border-blue-200 bg-white/90 p-7 shadow-xl shadow-blue-900/5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Business Decision System
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    From financial information to action
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <ChartNoAxesCombined size={25} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <Wallet className="mb-2 text-blue-600" size={22} />
                  <p className="font-bold text-slate-900">Expenses</p>
                  <p className="mt-1 text-xs text-slate-500">Money going out</p>
                </div>
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                  <ShoppingCart className="mb-2 text-indigo-600" size={22} />
                  <p className="font-bold text-slate-900">Revenue</p>
                  <p className="mt-1 text-xs text-slate-500">Money coming in</p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <Boxes className="mb-2 text-emerald-600" size={22} />
                  <p className="font-bold text-slate-900">Resources</p>
                  <p className="mt-1 text-xs text-slate-500">People and materials</p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                  <Activity className="mb-2 text-amber-600" size={22} />
                  <p className="font-bold text-slate-900">Performance</p>
                  <p className="mt-1 text-xs text-slate-500">Actual results</p>
                </div>
              </div>

              <div className="flex justify-center py-3">
                <ArrowDown className="text-blue-500" size={23} />
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
                <div className="flex items-center justify-center gap-3">
                  <Lightbulb size={27} />
                  <div>
                    <p className="font-bold">Management Insights</p>
                    <p className="mt-1 text-xs text-blue-100">
                      Understand • Evaluate • Decide
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-slate-500">
                <ArrowDown size={15} className="text-blue-600" />
                BETTER BUSINESS ACTIONS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ON-PAGE LEARNING GUIDE */}
      <section className="hidden lg:block">
        <div className="mx-auto max-w-6xl px-8 py-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-sm font-bold text-blue-600">
                YOUR LEARNING GUIDE
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">
                What You Will Understand
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Follow these connected ideas to understand how accounting
                supports everyday business management.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {learningTopics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <Link
                    key={topic.id}
                    href={`#${topic.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={18} />
                    </span>
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-700">
                      {String(index + 1).padStart(2, "0")}. {topic.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-5xl">

          {/* MEANING */}
          <section id="meaning" className="scroll-mt-24">
            <SectionHeading
              eyebrow="01 / Understanding The Concept"
              title="What Is"
              blue="Management Accounting?"
              description="Management accounting is the process of collecting, organizing, analyzing and presenting financial and operational information to help an organization's management plan its activities, control resources and make business decisions."
            />

            <p className="leading-8 text-slate-600">
              Think about a small furniture manufacturer. It sells tables,
              chairs and cabinets. At the end of a month, the owner knows
              how much money came from sales. However, that information
              does not automatically explain which product is more
              profitable, whether material costs are increasing, or
              whether the business should accept a large customer order.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Management accounting examines these questions. It connects
              financial figures with the actual activities behind them,
              allowing managers to understand what is happening inside
              the business and what action may be appropriate.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-3">
              <InfoCard icon={ClipboardList} title="Planning" color="blue">
                Estimating future requirements, setting targets and
                preparing financial plans.
              </InfoCard>
              <InfoCard icon={Settings2} title="Control" color="indigo">
                Comparing actual performance with expectations and
                identifying areas requiring attention.
              </InfoCard>
              <InfoCard icon={Target} title="Decisions" color="emerald">
                Evaluating alternatives before choosing a practical
                business action.
              </InfoCard>
            </div>

            <RealityBox>
              A business can report an overall profit and still have
              serious problems hidden inside its operations. One product
              may be losing money while another is performing well.
              Management accounting helps reveal these differences instead
              of relying only on the final profit figure.
            </RealityBox>
          </section>
<AdSlot />
          {/* HOW IT WORKS */}
          <section id="how-it-works" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="02 / The Working Process"
              title="How Management Accounting"
              blue="Works In A Business"
              description="It does not begin and end with preparing a report. The real purpose is to turn available business information into decisions and then evaluate their results."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <ProcessStep
                number="01"
                icon={FileSpreadsheet}
                title="Collect Information"
                description="Gather sales, purchase, salary, production, inventory and other operational records."
              />
              <ProcessStep
                number="02"
                icon={Calculator}
                title="Analyze Numbers"
                description="Examine costs, margins, budgets, trends and differences in business performance."
              />
              <ProcessStep
                number="03"
                icon={Lightbulb}
                title="Interpret Results"
                description="Understand what the figures indicate and identify possible causes behind them."
              />
              <ProcessStep
                number="04"
                icon={CheckCircle2}
                title="Take Action"
                description="Support management decisions and review whether the action produces the expected result."
              />
            </div>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex flex-wrap items-center justify-center gap-2 text-center text-sm font-bold text-slate-700">
                <span className="rounded-lg bg-white px-3 py-2">Business Data</span>
                <ArrowRight className="text-blue-500" size={17} />
                <span className="rounded-lg bg-white px-3 py-2">Analysis</span>
                <ArrowRight className="text-blue-500" size={17} />
                <span className="rounded-lg bg-white px-3 py-2">Insights</span>
                <ArrowRight className="text-blue-500" size={17} />
                <span className="rounded-lg bg-blue-600 px-3 py-2 text-white">Action</span>
              </div>
            </div>
          </section>

          {/* COMPARISON */}
          <section id="financial-vs-management" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="03 / Understanding The Difference"
              title="Management Accounting Vs"
              blue="Financial Accounting"
              description="Both use accounting information, but they serve different purposes. One primarily communicates financial performance to external users, while the other supports internal management."
            />

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid bg-slate-50 sm:grid-cols-2">
                <div className="border-b border-slate-200 p-5 sm:border-b-0 sm:border-r">
                  <div className="mb-3 flex items-center gap-2">
                    <Landmark className="text-indigo-600" size={21} />
                    <h3 className="font-bold text-slate-900">
                      Financial Accounting
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    Focuses on recording and reporting financial
                    transactions and preparing statements that help
                    shareholders, lenders, regulators and other external
                    users understand the organization's financial position
                    and performance.
                  </p>
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <BriefcaseBusiness className="text-blue-600" size={21} />
                    <h3 className="font-bold text-slate-900">
                      Management Accounting
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    Uses financial and operational information to help
                    managers understand costs, prepare plans, evaluate
                    activities and choose between business alternatives.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {[
                  ["Main users", "External stakeholders", "Internal managers"],
                  ["Primary focus", "Financial reporting", "Planning and decisions"],
                  ["Time perspective", "Mainly historical results", "Historical and future-oriented"],
                  ["Reporting", "Structured financial statements", "Reports designed for management needs"],
                  ["Rules", "Subject to applicable accounting standards and regulations", "Format depends on management requirements"],
                  ["Coverage", "Overall financial performance and position", "Specific products, departments, processes and activities"],
                ].map(([label, first, second]) => (
                  <div key={label} className="grid sm:grid-cols-3">
                    <div className="bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 sm:px-5">
                      {label}
                    </div>
                    <div className="px-4 py-3 text-sm text-slate-600 sm:border-l sm:border-slate-100 sm:px-5">
                      {first}
                    </div>
                    <div className="px-4 py-3 text-sm text-slate-600 sm:border-l sm:border-slate-100 sm:px-5">
                      {second}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <RealityBox>
              These two functions are not competitors. A manager may use
              financial accounting reports as one source of information
              and then perform additional analysis for internal decisions.
              Management accounting can also use non-financial information,
              such as production output, delivery delays and employee
              productivity.
            </RealityBox>
          </section>

          {/* COST ANALYSIS */}
          <section id="cost-analysis" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="04 / Understanding Business Costs"
              title="Cost Analysis And"
              blue="Profitability"
              description="Knowing how much a business earns is only part of the picture. Managers also need to understand what it costs to generate that revenue."
            />

            <p className="leading-8 text-slate-600">
              Consider a bakery selling cakes. Its expenses include
              ingredients, packaging, employee wages, electricity and
              shop rent. Some expenses increase with the number of cakes
              produced, while others remain relatively stable over a
              certain level of activity.
            </p>

            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Boxes} title="Variable Costs" color="emerald">
                Expenses that generally change with the level of
                production or sales. For example, flour, sugar and
                packaging used for each additional cake.
              </InfoCard>
              <InfoCard icon={Landmark} title="Fixed Costs" color="indigo">
                Expenses that generally remain unchanged within a
                relevant activity range over a particular period.
                For example, monthly shop rent.
              </InfoCard>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900">
                A Simple Business Cost Example
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Illustrative monthly figures for a small bakery.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <ExampleMetric
                  icon={Coins}
                  label="Monthly Rent"
                  value="₹20,000"
                  detail="Fixed operating expense"
                />
                <ExampleMetric
                  icon={ShoppingCart}
                  label="Ingredients"
                  value="₹30,000"
                  detail="Variable production expense"
                />
                <ExampleMetric
                  icon={Wallet}
                  label="Other Expenses"
                  value="₹10,000"
                  detail="Illustrative operating costs"
                />
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-600">Total Monthly Costs</span>
                  <span className="text-xl font-bold text-slate-900">₹60,000</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div className="flex h-full w-full">
                    <div className="h-full w-1/3 bg-blue-600" />
                    <div className="h-full w-1/2 bg-emerald-500" />
                    <div className="h-full w-1/6 bg-amber-400" />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>● Rent: ₹20,000</span>
                  <span>● Ingredients: ₹30,000</span>
                  <span>● Other: ₹10,000</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                If sales are ₹90,000, the simplified difference between
                sales and these costs is ₹30,000. However, managers must
                check whether all relevant expenses, taxes and other
                adjustments have been included before treating this
                amount as final profit.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-bold text-slate-900">
                Why Cost Analysis Matters
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                  <TrendingDown className="mt-1 shrink-0 text-rose-500" size={21} />
                  <div>
                    <h4 className="font-bold text-slate-900">Finding Cost Pressure</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Identify rising material prices, unnecessary waste
                      or inefficient production.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                  <TrendingUp className="mt-1 shrink-0 text-emerald-600" size={21} />
                  <div>
                    <h4 className="font-bold text-slate-900">Evaluating Profitability</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Understand which products, services or activities
                      contribute more towards business results.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BUDGETING */}
          <section id="budgeting" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="05 / Planning Resources"
              title="Budgeting And"
              blue="Business Planning"
              description="A budget translates business expectations into a financial plan. It helps managers prepare for expected income, spending, resource requirements and operational priorities."
            />

            <p className="leading-8 text-slate-600">
              Imagine a clothing retailer preparing for the festive
              season. The manager expects higher customer demand and
              needs to decide how much inventory to purchase, how many
              employees to schedule and how much money to reserve for
              advertising and other expenses.
            </p>

            <div className="my-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-6">
              <h3 className="font-bold text-slate-900">
                What A Business Budget Connects
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: CircleDollarSign, label: "Expected Revenue", color: "text-blue-600" },
                  { icon: ShoppingCart, label: "Purchases", color: "text-indigo-600" },
                  { icon: Users, label: "Staff Requirements", color: "text-violet-600" },
                  { icon: Wallet, label: "Cash Requirements", color: "text-emerald-600" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-white bg-white p-4 text-center">
                    <item.icon className={`mx-auto mb-2 ${item.color}`} size={24} />
                    <p className="text-sm font-bold text-slate-700">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center">
                <ArrowDown className="text-blue-500" size={22} />
              </div>
              <div className="rounded-xl bg-blue-600 p-4 text-center text-white">
                <p className="font-bold">Coordinated Business Plan</p>
                <p className="mt-1 text-xs text-blue-100">
                  Resources aligned with expected demand
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Budget Versus Actual Performance
            </h3>
            <p className="mt-3 leading-8 text-slate-600">
              A budget is useful only when the business reviews what
              actually happened. Suppose a department planned to spend
              ₹50,000 but spent ₹58,000. The difference is not automatically
              proof of poor management. The manager must investigate
              whether the additional spending came from higher activity,
              price increases, emergencies or inefficient resource use.
            </p>

            <RealityBox>
              A budget is a planning tool, not a guarantee of future
              results. Demand may change, suppliers may increase prices,
              and unexpected expenses may arise. Good management uses
              budgets as a reference point and adjusts plans when
              business conditions change.
            </RealityBox>
          </section>
<AdSlot />
          {/* DECISION MAKING */}
          <section id="decision-making" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="06 / Applying The Information"
              title="How It Supports"
              blue="Business Decision-Making"
              description="Managers regularly face choices where each option has different financial and operational consequences. Management accounting helps compare those consequences before committing resources."
            />

            <p className="leading-8 text-slate-600">
              Suppose a furniture company receives an order for 500
              additional chairs at a discounted price. Accepting the
              order may generate additional revenue, but the manager
              must consider material costs, available production capacity,
              extra labour, delivery expenses and the effect on existing
              customers.
            </p>

            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <AlertTriangle className="text-rose-600" size={21} />
                  <h3 className="font-bold text-slate-900">Option A: Accept Without Analysis</h3>
                </div>
                <ul className="space-y-2 text-sm leading-6 text-slate-600">
                  <li>• Focus only on the additional sales amount.</li>
                  <li>• Ignore extra labour and delivery costs.</li>
                  <li>• Risk disrupting regular production.</li>
                  <li>• Potentially accept an unattractive order.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-600" size={21} />
                  <h3 className="font-bold text-slate-900">Option B: Evaluate First</h3>
                </div>
                <ul className="space-y-2 text-sm leading-6 text-slate-600">
                  <li>• Calculate relevant additional costs.</li>
                  <li>• Check production capacity.</li>
                  <li>• Consider existing commitments.</li>
                  <li>• Compare the expected financial benefit and risks.</li>
                </ul>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Other Decisions It Can Support
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <InfoCard icon={Factory} title="Make Or Buy" color="blue">
                Should the business manufacture a component internally
                or purchase it from an outside supplier?
              </InfoCard>
              <InfoCard icon={Target} title="Product Pricing" color="indigo">
                What selling price is sustainable after considering
                costs, customer demand and market conditions?
              </InfoCard>
              <InfoCard icon={PieChart} title="Product Mix" color="emerald">
                Which products deserve more resources when production
                capacity or investment is limited?
              </InfoCard>
              <InfoCard icon={Scale} title="Investment Choices" color="amber">
                Which alternative offers a suitable balance of expected
                returns, costs, capacity and risk?
              </InfoCard>
            </div>
          </section>

          {/* PERFORMANCE */}
          <section id="performance" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="07 / Measuring Results"
              title="Performance Measurement And"
              blue="Management Control"
              description="A business needs more than a plan. It must determine whether departments, processes and resources are delivering the intended results."
            />

            <p className="leading-8 text-slate-600">
              Consider an online retailer whose sales have increased
              during a month. Higher sales may appear positive, but
              management also needs to examine delivery costs, product
              returns, customer complaints, inventory availability and
              profit margins. Otherwise, an apparent improvement may
              conceal operational weaknesses.
            </p>

            <div className="my-6 overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-2">
                  <Gauge size={22} className="text-blue-300" />
                  <h3 className="font-bold">A Practical Performance View</h3>
                </div>
                <p className="mt-1 text-sm text-slate-300">
                  Different indicators reveal different aspects of business performance.
                </p>
              </div>
              <div className="grid gap-px bg-slate-200 sm:grid-cols-2">
                {[
                  { title: "Financial Indicators", desc: "Revenue, operating costs, profit margins, cash flow and return on investment.", icon: CircleDollarSign, color: "text-blue-600" },
                  { title: "Operational Indicators", desc: "Production output, inventory turnover, delivery time and resource utilization.", icon: Settings2, color: "text-indigo-600" },
                  { title: "Customer Indicators", desc: "Customer retention, complaints, returns and service quality.", icon: Users, color: "text-emerald-600" },
                  { title: "Department Indicators", desc: "Actual performance against targets, assigned budgets and operational responsibilities.", icon: ClipboardList, color: "text-amber-600" },
                ].map((item) => (
                  <div key={item.title} className="bg-white p-5">
                    <item.icon size={23} className={item.color} />
                    <h4 className="mt-3 font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <RealityBox>
              A performance indicator should help answer a real
              management question. Increasing the number of units
              produced is not necessarily a success if defective
              products, wasted materials or customer returns also
              increase. The context behind the measurement matters.
            </RealityBox>
          </section>

          {/* LIMITATIONS */}
          <section id="limitations" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="08 / A Realistic Perspective"
              title="Limitations Of"
              blue="Management Accounting"
              description="Management accounting improves the quality of business information, but it cannot eliminate uncertainty or guarantee that every decision will be successful."
            />

            <div className="space-y-4">
              {[
                {
                  title: "Depends On Information Quality",
                  text: "Incorrect, incomplete or outdated records can produce misleading analysis. The usefulness of a management report depends heavily on the quality of its underlying information.",
                },
                {
                  title: "Uses Estimates And Assumptions",
                  text: "Budgets and forecasts rely on assumptions about prices, demand, production and market conditions. Actual business conditions can differ significantly.",
                },
                {
                  title: "Requires Time And Expertise",
                  text: "Collecting data, preparing reports and interpreting results requires appropriate systems and people with relevant accounting and analytical skills.",
                },
                {
                  title: "Not Every Decision Is Financial",
                  text: "Employee morale, customer trust, product quality, legal responsibilities and long-term reputation may matter even when an option looks financially attractive.",
                },
                {
                  title: "Does Not Guarantee Success",
                  text: "Even a well-informed decision can fail because of competition, economic changes, supplier problems or unexpected events outside management control.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-xl border border-slate-200 p-5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-amber-700">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
<AdSlot />
          {/* FINAL VISUALIZATION */}
          <section className="mt-16 scroll-mt-24">
            <div className="mb-5">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                PUTTING IT INTO PRACTICE
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                Imagine You Are Running A Business
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                Your small manufacturing business has received more
                customer orders, but your expenses are also increasing.
                You must decide whether to expand production, revise
                prices or control operating costs.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white sm:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-widest text-blue-300">
                    BUSINESS OWNER'S SITUATION
                  </p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    The Next Business Decision
                  </h3>
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-blue-200">
                  <BriefcaseBusiness size={27} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <TrendingUp className="mb-3 text-emerald-300" size={24} />
                  <p className="font-bold">Demand Is Growing</p>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    More customers are placing orders, creating an
                    opportunity to increase sales.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <Wallet className="mb-3 text-amber-300" size={24} />
                  <p className="font-bold">Expenses Are Rising</p>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Materials, wages and operating expenses are putting
                    pressure on available funds.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <Target className="mb-3 text-violet-300" size={24} />
                  <p className="font-bold">A Decision Is Needed</p>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Expanding capacity, changing prices or controlling
                    costs could each produce different results.
                  </p>
                </div>
              </div>

              <div className="my-6 flex justify-center">
                <ArrowDown className="text-blue-300" size={25} />
              </div>

              <div className="rounded-2xl border border-blue-300/30 bg-blue-500/15 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Lightbulb className="text-amber-300" size={23} />
                  <p className="font-bold">Apply Management Accounting</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-sm font-bold text-blue-200">Understand</p>
                    <p className="mt-1 text-sm text-white">
                      Examine actual costs and available resources.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-sm font-bold text-blue-200">Evaluate</p>
                    <p className="mt-1 text-sm text-white">
                      Compare alternatives, budgets and expected outcomes.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-sm font-bold text-blue-200">Decide</p>
                    <p className="mt-1 text-sm text-white">
                      Choose an approach based on financial and operational evidence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-emerald-400/15 p-4 text-center">
                <CheckCircle2 className="mx-auto mb-2 text-emerald-300" size={25} />
                <p className="font-bold text-white">
                  Better-Informed Business Decisions
                </p>
                <p className="mt-1 text-sm text-blue-100">
                  Not a guarantee of success, but a stronger foundation for action.
                </p>
              </div>
            </div>
          </section>

          {/* CONCLUSION */}
          <section className="mt-12 border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-950">
              The Bigger Picture
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              Management accounting helps organizations understand the
              financial and operational consequences of their activities.
              Its real value is not in producing more reports, but in
              helping managers ask better questions, recognize problems
              earlier, allocate resources thoughtfully and make decisions
              using relevant information.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
