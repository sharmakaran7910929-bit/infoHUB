
import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Database,
  Search,
  Lightbulb,
  Target,
  Users,
  Workflow,
  ClipboardCheck,
  MessageSquareText,
  FileSearch,
  Presentation,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  BarChart3,
  Building2,
  ShoppingCart,
  Clock,
  AlertTriangle,
  TrendingUp,
  Settings2,
  GitBranch,
  Eye,
  Layers3,
  Check,
  X,
  UserRoundSearch,
  FileChartColumnIncreasing,
  Route,
  Sparkles,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Business Analyst: Role, Skills, Responsibilities & Real-World Work",
  description:
    "Understand what a business analyst does, how they solve business problems, analyze requirements, work with data and teams, and support better business decisions through practical examples.",
  alternates: {
    canonical: "/business/business-analyst",
  },
};

const learningGuide = [
  { id: "business-analyst-meaning", label: "What Is a Business Analyst?", icon: BriefcaseBusiness },
  { id: "business-problem", label: "The Business Problem", icon: CircleHelp },
  { id: "role-responsibilities", label: "Role & Responsibilities", icon: ClipboardCheck },
  { id: "working-process", label: "How a Business Analyst Works", icon: Workflow },
  { id: "real-world-examples", label: "Real-World Examples", icon: Building2 },
  { id: "essential-skills", label: "Essential Skills", icon: Target },
  { id: "tools-and-methods", label: "Tools & Methods", icon: Settings2 },
  { id: "workplace-reality", label: "Workplace Reality", icon: Eye },
  { id: "final-visualization", label: "Practical Visualization", icon: GitBranch },
];

const responsibilities = [
  {
    icon: Search,
    title: "Understand Business Problems",
    description:
      "Investigate why something is not working, identify the people affected, and distinguish the actual problem from its visible symptoms.",
    color: "blue",
  },
  {
    icon: MessageSquareText,
    title: "Gather Requirements",
    description:
      "Speak with managers, employees, customers, and other stakeholders to understand what they need and why they need it.",
    color: "purple",
  },
  {
    icon: BarChart3,
    title: "Analyze Information",
    description:
      "Examine available data, processes, reports, and business performance to identify patterns, gaps, and opportunities.",
    color: "cyan",
  },
  {
    icon: FileSearch,
    title: "Document Findings",
    description:
      "Convert discussions and observations into understandable requirements, process documents, reports, and recommendations.",
    color: "orange",
  },
  {
    icon: Users,
    title: "Connect Different Teams",
    description:
      "Help business stakeholders, developers, management, and operational teams understand the same requirement.",
    color: "pink",
  },
  {
    icon: CheckCircle2,
    title: "Validate Solutions",
    description:
      "Check whether the delivered solution actually addresses the original business requirement and works as expected.",
    color: "green",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the situation, people involved, and the business objective.",
    icon: Search,
    color: "bg-blue-100 text-blue-700",
  },
  {
    number: "02",
    title: "Investigate",
    description: "Collect information, examine existing processes, and identify the root cause.",
    icon: FileSearch,
    color: "bg-purple-100 text-purple-700",
  },
  {
    number: "03",
    title: "Define",
    description: "Document requirements and describe what a successful solution should achieve.",
    icon: ClipboardCheck,
    color: "bg-orange-100 text-orange-700",
  },
  {
    number: "04",
    title: "Recommend",
    description: "Evaluate possible approaches and communicate the most suitable option.",
    icon: Lightbulb,
    color: "bg-amber-100 text-amber-700",
  },
  {
    number: "05",
    title: "Validate",
    description: "Work with relevant teams to check the solution against agreed requirements.",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-700",
  },
];

const skills = [
  {
    icon: MessageSquareText,
    title: "Communication",
    description: "Explain complex requirements clearly and ask the right questions.",
  },
  {
    icon: Search,
    title: "Critical Thinking",
    description: "Look beyond surface-level problems to understand their actual causes.",
  },
  {
    icon: BarChart3,
    title: "Analytical Thinking",
    description: "Interpret information, identify patterns, and support decisions with evidence.",
  },
  {
    icon: Users,
    title: "Stakeholder Management",
    description: "Understand different expectations and manage conflicting requirements.",
  },
  {
    icon: FileChartColumnIncreasing,
    title: "Documentation",
    description: "Prepare clear reports, process maps, and requirement documents.",
  },
  {
    icon: Workflow,
    title: "Problem Solving",
    description: "Break complicated situations into manageable steps and possible solutions.",
  },
];

