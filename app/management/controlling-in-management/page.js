
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Crosshair,
  Factory,
  Gauge,
  Lightbulb,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
  Workflow,
  XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Controlling in Management: Meaning, Process, Importance & Real-World Examples",
  description:
    "Learn how controlling in management helps businesses track performance, identify problems, compare actual results with targets, correct deviations, and achieve organizational goals through practical examples.",
};

const objectives = [
  { label: "Meaning of Controlling", href: "#meaning", icon: Target },
  { label: "Why Controlling Matters", href: "#importance", icon: ShieldCheck },
  { label: "The Control Process", href: "#process", icon: Workflow },
  { label: "Types of Control", href: "#types", icon: Settings },
  { label: "Techniques & Tools", href: "#techniques", icon: BarChart3 },
  { label: "Real-World Examples", href: "#examples", icon: Factory },
  { label: "Challenges & Reality", href: "#challenges", icon: AlertTriangle },
];

const controlStages = [
  {
    number: "01",
    title: "Set Standards",
    description: "Decide what successful performance should look like.",
    icon: Target,
    color: "blue",
    example: "Monthly sales target: ₹10 lakh",
  },
  {
    number: "02",
    title: "Measure Performance",
    description: "Collect information about what is actually happening.",
    icon: Gauge,
    color: "indigo",
    example: "Actual monthly sales: ₹8 lakh",
  },
  {
    number: "03",
    title: "Compare Results",
    description: "Identify the difference between expected and actual results.",
    icon: Search,
    color: "violet",
    example: "Shortfall: ₹2 lakh",
  },
  {
    number: "04",
    title: "Find Deviations",
    description: "Investigate why performance is different from expectations.",
    icon: Activity,
    color: "amber",
    example: "Fewer customers visited the store",
  },
  {
    number: "05",
    title: "Take Corrective Action",
    description: "Make practical changes to improve future performance.",
    icon: CheckCircle2,
    color: "emerald",
    example: "Improve marketing and customer service",
  },
];

const controlTypes = [
  {
    title: "Feedforward Control",
    subtitle: "Before the activity",
    description:
      "This control identifies possible problems before work begins. It focuses on preventing mistakes rather than correcting them later.",
    example:
      "A factory checks raw materials before production so defective materials do not enter the manufacturing process.",
    icon: ShieldCheck,
    color: "blue",
  },
  {
    title: "Concurrent Control",
    subtitle: "During the activity",
    description:
      "This control monitors work while it is happening. Managers can identify and correct problems before they become larger.",
    example:
      "A production supervisor checks product quality while employees are manufacturing goods.",
    icon: Activity,
    color: "violet",
  },
  {
    title: "Feedback Control",
    subtitle: "After the activity",
    description:
      "This control evaluates completed work. Managers use actual results to understand performance and improve future decisions.",
    example:
      "A company studies monthly sales reports to understand why revenue was lower than expected.",
    icon: RefreshCw,
    color: "emerald",
  },
];

const techniques = [
  {
    title: "Budgetary Control",
    description:
      "Compares planned spending and income with actual financial results.",
    icon: Wallet,
    example: "Finding why a marketing department exceeded its monthly budget.",
  },
  {
    title: "Performance Reports",
    description:
      "Uses reports to monitor sales, productivity, costs, quality, and other business activities.",
    icon: ClipboardCheck,
    example: "Reviewing weekly sales and employee productivity reports.",
  },
  {
    title: "Key Performance Indicators (KPIs)",
    description:
      "Uses measurable indicators to understand whether important business objectives are being achieved.",
    icon: Gauge,
    example: "Monitoring customer retention, delivery time, and conversion rate.",
  },
  {
    title: "Break-Even Analysis",
    description:
      "Helps managers understand the sales level at which total revenue equals total costs.",
    icon: Crosshair,
    example: "Calculating how many products must be sold before a business starts making profit.",
  },
  {
    title: "Management Audit",
    description:
      "Reviews management activities, systems, and practices to identify weaknesses and improvement opportunities.",
    icon: Search,
    example: "Examining whether departments are using resources effectively.",
  },
  {
    title: "Balanced Scorecard",
    description:
      "Evaluates performance from financial, customer, internal-process, and learning-and-growth perspectives.",
    icon: BarChart3,
    example: "Checking profit alongside customer satisfaction and employee development.",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-700">
      <span className="h-1.5 w-6 rounded-full bg-blue-600" />
      {children}
    </div>
  );
}

export default function ControllingInManagementPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-blue-700">
                <Activity size={15} />
                Management Principles
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Controlling In Management: How Do Businesses Know They Are On The Right Track?
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                A business can have excellent plans, talented employees, and
                ambitious targets. But how does management know whether
                everything is actually working? Controlling helps managers
                measure performance, identify problems, and take corrective
                action before small mistakes become costly failures.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#meaning"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Understand Controlling
                  <ArrowRight size={16} />
                </a>

                <a
                  href="#process"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-blue-50"
                >
                  Explore The Process
                  <Workflow size={16} />
                </a>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-100/70">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Business Performance</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      Control Dashboard
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <BarChart3 size={25} />
                  </div>
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-600">Sales Target</span>
                      <span className="font-bold text-slate-800">100%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-full rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-600">Actual Sales</span>
                      <span className="font-bold text-amber-600">80%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-4/5 rounded-full bg-amber-400" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-amber-50 p-4">
                    <div className="flex items-center gap-2 text-amber-700">
                      <AlertTriangle size={18} />
                      <span className="text-sm font-bold">Performance Gap</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                      20%
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Actual performance is below the planned target.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
                    <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-800">
                        Corrective Action
                      </p>
                      <p className="text-xs text-emerald-700">
                        Identify the cause and improve performance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 -top-4 rounded-xl border border-blue-100 bg-white p-3 shadow-lg">
                <Target className="text-blue-600" size={23} />
              </div>

              <div className="absolute -bottom-4 -left-3 rounded-xl border border-indigo-100 bg-white p-3 shadow-lg">
                <TrendingUp className="text-indigo-600" size={23} />
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING OBJECTIVES */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore the important ideas behind controlling in management.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {objectives.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <Icon className="shrink-0 text-blue-600" size={19} />
                  <span className="text-sm font-bold text-slate-700">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section id="meaning" className="scroll-mt-24 pt-14">
          <SectionLabel>UNDERSTANDING THE CONCEPT</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            What Is Controlling In Management?
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Imagine a company plans to sell 1,000 products every month.
            Management communicates this target to its sales team. At the end
            of the month, however, the company discovers that only 700 products
            were sold.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Simply knowing that sales are lower is not enough. Management must
            understand why it happened. Were prices too high? Was advertising
            ineffective? Did competitors attract customers? Were products
            unavailable?
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            This is where controlling becomes important. It allows managers
            to compare actual performance with planned performance, discover
            deviations, investigate their causes, and take appropriate action.
          </p>

          <div className="mt-7 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">
              In Simple Words
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              Controlling is the management function of checking whether
              activities are progressing according to plan and correcting
              deviations whenever necessary to achieve organizational goals.
            </p>
          </div>

          <h3 className="mt-9 text-xl font-bold text-slate-900">
            Controlling Is Not Just About Finding Mistakes
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            A common misunderstanding is that controlling means watching
            employees or finding someone responsible when something goes
            wrong. In reality, it is much broader.
          </p>

          <p className="mt-3 leading-8 text-slate-600">
            It helps management understand whether resources are being used
            properly, whether strategies are producing results, and whether
            the organization needs to change its approach.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-5">
              <XCircle className="text-rose-600" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">
                Incorrect Understanding
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Controlling means continuously watching employees and
                punishing them for mistakes.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <CheckCircle2 className="text-emerald-600" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">
                Actual Purpose
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Controlling means improving performance, protecting resources,
                identifying risks, and helping the organization achieve its
                objectives.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* IMPORTANCE */}
        <section id="importance" className="scroll-mt-24 pt-16">
          <SectionLabel>WHY IT MATTERS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Is Controlling Important In Management?
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Planning tells an organization what it wants to achieve. But
            without controlling, management may not discover whether those
            plans are working until significant time, money, or opportunities
            have already been lost.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Achieving Goals",
                text: "Helps managers identify whether departments and employees are moving toward organizational objectives.",
                color: "blue",
              },
              {
                icon: AlertTriangle,
                title: "Detecting Problems Early",
                text: "Highlights performance gaps before they develop into larger operational or financial problems.",
                color: "amber",
              },
              {
                icon: Wallet,
                title: "Better Resource Utilization",
                text: "Reduces unnecessary spending, wastage, and inefficient use of materials, money, and time.",
                color: "emerald",
              },
              {
                icon: Activity,
                title: "Improving Performance",
                text: "Encourages managers to identify weaknesses and improve processes, productivity, and quality.",
                color: "violet",
              },
              {
                icon: ShieldCheck,
                title: "Maintaining Standards",
                text: "Ensures that products, services, and business activities meet established quality and performance expectations.",
                color: "cyan",
              },
              {
                icon: Lightbulb,
                title: "Supporting Better Decisions",
                text: "Provides managers with actual performance information for making informed decisions and revising strategies.",
                color: "orange",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="scroll-mt-24 pt-16">
          <SectionLabel>HOW CONTROLLING WORKS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            The Five Steps Of The Controlling Process
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Controlling is not a single action. It is a continuous process
            through which managers establish expectations, monitor actual
            results, understand differences, and improve performance.
          </p>

          {/* COLORFUL PROCESS DIAGRAM */}
          <div className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-5 sm:p-8">
            <div className="mb-7 text-center">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                THE MANAGEMENT CONTROL CYCLE
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-5">
              {controlStages.map((stage, index) => {
                const Icon = stage.icon;
                const colors = {
                  blue: "bg-blue-100 text-blue-700 border-blue-200",
                  indigo: "bg-indigo-100 text-indigo-700 border-indigo-200",
                  violet: "bg-violet-100 text-violet-700 border-violet-200",
                  amber: "bg-amber-100 text-amber-700 border-amber-200",
                  emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
                };

                return (
                  <div key={stage.number} className="relative">
                    <div className="h-full rounded-2xl border border-white bg-white p-4 shadow-sm">
                      <div className={`mb-4 inline-flex rounded-xl border p-3 ${colors[stage.color]}`}>
                        <Icon size={23} />
                      </div>

                      <p className="text-xs font-bold text-slate-400">
                        STEP {stage.number}
                      </p>
                      <h3 className="mt-2 font-bold text-slate-900">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-slate-600">
                        {stage.description}
                      </p>
                      <div className="mt-4 rounded-lg bg-slate-50 p-2 text-xs leading-5 text-slate-600">
                        {stage.example}
                      </div>
                    </div>

                    {index !== controlStages.length - 1 && (
                      <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-blue-100 bg-white p-1 text-blue-600 shadow-sm md:block">
                        <ArrowRight size={15} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-blue-700">
              <RefreshCw size={17} />
              Repeat The Cycle For Continuous Improvement
            </div>
          </div>

          {/* STEP EXPLANATIONS */}
          <div className="mt-9 space-y-9">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                1. Establishing Performance Standards
              </h3>
              <p className="mt-3 leading-8 text-slate-600">
                The first step is deciding what level of performance the
                organization expects. These standards become the reference
                point against which actual performance will be measured.
              </p>
              <p className="mt-3 leading-8 text-slate-600">
                Standards may relate to sales, production, costs, delivery
                time, product quality, customer satisfaction, or employee
                productivity.
              </p>
              <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-7 text-slate-700">
                <strong>Example:</strong> An online store decides that 95% of
                customer orders should be delivered within three working days.
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                2. Measuring Actual Performance
              </h3>
              <p className="mt-3 leading-8 text-slate-600">
                Management collects information about what is actually
                happening. This may involve sales reports, financial records,
                production data, customer feedback, attendance records, or
                performance dashboards.
              </p>
              <p className="mt-3 leading-8 text-slate-600">
                Reliable measurement is essential. If the information is
                inaccurate or incomplete, managers may make incorrect
                decisions.
              </p>
              <div className="mt-4 rounded-xl bg-indigo-50 p-4 text-sm leading-7 text-slate-700">
                <strong>Example:</strong> The online store discovers that only
                87% of its orders are being delivered within three working
                days.
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                3. Comparing Actual Performance With Standards
              </h3>
              <p className="mt-3 leading-8 text-slate-600">
                Managers compare actual results with the established standards.
                The purpose is to identify whether performance meets,
                exceeds, or falls below expectations.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 p-5">
                <h4 className="font-bold text-slate-900">
                  A Simple Performance Comparison
                </h4>
                <div className="mt-5 space-y-4">
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-600">Expected Delivery</span>
                      <span className="font-bold text-blue-700">95%</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100">
                      <div className="h-3 w-[95%] rounded-full bg-blue-500" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-600">Actual Delivery</span>
                      <span className="font-bold text-amber-600">87%</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100">
                      <div className="h-3 w-[87%] rounded-full bg-amber-400" />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                  <TrendingDown size={18} />
                  <span>Performance is 8 percentage points below the standard.</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                4. Analysing Deviations
              </h3>
              <p className="mt-3 leading-8 text-slate-600">
                A deviation is the difference between actual performance and
                the established standard. However, identifying a deviation
                is only the beginning. Managers must investigate why it
                occurred.
              </p>
              <p className="mt-3 leading-8 text-slate-600">
                Possible causes include poor planning, insufficient resources,
                employee training gaps, equipment failure, changing customer
                demand, or unexpected external conditions.
              </p>
              <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-slate-700">
                <strong>Example:</strong> The online store discovers that
                deliveries are delayed because its warehouse has insufficient
                staff during peak demand.
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                5. Taking Corrective Action
              </h3>
              <p className="mt-3 leading-8 text-slate-600">
                Once managers understand the cause of a deviation, they decide
                what needs to change. Corrective action should address the
                underlying problem rather than simply treating its symptoms.
              </p>
              <p className="mt-3 leading-8 text-slate-600">
                Depending on the situation, managers may provide training,
                change procedures, allocate additional resources, repair
                equipment, revise schedules, or modify unrealistic standards.
              </p>
              <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-slate-700">
                <strong>Example:</strong> The store adjusts warehouse shifts
                and introduces better order-processing arrangements to reduce
                delivery delays.
              </div>
            </div>
          </div>

          <div className="mt-9 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex items-center gap-2 text-emerald-800">
              <RefreshCw size={21} />
              <h3 className="font-bold">An Important Point</h3>
            </div>
            <p className="mt-3 leading-7 text-slate-700">
              Corrective action does not always mean changing employee
              behaviour. Sometimes the original target is unrealistic,
              resources are insufficient, or market conditions have changed.
              Good managers investigate the actual cause before deciding what
              should be corrected.
            </p>
          </div>
        </section>
<AdSlot />
        {/* TYPES */}
        <section id="types" className="scroll-mt-24 pt-16">
          <SectionLabel>WHEN CONTROL HAPPENS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Three Types Of Controlling In Management
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Management does not have to wait until a task is completed to
            control performance. Control can happen before work starts, while
            work is in progress, or after results become available.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {controlTypes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className={`border-b p-5 ${
                    index === 0
                      ? "border-blue-100 bg-blue-50"
                      : index === 1
                      ? "border-violet-100 bg-violet-50"
                      : "border-emerald-100 bg-emerald-50"
                  }`}>
                    <div className="flex items-center justify-between">
                      <Icon size={28} className={
                        index === 0
                          ? "text-blue-600"
                          : index === 1
                          ? "text-violet-600"
                          : "text-emerald-600"
                      } />
                      <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600">
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                    <div className="mt-5 rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Real-World Example
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {item.example}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-slate-50 p-4">
              <h3 className="font-bold text-slate-900">
                Understanding The Difference
              </h3>
            </div>
            <div className="grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-5">
                <p className="font-bold text-blue-700">Feedforward</p>
                <p className="mt-2 text-sm text-slate-600">
                  Prevent a problem before it happens.
                </p>
              </div>
              <div className="p-5">
                <p className="font-bold text-violet-700">Concurrent</p>
                <p className="mt-2 text-sm text-slate-600">
                  Detect and correct a problem while it happens.
                </p>
              </div>
              <div className="p-5">
                <p className="font-bold text-emerald-700">Feedback</p>
                <p className="mt-2 text-sm text-slate-600">
                  Learn from results after an activity is completed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNIQUES */}
        <section id="techniques" className="scroll-mt-24 pt-16">
          <SectionLabel>TOOLS AND METHODS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Important Techniques Of Controlling
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Managers use different techniques depending on what they want to
            monitor. Financial performance requires different measurements
            from customer satisfaction, production quality, or employee
            productivity.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {techniques.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:bg-blue-50/40"
                >
                  <div className="h-fit shrink-0 rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-blue-800">
                      <span className="font-bold">Example:</span> {item.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* REAL WORLD */}
        <section id="examples" className="scroll-mt-24 pt-16">
          <SectionLabel>SEE IT IN ACTION</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Real-World Examples Of Controlling In Management
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Controlling is not limited to large corporations. It operates
            everywhere people manage resources, set targets, measure results,
            and make decisions.
          </p>

          {/* RETAIL */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-blue-50 p-5">
              <div className="rounded-xl bg-white p-3 text-blue-700">
                <Wallet size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 1: A Retail Store
                </h3>
                <p className="text-sm text-slate-600">
                  Controlling sales and revenue
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-7 text-slate-600">
                A retail store expects monthly sales of ₹10 lakh. At the end
                of the month, its actual sales are ₹8 lakh.
              </p>

              <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs text-slate-500">Target Sales</p>
                  <p className="mt-2 text-xl font-bold text-blue-800">
                    ₹10 Lakh
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                  <p className="text-xs text-slate-500">Actual Sales</p>
                  <p className="mt-2 text-xl font-bold text-amber-800">
                    ₹8 Lakh
                  </p>
                </div>
                <div className="col-span-2 rounded-xl bg-rose-50 p-4 sm:col-span-1">
                  <p className="text-xs text-slate-500">Sales Shortfall</p>
                  <p className="mt-2 text-xl font-bold text-rose-800">
                    ₹2 Lakh
                  </p>
                </div>
              </div>

              <h4 className="font-bold text-slate-900">
                What Does Management Do?
              </h4>
              <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                <li className="flex gap-2">
                  <Search className="mt-1 shrink-0 text-blue-600" size={17} />
                  Investigates the reasons for lower sales.
                </li>
                <li className="flex gap-2">
                  <Activity className="mt-1 shrink-0 text-blue-600" size={17} />
                  Examines customer demand, product availability, and pricing.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={17} />
                  Improves stock availability and marketing activities.
                </li>
              </ul>
              <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Management Lesson:</strong> Controlling helps the store
                understand the reason behind the sales gap instead of making
                decisions based only on disappointing numbers.
              </p>
            </div>
          </div>

          {/* MANUFACTURING */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-violet-50 p-5">
              <div className="rounded-xl bg-white p-3 text-violet-700">
                <Factory size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 2: A Manufacturing Company
                </h3>
                <p className="text-sm text-slate-600">
                  Controlling production and quality
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-7 text-slate-600">
                A manufacturing company plans to produce 5,000 units in a
                month. Its production report shows that only 4,200 units
                were completed.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-violet-50 p-4">
                  <p className="text-sm text-slate-500">Production Target</p>
                  <p className="mt-2 text-2xl font-bold text-violet-800">
                    5,000 Units
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                  <p className="text-sm text-slate-500">Actual Production</p>
                  <p className="mt-2 text-2xl font-bold text-amber-800">
                    4,200 Units
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-7 text-slate-600">
                Management investigates machine downtime, material shortages,
                maintenance schedules, and employee availability. It then
                introduces maintenance improvements and adjusts production
                planning.
              </p>
              <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Management Lesson:</strong> Production controlling
                helps businesses reduce waste, maintain quality, and improve
                operational efficiency.
              </p>
            </div>
          </div>

          {/* ONLINE BUSINESS */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-emerald-50 p-5">
              <div className="rounded-xl bg-white p-3 text-emerald-700">
                <BarChart3 size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 3: An Online Business
                </h3>
                <p className="text-sm text-slate-600">
                  Controlling customer experience
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-7 text-slate-600">
                An online business receives thousands of website visitors,
                but very few complete a purchase. Management expected a
                4% conversion rate but observes only 1.5%.
              </p>

              <div className="my-5 rounded-2xl border border-slate-200 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Expected Conversion</span>
                  <span className="font-bold text-emerald-700">4%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-100">
                  <div className="h-full w-full rounded-full bg-emerald-500" />
                </div>
                <div className="mt-5 flex justify-between text-sm">
                  <span className="text-slate-600">Actual Conversion</span>
                  <span className="font-bold text-rose-700">1.5%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-100">
                  <div className="h-full w-[37.5%] rounded-full bg-rose-400" />
                </div>
              </div>

              <p className="leading-7 text-slate-600">
                Management analyses website performance, checkout difficulties,
                product information, pricing, and customer feedback. It may
                improve the checkout process or make product information clearer.
              </p>

              <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Management Lesson:</strong> More website visitors do
                not automatically mean better business results. Controlling
                helps identify the gap between activity and actual outcomes.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* REALITY */}
        <section id="challenges" className="scroll-mt-24 pt-16">
          <SectionLabel>THE REALITY OF MANAGEMENT</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Limitations And Challenges Of Controlling
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Controlling is essential, but it does not guarantee that every
            organization will achieve its targets. Business environments are
            complex, information can be imperfect, and some factors are
            outside management's control.
          </p>

          <div className="mt-8 space-y-4">
            {[
              {
                title: "Changing Business Conditions",
                text: "Economic conditions, customer preferences, competition, and regulations can change unexpectedly. A target that was realistic earlier may no longer be appropriate.",
              },
              {
                title: "Cost Of Control Systems",
                text: "Monitoring systems, audits, software, and performance measurement require money, time, and skilled people. Excessive monitoring can become expensive.",
              },
              {
                title: "Incorrect Or Incomplete Information",
                text: "Management decisions depend on the quality of available information. Inaccurate reports can hide actual problems or create misleading conclusions.",
              },
              {
                title: "Employee Resistance",
                text: "Employees may feel that excessive monitoring reflects a lack of trust. Poorly designed control systems can reduce motivation and create unnecessary pressure.",
              },
              {
                title: "Difficulty Measuring Certain Results",
                text: "Some important factors, such as creativity, employee morale, customer trust, and long-term reputation, cannot always be measured accurately using simple numbers.",
              },
              {
                title: "Overemphasis On Targets",
                text: "When managers focus only on achieving numerical targets, employees may prioritize short-term results at the expense of quality, ethics, or long-term business health.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-slate-200 p-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <AlertTriangle size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Lightbulb className="text-blue-600" size={22} />
              What Good Management Understands
            </h3>
            <p className="mt-3 leading-8 text-slate-700">
              Good controlling is not about creating pressure to achieve every
              target at any cost. It is about understanding reality, asking
              the right questions, learning from results, and making
              adjustments that support sustainable performance.
            </p>
          </div>
        </section>

        {/* RELATIONSHIP WITH PLANNING */}
        <section className="pt-16">
          <SectionLabel>CONNECTING MANAGEMENT FUNCTIONS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Relationship Between Planning And Controlling
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Planning and controlling are closely connected. Planning
            establishes the objectives and standards, while controlling
            checks whether actual performance is consistent with those plans.
            Information from controlling can also help managers improve
            future plans.
          </p>

          <div className="mt-7 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
            <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center">
                <Target className="mx-auto text-blue-700" size={30} />
                <h3 className="mt-3 font-bold text-slate-900">Planning</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Sets goals, targets, and expected performance.
                </p>
              </div>

              <div className="flex justify-center text-blue-600">
                <ArrowRight size={26} className="hidden sm:block" />
                <ArrowDown size={26} className="sm:hidden" />
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <Activity className="mx-auto text-emerald-700" size={30} />
                <h3 className="mt-3 font-bold text-slate-900">Controlling</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Measures results, identifies gaps, and takes corrective action.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-indigo-100 p-3 text-center text-sm text-indigo-800">
              <RefreshCw size={17} />
              <span className="font-bold">
                Control Information Improves Future Planning
              </span>
            </div>
          </div>

          <p className="mt-5 leading-8 text-slate-600">
            Without planning, managers have no clear standards against which
            to measure performance. Without controlling, managers cannot
            reliably determine whether their plans are producing the intended
            results.
          </p>
        </section>

        {/* CONCLUSION */}
        <section className="pt-16">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                <CheckCircle2 size={26} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Final Understanding
              </h2>
            </div>

            <p className="mt-5 leading-8 text-slate-700">
              Controlling in management is the process that helps organizations
              turn plans into measurable results. It allows managers to
              establish standards, measure actual performance, compare results,
              identify deviations, and take corrective action.
            </p>

            <p className="mt-4 leading-8 text-slate-700">
              Its real value is not simply finding out what went wrong. It is
              helping an organization understand why something happened and
              what should be done next. When used properly, controlling
              supports better decisions, efficient resource utilization,
              accountability, and continuous improvement.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <Target className="text-blue-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Measure</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Understand actual performance.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <Search className="text-violet-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Understand</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Identify gaps and their causes.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <TrendingUp className="text-emerald-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Improve</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Take action and improve outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-16">
          <SectionLabel>COMMON QUESTIONS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Controlling
          </h2>

          <div className="mt-7 space-y-4">
            {[
              {
                q: "What is the main purpose of controlling in management?",
                a: "Its main purpose is to ensure that organizational activities are progressing according to established plans and standards, and to correct deviations when necessary.",
              },
              {
                q: "What are the five steps of the controlling process?",
                a: "The five steps are establishing standards, measuring actual performance, comparing actual performance with standards, analysing deviations, and taking corrective action.",
              },
              {
                q: "What are the three types of controlling?",
                a: "The three commonly explained types are feedforward control (before an activity), concurrent control (during an activity), and feedback control (after an activity).",
              },
              {
                q: "Why is controlling called a continuous process?",
                a: "Because managers continuously measure performance, compare results, identify problems, take corrective action, and establish or revise standards as circumstances change.",
              },
              {
                q: "What is the difference between planning and controlling?",
                a: "Planning determines what an organization wants to achieve and how. Controlling checks actual performance against those plans and helps managers make necessary adjustments.",
              },
              {
                q: "Can controlling improve employee performance?",
                a: "Yes. Properly designed control systems clarify expectations, identify training needs, provide feedback, and help employees improve their work. Excessive or unfair monitoring, however, can reduce motivation.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  {item.q}
                  <span className="shrink-0 text-xl text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RELATED TOPIC */}
    

      </div>
    </main>
  );
}