const tools = [
  {
    name: "Microsoft Excel",
    purpose: "Organizing data, calculations, reports, and basic analysis.",
    type: "Data Analysis",
  },
  {
    name: "SQL",
    purpose: "Retrieving and examining information stored in databases.",
    type: "Database",
  },
  {
    name: "Power BI",
    purpose: "Creating dashboards and presenting business performance visually.",
    type: "Visualization",
  },
  {
    name: "Tableau",
    purpose: "Exploring data and communicating patterns through visual reports.",
    type: "Visualization",
  },
  {
    name: "Jira",
    purpose: "Tracking requirements, tasks, issues, and development progress.",
    type: "Project Management",
  },
  {
    name: "Microsoft Visio",
    purpose: "Mapping business processes and illustrating workflows.",
    type: "Process Mapping",
  },
];

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
        {children}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    cyan: "bg-cyan-50 text-cyan-700",
    orange: "bg-orange-50 text-orange-700",
    pink: "bg-pink-50 text-pink-700",
    green: "bg-green-50 text-green-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

export default function BusinessAnalystPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 text-left sm:px-6 sm:py-12 lg:px-8">

        {/* HERO SECTION */}

        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-6 sm:p-9 lg:p-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2 text-sm font-bold text-blue-700">
                <BriefcaseBusiness size={16} />
                Business & Professional Roles
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[56px]">
                <span className="text-slate-950">Business </span>
                <span className="text-blue-700">Analyst</span>
                <span className="mt-2 block text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
                  Turning Business Problems Into Better Decisions
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Businesses constantly face questions: Why are customers
                leaving? Why are operating costs increasing? Why is a process
                taking too long? A Business Analyst investigates these
                situations, understands what is happening, and helps
                organizations find practical ways forward.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <Search size={16} className="text-blue-600" />
                  Problem Investigation
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <ChartNoAxesCombined size={16} className="text-blue-600" />
                  Data & Insights
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <Users size={16} className="text-blue-600" />
                  Business Solutions
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}

            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-900/5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Business Analysis
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      From Problem To Solution
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Lightbulb size={25} />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-red-600">
                      <AlertTriangle size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Business Problem</p>
                      <p className="text-xs text-slate-500">Something is not working</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-500" size={20} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-purple-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-purple-600">
                      <Search size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Investigation & Analysis</p>
                      <p className="text-xs text-slate-500">Understand what is happening</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-500" size={20} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-amber-600">
                      <Lightbulb size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Possible Solutions</p>
                      <p className="text-xs text-slate-500">Evaluate suitable approaches</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-blue-500" size={20} />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-3">
                    <div className="rounded-lg bg-white p-2 text-green-600">
                      <TrendingUp size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Better Business Outcome</p>
                      <p className="text-xs text-slate-500">An informed decision or improvement</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs leading-5 text-slate-600">
                    The analyst connects information, people, and business objectives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND - BELOW HERO */}

        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
              <Layers3 size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                A learning guide to explore this topic step by step.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {learningGuide.map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-blue-300 hover:bg-blue-50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon size={18} />
                  </span>
                  <span className="text-sm font-bold text-slate-700">
                    {String(index + 1).padStart(2, "0")}. {item.label}
                  </span>
                  <ArrowRight className="ml-auto shrink-0 text-slate-400" size={15} />
                </a>
              );
            })}
          </div>
        </section>

        {/* MEANING */}

        <section id="business-analyst-meaning" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="Understanding The Profession"
            description="The value of a Business Analyst is not simply in preparing reports. It is in understanding what a business needs and helping people make decisions based on that understanding."
          >
            What Is a Business Analyst?
          </SectionHeading>

          <p className="text-base leading-8 text-slate-700">
            A <strong>Business Analyst (BA)</strong> is a professional who
            identifies business needs, examines existing processes, analyzes
            relevant information, and helps an organization determine the
            changes required to achieve its objectives.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Consider a retail company that receives thousands of orders but
            experiences a growing number of delayed deliveries. Management
            knows that customers are unhappy, but it does not know exactly
            where the problem begins.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            A Business Analyst may examine order records, warehouse
            procedures, delivery schedules, and employee feedback. The
            investigation might reveal that orders are waiting too long for
            approval rather than being delayed during transportation.
          </p>

          <div className="my-7 rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">The Important Distinction</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  A business problem is not always what it initially appears
                  to be. A Business Analyst investigates the situation before
                  recommending a change.
                </p>
              </div>
            </div>
          </div>

          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Business Analyst vs. Simply Reporting Information
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-3 flex items-center gap-2 text-slate-500">
                <FileChartColumnIncreasing size={21} />
                <h4 className="font-bold">Reporting Only</h4>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Reports that 200 orders were delayed last month.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <div className="mb-3 flex items-center gap-2 text-blue-700">
                <ChartNoAxesCombined size={21} />
                <h4 className="font-bold">Business Analysis</h4>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Investigates why the orders were delayed, identifies the
                underlying process issue, and evaluates possible improvements.
              </p>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
<AdSlot/>
        <section id="business-problem" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Why Organizations Need This Role"
            description="Organizations often have information, employees, software, and resources. The challenge is understanding how these elements connect and where improvements are needed."
          >
            The Business Problem: Why Is Analysis Necessary?
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={TrendingUp}
              title="Rising Costs"
              description="Expenses increase, but management cannot identify which activities or processes are responsible."
              color="orange"
            />
            <InfoCard
              icon={Users}
              title="Customer Dissatisfaction"
              description="Customers complain about delays, poor service, or confusing experiences without a clear explanation."
              color="purple"
            />
            <InfoCard
              icon={Clock}
              title="Operational Delays"
              description="Employees spend too much time completing tasks that should be relatively straightforward."
              color="blue"
            />
            <InfoCard
              icon={Database}
              title="Unused Information"
              description="Large amounts of data are collected but are not translated into meaningful business insights."
              color="cyan"
            />
            <InfoCard
              icon={GitBranch}
              title="Unclear Processes"
              description="Different departments follow inconsistent procedures, creating confusion and unnecessary work."
              color="pink"
            />
            <InfoCard
              icon={Target}
              title="Uncertain Decisions"
              description="Management must choose between alternatives without fully understanding their consequences."
              color="green"
            />
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              A Practical Management Situation
            </h3>
            <p className="text-sm leading-7 text-slate-600">
              Imagine a company where sales are declining. Management may
              immediately assume that employees are not performing well and
              consider increasing sales targets.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              However, investigation might reveal that customers are
              abandoning purchases because the checkout process is too
              complicated. Increasing sales targets would not address the
              actual issue.
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-white p-4">
              <Search className="mt-1 shrink-0 text-blue-700" size={21} />
              <p className="text-sm leading-7 text-slate-700">
                This is where business analysis becomes valuable: it helps
                management understand the actual situation before committing
                resources to a solution.
              </p>
            </div>
          </div>
        </section>

        {/* RESPONSIBILITIES */}

        <section id="role-responsibilities" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="What The Professional Actually Does"
            description="The responsibilities depend on the organization, industry, project, and seniority. These are common activities across many Business Analyst roles."
          >
            Roles & Responsibilities Of a Business Analyst
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {responsibilities.map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <BriefcaseBusiness size={26} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  The Analyst Acts As a Bridge
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Business teams understand their operational challenges.
                  Technical teams understand how to build or modify systems.
                  Management understands organizational objectives. A
                  Business Analyst helps these groups communicate their needs
                  and expectations so that the resulting solution addresses
                  the right problem.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}

        <section id="working-process" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="From Investigation To Action"
            description="Business analysis is not a fixed sequence in every organization. However, the following model illustrates a common way an analyst approaches a business challenge."
          >
            How Does a Business Analyst Work?
          </SectionHeading>

          <div className="relative">
            <div className="absolute bottom-8 left-6 top-8 hidden w-0.5 bg-blue-200 sm:block" />

            <div className="space-y-4">
              {processSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="relative flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white ring-4 ring-white">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.color}`}>
                        <Icon size={22} />
                      </div>
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-blue-700">
                          STEP {step.number}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
            <h3 className="font-bold">An Important Point About The Process</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Analysis does not necessarily end when a solution is delivered.
              Business Analysts may continue supporting implementation,
              reviewing feedback, and checking whether the expected business
              outcomes are being achieved.
            </p>
          </div>
        </section>

        {/* REAL WORLD EXAMPLES */}
<AdSlot/>
        <section id="real-world-examples" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Applied Business Analysis"
            description="The following situations demonstrate how an analyst might approach real organizational challenges. These are illustrative workplace examples, not claims about specific companies."
          >
            Real-World Examples Of Business Analysis
          </SectionHeading>

          <div className="space-y-6">

            {/* EXAMPLE 1 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-blue-50 p-5">
                <div className="rounded-xl bg-white p-3 text-blue-700">
                  <ShoppingCart size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Example 01
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    An Online Store Losing Customers
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  An online store receives many visitors, but only a small
                  percentage complete their purchases.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">PROBLEM</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Visitors add products to their carts but leave without buying.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">INVESTIGATION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Examine checkout steps, payment failures, shipping costs, and customer feedback.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">POSSIBLE ACTION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Simplify checkout, clarify delivery charges, or improve payment options.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  <strong>Business value:</strong> The organization can focus
                  on the actual obstacles affecting completed purchases
                  instead of randomly increasing advertising expenditure.
                </p>
              </div>
            </div>

            {/* EXAMPLE 2 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-purple-50 p-5">
                <div className="rounded-xl bg-white p-3 text-purple-700">
                  <Building2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    Example 02
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Hospital Experiencing Long Waiting Times
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  Patients complain about waiting several hours even when
                  their appointments are scheduled in advance.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">PROBLEM</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Appointment schedules are not matching actual patient flow.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">INVESTIGATION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Study patient arrival patterns, consultation duration, and registration procedures.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">POSSIBLE ACTION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Improve appointment scheduling and registration workflows.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  <strong>Business value:</strong> Better coordination can
                  improve patient experience and make more effective use of
                  available staff and facilities.
                </p>
              </div>
            </div>

            {/* EXAMPLE 3 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-orange-50 p-5">
                <div className="rounded-xl bg-white p-3 text-orange-700">
                  <BriefcaseBusiness size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                    Example 03
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Company Facing Increasing Operating Expenses
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  A distribution company notices that monthly operating costs
                  are increasing even though the number of orders has remained
                  relatively stable.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">PROBLEM</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Operational expenses are growing without a corresponding increase in business activity.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">INVESTIGATION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Compare transport costs, fuel consumption, overtime, and delivery routes.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">POSSIBLE ACTION</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Review route planning, vehicle utilization, and operational scheduling.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  <strong>Business value:</strong> Management gains a clearer
                  understanding of where money is being spent and which
                  changes may reduce unnecessary expenses.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section id="essential-skills" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Professional Capabilities"
            description="A Business Analyst needs a combination of human, analytical, and practical skills. Technical knowledge helps, but the ability to understand a situation and communicate clearly is equally important."
          >
            Essential Skills Of a Business Analyst
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="rounded-2xl border border-slate-200 p-5"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <skill.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {skill.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              Do You Need To Be a Programmer?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Not necessarily. Many Business Analyst positions do not require
              software development skills. However, understanding databases,
              SQL, software systems, and technical concepts can be useful,
              particularly in IT and technology-focused organizations.
            </p>
          </div>
        </section>

        {/* TOOLS */}

        <section id="tools-and-methods" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Practical Working Environment"
            description="Tools depend on the nature of the project. An analyst working on operational improvements may use different tools from someone supporting a software development team."
          >
            Tools Used By Business Analysts
          </SectionHeading>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-[1fr_1.5fr] bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 sm:grid-cols-[1fr_1.6fr_1fr]">
              <span>Tool</span>
              <span>Purpose</span>
              <span className="hidden sm:block">Category</span>
            </div>

            {tools.map((tool) => (
              <div
                key={tool.name}
                className="grid grid-cols-[1fr_1.5fr] items-center gap-3 border-t border-slate-200 px-4 py-4 sm:grid-cols-[1fr_1.6fr_1fr]"
              >
                <p className="text-sm font-bold text-blue-700">{tool.name}</p>
                <p className="text-sm leading-6 text-slate-600">{tool.purpose}</p>
                <p className="hidden text-xs text-slate-500 sm:block">{tool.type}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
              <Settings2 className="mt-1 shrink-0 text-blue-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Tools Are Not The Profession
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Knowing Excel, SQL, or Power BI does not automatically make
                  someone a Business Analyst. These tools help perform
                  particular tasks, while business analysis involves
                  understanding needs, evaluating situations, and supporting
                  meaningful organizational changes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* REALITY */}

        <section id="workplace-reality" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Beyond The Job Description"
            description="Understanding the actual working environment is important because professional roles are often more complicated than their simplified descriptions."
          >
            The Reality Of Working As a Business Analyst
          </SectionHeading>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50/50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-green-700">
                <CheckCircle2 size={23} />
                <h3 className="text-lg font-bold">What The Role Offers</h3>
              </div>

              <ul className="space-y-3 text-sm leading-7 text-slate-700">
                {[
                  "Exposure to different business functions and industries.",
                  "Opportunities to understand how organizations operate.",
                  "Involvement in decisions and process improvements.",
                  "Collaboration with business and technical professionals.",
                  "A combination of analytical and communication-based work.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={17} className="mt-1 shrink-0 text-green-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-orange-700">
                <AlertTriangle size={23} />
                <h3 className="text-lg font-bold">What Can Be Challenging</h3>
              </div>

              <ul className="space-y-3 text-sm leading-7 text-slate-700">
                {[
                  "Stakeholders may disagree about what the business actually needs.",
                  "Information may be incomplete, inconsistent, or inaccurate.",
                  "Requirements can change during a project.",
                  "A technically successful solution may still fail to solve the original business problem.",
                  "The analyst may have responsibility for recommendations without having authority over final decisions.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <AlertTriangle size={17} className="mt-1 shrink-0 text-orange-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-900">
              Business Analyst Does Not Mean Business Decision Maker
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              An analyst investigates, evaluates, and presents findings.
              Management or other authorized stakeholders generally make
              decisions about budgets, priorities, policies, and
              implementation. The analyst's responsibility is to make those
              decisions better informed, not to guarantee a particular
              business result.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  The Most Important Professional Mindset
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Do not immediately ask, "What solution should we build?"
                  First ask, "What is actually happening, why is it happening,
                  and what outcome does the business need?"
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
<AdSlot/>
        <section id="final-visualization" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Think Like A Business Analyst"
            description="Imagine that you are working for a company and your manager tells you that customer complaints have increased. How would you approach the situation?"
          >
            A Practical Business Analyst Scenario
          </SectionHeading>

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="border-b border-blue-100 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <UserRoundSearch size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Your Workplace Situation
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    Customer Complaints Are Increasing
                  </h3>
                </div>
              </div>
              <div className="mt-5 rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm leading-7 text-slate-700">
                  Your manager says: "Customers are complaining about our
                  service. We need to improve it. Find out what is going
                  wrong."
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-blue-700">
                  <Search size={19} />
                  <p className="font-bold">Your First Step</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You do not immediately suggest hiring more employees.
                    Instead, you ask when complaints increased, which
                    customers are affected, and what types of problems they
                    report.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-purple-700">
                  <Database size={19} />
                  <p className="font-bold">Your Investigation</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You examine complaint records, speak with employees, and
                    review service timelines. You discover that most
                    complaints concern delayed responses to customer requests.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-orange-700">
                  <Lightbulb size={19} />
                  <p className="font-bold">Your Analysis</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    Further examination reveals that customer requests are
                    manually transferred between departments, causing
                    unnecessary waiting and missed follow-ups.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-green-700">
                  <Target size={19} />
                  <p className="font-bold">Your Recommendation</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You recommend evaluating a centralized request-tracking
                    process with clear ownership and follow-up notifications.
                    The relevant teams can assess its feasibility and
                    implementation.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle2 size={22} />
                  <h3 className="font-bold">What You Achieved</h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  You helped the organization move from a general complaint
                  about poor service to a specific, investigated process issue
                  and a practical improvement proposal.
                </p>
              </div>
            </div>

            <div className="border-t border-blue-100 bg-white/70 p-5 text-center sm:p-6">
              <p className="text-sm font-bold text-blue-800">
                Observe → Investigate → Understand → Recommend → Improve
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                This is the thinking process that makes business analysis
                valuable in real organizations.
              </p>
            </div>
          </div>
        </section>

        {/* CLOSING */}

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <BriefcaseBusiness size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Understanding The Value Of a Business Analyst
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A Business Analyst helps organizations understand their
                challenges before acting on them. By connecting business
                requirements, information, people, and practical solutions,
                the role supports more informed decisions and meaningful
                improvements. Ultimately, its value is not measured by the
                number of reports produced, but by how effectively analysis
                helps an organization address its real needs.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
