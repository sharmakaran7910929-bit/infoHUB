
import {
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  Search,
  Target,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  TrendingDown,
  TrendingUp,
  Database,
  Users,
  Clock,
  Cloud,
  LockKeyhole,
  Wallet,
  Settings,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Eye,
  ClipboardList,
  Lightbulb,
  Activity,
  Workflow,
  FileSearch,
  Scale,
  Building2,
  ShoppingCart,
  Truck,
  Server,
  CircleDollarSign,
  Shield,
  RefreshCw,
  GitBranch,
  BarChart3,
  Siren,
  Gauge,
  CircleCheck,
  TriangleAlert,
  Network,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Business Risk: Types, Assessment, Examples & Management",
  description:
    "Understand business risk, its types, likelihood and impact assessment, risk management strategies, and real-world examples of how organizations identify and handle uncertainty.",
  alternates: {
    canonical: "/business/business-risk",
  },
};

const learningGuide = [
  { id: "business-risk-meaning", label: "What Is Business Risk?", icon: ShieldAlert },
  { id: "why-business-risk-matters", label: "Why Business Risk Matters", icon: Target },
  { id: "types-of-business-risk", label: "Types Of Business Risk", icon: LayersIcon },
  { id: "risk-assessment", label: "Risk Assessment", icon: Gauge },
  { id: "risk-management-process", label: "Risk Management Process", icon: Workflow },
  { id: "risk-response-strategies", label: "Risk Response Strategies", icon: ShieldCheck },
  { id: "real-world-risk-examples", label: "Real-World Examples", icon: Building2 },
  { id: "business-risk-reality", label: "Business Risk Reality", icon: Eye },
  { id: "risk-visualization", label: "Practical Visualization", icon: GitBranch },
];

function LayersIcon(props) {
  return <Network {...props} />;
}

const riskTypes = [
  {
    icon: CircleDollarSign,
    title: "Financial Risk",
    description:
      "The possibility of financial loss because of cash shortages, unpaid debts, changing interest rates, currency movements, or unexpected expenses.",
    example:
      "A company sells products on credit but several customers fail to pay their outstanding invoices.",
    color: "blue",
  },
  {
    icon: Settings,
    title: "Operational Risk",
    description:
      "The possibility of losses or disruption caused by failures in internal processes, people, systems, or daily business activities.",
    example:
      "A warehouse system stops working, preventing employees from processing customer orders.",
    color: "orange",
  },
  {
    icon: TrendingDown,
    title: "Market Risk",
    description:
      "The possibility that changes in market conditions, customer demand, competition, prices, or economic conditions will affect business performance.",
    example:
      "A company purchases large quantities of a product, but demand falls because customer preferences change.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Reputational Risk",
    description:
      "The possibility of losing customer trust, business relationships, or public confidence because of negative experiences or damaging events.",
    example:
      "Repeated customer complaints about product quality damage a company's public reputation.",
    color: "pink",
  },
  {
    icon: LockKeyhole,
    title: "Cybersecurity Risk",
    description:
      "The possibility of unauthorized access, data theft, ransomware, service disruption, or other digital security incidents.",
    example:
      "An employee unknowingly opens a fraudulent email, exposing company credentials.",
    color: "cyan",
  },
  {
    icon: Scale,
    title: "Legal And Compliance Risk",
    description:
      "The possibility of penalties, legal disputes, financial losses, or restrictions resulting from failure to follow applicable laws, regulations, or contractual obligations.",
    example:
      "An organization collects customer information without meeting applicable data protection requirements.",
    color: "green",
  },
  {
    icon: Truck,
    title: "Supply Chain Risk",
    description:
      "The possibility that suppliers, transportation, raw materials, or distribution problems will interrupt the availability of products and services.",
    example:
      "A manufacturer cannot complete production because an essential component is unavailable.",
    color: "indigo",
  },
  {
    icon: Cloud,
    title: "Strategic Risk",
    description:
      "The possibility that business decisions, long-term plans, or changes in the competitive environment will prevent an organization from achieving its objectives.",
    example:
      "A company invests heavily in a new market without adequately evaluating customer demand.",
    color: "amber",
  },
];

const assessmentSteps = [
  {
    number: "01",
    title: "Identify The Risk",
    description:
      "Determine what uncertain event or condition could affect a business objective.",
    icon: Search,
    color: "bg-blue-100 text-blue-700",
  },
  {
    number: "02",
    title: "Estimate Likelihood",
    description:
      "Evaluate how likely the event is to occur using available information and reasonable assumptions.",
    icon: Gauge,
    color: "bg-purple-100 text-purple-700",
  },
  {
    number: "03",
    title: "Evaluate Impact",
    description:
      "Understand the possible consequences for finances, operations, customers, employees, or reputation.",
    icon: Activity,
    color: "bg-orange-100 text-orange-700",
  },
  {
    number: "04",
    title: "Prioritize The Risk",
    description:
      "Determine which risks deserve attention first based on their combined likelihood and potential consequences.",
    icon: Target,
    color: "bg-amber-100 text-amber-700",
  },
  {
    number: "05",
    title: "Plan A Response",
    description:
      "Choose an appropriate approach, assign responsibility, and establish monitoring arrangements.",
    icon: ShieldCheck,
    color: "bg-green-100 text-green-700",
  },
];

const responseStrategies = [
  {
    icon: XCircle,
    title: "Avoid",
    color: "red",
    description:
      "Change the plan or stop the activity that creates an unacceptable risk.",
    example:
      "A business decides not to enter a market where it cannot meet essential legal requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Mitigate",
    color: "blue",
    description:
      "Take measures to reduce the likelihood of a risk, its impact, or both.",
    example:
      "A company introduces regular data backups and access controls to reduce cybersecurity exposure.",
  },
  {
    icon: Users,
    title: "Transfer Or Share",
    color: "purple",
    description:
      "Arrange for another party to bear or share certain financial consequences or responsibilities.",
    example:
      "A company purchases appropriate insurance to transfer specified financial losses to an insurer.",
  },
  {
    icon: Eye,
    title: "Accept",
    color: "amber",
    description:
      "Acknowledge a risk and deliberately retain it when the expected consequences are within acceptable limits.",
    example:
      "A retailer accepts minor fluctuations in daily demand because maintaining extra inventory would cost more.",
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

function InfoCard({ icon: Icon, title, description, color = "blue", children }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    cyan: "bg-cyan-50 text-cyan-700",
    orange: "bg-orange-50 text-orange-700",
    pink: "bg-pink-50 text-pink-700",
    green: "bg-green-50 text-green-700",
    indigo: "bg-indigo-50 text-indigo-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-7 text-slate-600">{description}</p>
      {children}
    </div>
  );
}

function RiskLevel({ label, color, description }) {
  const colors = {
    green: "bg-green-100 text-green-800 border-green-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    red: "bg-red-100 text-red-800 border-red-200",
  };

  return (
    <div className={`rounded-xl border p-4 ${colors[color]}`}>
      <p className="font-bold">{label}</p>
      <p className="mt-1 text-sm leading-6">{description}</p>
    </div>
  );
}

export default function BusinessRiskPage() {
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
                <ShieldAlert size={17} />
                Business & Management Concepts
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[56px]">
                <span className="text-slate-950">Business </span>
                <span className="text-blue-700">Risk</span>
                <span className="mt-2 block text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
                  Understanding Uncertainty Before It Becomes a Problem
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Every business operates under uncertainty. Customers may
                change their preferences, suppliers may fail to deliver,
                costs may increase, and technology may stop working.
                Business risk is about understanding what could go wrong,
                how it might affect an organization, and what can be done
                before the consequences become serious.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <Eye size={16} className="text-blue-600" />
                  Identify Uncertainty
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <Gauge size={16} className="text-blue-600" />
                  Evaluate Exposure
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                  <ShieldCheck size={16} className="text-blue-600" />
                  Plan Responses
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}

            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-100 bg-white/95 p-5 shadow-xl shadow-blue-900/5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Risk Management
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      Protecting Business Objectives
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Shield size={26} />
                  </div>
                </div>

                <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-red-600">
                      <TriangleAlert size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Possible Threat
                      </p>
                      <p className="text-xs text-slate-500">
                        An uncertain event or condition
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-blue-500" size={21} />
                </div>

                <div className="rounded-2xl border border-purple-100 bg-purple-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-purple-600">
                      <Search size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Risk Assessment
                      </p>
                      <p className="text-xs text-slate-500">
                        Examine likelihood and impact
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-blue-500" size={21} />
                </div>

                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-amber-600">
                      <Lightbulb size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Response Planning
                      </p>
                      <p className="text-xs text-slate-500">
                        Decide how to handle the exposure
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-blue-500" size={21} />
                </div>

                <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-green-600">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Better Prepared Business
                      </p>
                      <p className="text-xs text-slate-500">
                        Reduced exposure and improved readiness
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs leading-5 text-slate-600">
                    Risk management improves preparedness. It does not
                    guarantee that every problem will be prevented.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}

        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
              <ClipboardList size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Follow this learning guide to understand business risk
                step by step.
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
                  <ArrowRight
                    className="ml-auto shrink-0 text-slate-400"
                    size={15}
                  />
                </a>
              );
            })}
          </div>
        </section>

        {/* MEANING */}

        <section id="business-risk-meaning" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="Understanding The Concept"
            description="Business risk is connected to uncertainty and the possibility that actual business outcomes may differ from what an organization expects."
          >
            What Is Business Risk?
          </SectionHeading>

          <p className="text-base leading-8 text-slate-700">
            <strong>Business risk</strong> refers to the possibility that
            uncertain events, conditions, decisions, or external changes
            may negatively affect an organization's objectives,
            operations, financial performance, reputation, or long-term
            sustainability.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Consider a furniture manufacturer that depends on a particular
            supplier for an important raw material. The supplier is
            currently operating normally, but there is a possibility that
            it may face production difficulties. If that happens, the
            manufacturer could experience production delays and lose
            customers.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            The manufacturer is facing a business risk even though the
            supplier has not failed yet. The uncertainty itself creates
            an exposure that management may need to investigate and
            prepare for.
          </p>

          <div className="my-7 rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Risk Is About What Could Happen
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  A supplier failing to deliver is an actual event once
                  it happens. The possibility of that supplier failing
                  before it happens is a business risk.
                </p>
              </div>
            </div>
          </div>

          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Risk, Uncertainty, And An Actual Problem
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <div className="mb-3 rounded-xl bg-white p-3 text-blue-700 w-fit">
                <Eye size={22} />
              </div>
              <h4 className="font-bold text-slate-900">Uncertainty</h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The future is not completely known. An event may or may
                not occur.
              </p>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5">
              <div className="mb-3 rounded-xl bg-white p-3 text-orange-700 w-fit">
                <AlertTriangle size={22} />
              </div>
              <h4 className="font-bold text-slate-900">Business Risk</h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                An uncertain event has the potential to affect an
                organizational objective.
              </p>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50/60 p-5">
              <div className="mb-3 rounded-xl bg-white p-3 text-red-700 w-fit">
                <Siren size={22} />
              </div>
              <h4 className="font-bold text-slate-900">Actual Problem</h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The event has occurred and the organization must
                manage its consequences.
              </p>
            </div>
          </div>
        </section>

        {/* IMPORTANCE */}
<AdSlot/>
        <section id="why-business-risk-matters" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Business Protection And Decision Making"
            description="An organization does not need to wait for a loss or disruption before considering what could threaten its objectives."
          >
            Why Does Business Risk Matter?
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={Wallet}
              title="Protect Financial Resources"
              description="Understand possible financial losses, cash flow difficulties, unexpected expenses, and payment failures."
              color="blue"
            />

            <InfoCard
              icon={Activity}
              title="Maintain Operations"
              description="Prepare for interruptions that may affect production, customer service, or everyday business activities."
              color="orange"
            />

            <InfoCard
              icon={Users}
              title="Protect Customer Trust"
              description="Identify circumstances that could damage customer relationships and public confidence."
              color="purple"
            />

            <InfoCard
              icon={Shield}
              title="Improve Preparedness"
              description="Establish contingency arrangements so that the organization has a response when unexpected events occur."
              color="green"
            />

            <InfoCard
              icon={Target}
              title="Support Better Decisions"
              description="Compare opportunities and possible consequences before committing business resources."
              color="cyan"
            />

            <InfoCard
              icon={TrendingUp}
              title="Support Long-Term Stability"
              description="Recognize threats that could affect future growth, competitiveness, and organizational sustainability."
              color="pink"
            />
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <BriefcaseBusiness size={25} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Risk Awareness Is Part Of Business Planning
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  When a company plans to open a new branch, introduce a
                  product, hire employees, or purchase equipment, it
                  should consider what could prevent the plan from
                  succeeding. This helps management evaluate decisions
                  with a more realistic understanding of possible
                  outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TYPES */}

        <section id="types-of-business-risk" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Different Sources Of Exposure"
            description="Business risks can originate inside an organization or from its external environment. Understanding their sources helps businesses determine which areas need attention."
          >
            Types Of Business Risk
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {riskTypes.map((risk) => (
              <InfoCard
                key={risk.title}
                icon={risk.icon}
                title={risk.title}
                description={risk.description}
                color={risk.color}
              >
                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Workplace Example
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {risk.example}
                  </p>
                </div>
              </InfoCard>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-900">
              One Business Event Can Create Multiple Risks
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Imagine that a manufacturer depends on a single overseas
              supplier. If that supplier becomes unable to deliver
              components, the manufacturer may face several connected
              exposures.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Truck,
                  title: "Supply Chain",
                  text: "Components may not arrive.",
                  color: "text-blue-700 bg-blue-100",
                },
                {
                  icon: Settings,
                  title: "Operational",
                  text: "Production may stop.",
                  color: "text-orange-700 bg-orange-100",
                },
                {
                  icon: Wallet,
                  title: "Financial",
                  text: "Revenue may be lost.",
                  color: "text-purple-700 bg-purple-100",
                },
                {
                  icon: Users,
                  title: "Reputational",
                  text: "Customers may lose trust.",
                  color: "text-pink-700 bg-pink-100",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl bg-white p-4">
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                    <item.icon size={20} />
                  </div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              This is why organizations should examine how one event
              could affect several departments rather than considering
              each risk in isolation.
            </p>
          </div>
        </section>

        {/* RISK ASSESSMENT */}

        <section id="risk-assessment" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Measuring Potential Exposure"
            description="Identifying a risk is only the beginning. Organizations also need to understand how likely it is to happen and how serious its consequences could be."
          >
            How Is Business Risk Assessed?
          </SectionHeading>

          <p className="text-base leading-8 text-slate-700">
            Risk assessment is the process of examining identified risks
            and evaluating their potential significance. Two important
            considerations are <strong>likelihood</strong> and
            <strong> impact</strong>.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700">
                  <Gauge size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Likelihood
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Likelihood describes how probable or plausible it is
                that a particular risk event will occur within a
                defined period or under specified conditions.
              </p>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-orange-700">
                  <TrendingDown size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Impact
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Impact describes how serious the consequences could
                be if the risk event actually occurs and affects
                the organization.
              </p>
            </div>
          </div>

          <h3 className="mb-4 mt-9 text-xl font-bold text-slate-900">
            Understanding The Risk Assessment Matrix
          </h3>

          <p className="mb-5 text-sm leading-7 text-slate-600">
            A risk matrix helps decision-makers visually compare
            likelihood and impact. The following illustrative matrix
            uses three levels for each dimension.
          </p>

          {/* COLORFUL RISK MATRIX */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">
                  Illustrative Risk Matrix
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Higher likelihood and greater impact generally
                  indicate higher exposure.
                </p>
              </div>
              <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                Likelihood × Impact
              </div>
            </div>

            <div className="grid grid-cols-[75px_repeat(3,minmax(0,1fr))] gap-2 sm:grid-cols-[105px_repeat(3,minmax(0,1fr))]">
              <div className="flex items-center justify-center text-center">
                <span className="text-xs font-bold leading-5 text-slate-500">
                  LIKELIHOOD
                </span>
              </div>

              <div className="rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                Low Impact
              </div>
              <div className="rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                Medium Impact
              </div>
              <div className="rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                High Impact
              </div>

              <div className="flex items-center justify-center rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                High
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-amber-200 bg-amber-100 p-2 text-center">
                <span className="text-xs font-bold text-amber-900">Medium</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-red-200 bg-red-100 p-2 text-center">
                <span className="text-xs font-bold text-red-900">High</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-red-300 bg-red-200 p-2 text-center">
                <span className="text-xs font-bold text-red-900">Very High</span>
              </div>

              <div className="flex items-center justify-center rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                Medium
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-green-200 bg-green-100 p-2 text-center">
                <span className="text-xs font-bold text-green-900">Low</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-amber-200 bg-amber-100 p-2 text-center">
                <span className="text-xs font-bold text-amber-900">Medium</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-red-200 bg-red-100 p-2 text-center">
                <span className="text-xs font-bold text-red-900">High</span>
              </div>

              <div className="flex items-center justify-center rounded-lg bg-slate-100 p-2 text-center text-xs font-bold text-slate-700">
                Low
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-green-200 bg-green-100 p-2 text-center">
                <span className="text-xs font-bold text-green-900">Low</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-green-200 bg-green-100 p-2 text-center">
                <span className="text-xs font-bold text-green-900">Low</span>
              </div>
              <div className="flex min-h-20 items-center justify-center rounded-lg border border-amber-200 bg-amber-100 p-2 text-center">
                <span className="text-xs font-bold text-amber-900">Medium</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span className="h-3 w-3 rounded-sm bg-green-300" />
                Low Exposure
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span className="h-3 w-3 rounded-sm bg-amber-300" />
                Medium Exposure
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span className="h-3 w-3 rounded-sm bg-red-300" />
                High Exposure
              </span>
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              This is a simplified illustrative matrix, not a universal
              scoring standard. Actual risk categories and thresholds
              depend on the organization's assessment framework.
            </p>
          </div>

          <h3 className="mb-4 mt-9 text-xl font-bold text-slate-900">
            How To Interpret Risk Levels
          </h3>

          <div className="grid gap-3 sm:grid-cols-3">
            <RiskLevel
              label="Low Risk"
              color="green"
              description="May be monitored through routine business controls, depending on the organization's tolerance."
            />
            <RiskLevel
              label="Medium Risk"
              color="amber"
              description="May require additional controls, a responsible owner, and periodic review."
            />
            <RiskLevel
              label="High Risk"
              color="red"
              description="Generally deserves prompt management attention and a clearly defined response."
            />
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              A Practical Assessment Example
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Suppose a company depends on one supplier for an essential
              production component. If supplier interruptions are
              reasonably likely and could stop the entire production
              process, the risk may receive a high priority.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The company may then investigate alternative suppliers,
              inventory arrangements, and contingency procedures.
            </p>
          </div>
        </section>

        {/* MANAGEMENT PROCESS */}
<AdSlot />
        <section id="risk-management-process" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Turning Awareness Into Preparation"
            description="Risk management is an ongoing organizational activity. Risks need to be identified, evaluated, addressed, and reviewed as business conditions change."
          >
            The Business Risk Management Process
          </SectionHeading>

          <div className="relative">
            <div className="absolute bottom-8 left-6 top-8 hidden w-0.5 bg-blue-200 sm:block" />

            <div className="space-y-4">
              {assessmentSteps.map((step) => {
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

          <div className="mt-7 rounded-2xl border border-purple-100 bg-purple-50/60 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <RefreshCw className="mt-1 shrink-0 text-purple-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Why Risk Management Must Continue
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A risk that was considered unlikely last year may become
                  more significant because of new suppliers, changing
                  regulations, economic conditions, or technology.
                  Organizations therefore need to revisit their
                  assessments and update their responses when circumstances
                  change.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RESPONSE STRATEGIES */}

        <section id="risk-response-strategies" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Choosing What To Do"
            description="After evaluating a risk, an organization must decide how to handle it. The most suitable response depends on the potential consequences, available resources, business objectives, and risk tolerance."
          >
            Four Common Business Risk Response Strategies
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            {responseStrategies.map((strategy) => {
              const Icon = strategy.icon;

              const colorStyles = {
                red: "bg-red-50 text-red-700 border-red-100",
                blue: "bg-blue-50 text-blue-700 border-blue-100",
                purple: "bg-purple-50 text-purple-700 border-purple-100",
                amber: "bg-amber-50 text-amber-700 border-amber-100",
              };

              return (
                <div
                  key={strategy.title}
                  className="rounded-2xl border border-slate-200 p-5 sm:p-6"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className={`rounded-xl border p-3 ${colorStyles[strategy.color]}`}>
                      <Icon size={23} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {strategy.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-7 text-slate-600">
                    {strategy.description}
                  </p>

                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Example
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {strategy.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-900">
              Does Transferring Risk Mean Eliminating It?
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              No. Insurance may cover specified financial losses, but it
              does not necessarily prevent the underlying event or remove
              every consequence. For example, insurance may help compensate
              for certain property damage, but it cannot automatically
              restore lost customer trust or reverse operational disruption.
            </p>
          </div>
        </section>

        {/* REAL WORLD EXAMPLES */}

        <section id="real-world-risk-examples" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Risk In Everyday Organizations"
            description="Business risks are not limited to large corporations. Small retailers, manufacturers, service providers, technology companies, and growing businesses all face different forms of uncertainty."
          >
            Real-World Examples Of Business Risk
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
                    A Retail Store Facing Inventory Problems
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  A retailer purchases a large quantity of seasonal
                  products expecting strong customer demand.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">POTENTIAL RISK</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Customer demand may be lower than expected.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">POSSIBLE IMPACT</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Unsold inventory, blocked working capital, and storage expenses.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">RESPONSE</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Analyze demand patterns, purchase in stages, and plan inventory levels.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* EXAMPLE 2 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-purple-50 p-5">
                <div className="rounded-xl bg-white p-3 text-purple-700">
                  <Server size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    Example 02
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    An Online Business Facing Cybersecurity Threats
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  A company stores customer information and processes
                  transactions through its online platform.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">POTENTIAL RISK</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Unauthorized access or a security breach.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">POSSIBLE IMPACT</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Data exposure, financial loss, legal consequences, and reputational damage.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">RESPONSE</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Apply access controls, security monitoring, backups, and incident response procedures.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* EXAMPLE 3 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-orange-50 p-5">
                <div className="rounded-xl bg-white p-3 text-orange-700">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                    Example 03
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Manufacturer Dependent On One Supplier
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  A manufacturing company obtains an essential component
                  from only one supplier.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">POTENTIAL RISK</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      The supplier may experience a disruption or fail to deliver.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">POSSIBLE IMPACT</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Production delays, missed deadlines, and lost orders.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">RESPONSE</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Evaluate alternative suppliers and establish appropriate contingency stock.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* EXAMPLE 4 */}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-green-50 p-5">
                <div className="rounded-xl bg-white p-3 text-green-700">
                  <Building2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                    Example 04
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Company Planning To Open a New Branch
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-600">
                  A business plans to open a new location because
                  management expects strong demand in another city.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">POTENTIAL RISK</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Actual demand may not justify the investment.
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-xs font-bold text-purple-700">POSSIBLE IMPACT</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      High fixed costs, insufficient revenue, and financial pressure.
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs font-bold text-green-700">RESPONSE</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Conduct market research, estimate costs, and consider a phased expansion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REALITY */}

        <section id="business-risk-reality" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Beyond Simplified Definitions"
            description="Understanding the limitations of risk management is just as important as understanding its methods."
          >
            The Reality Of Managing Business Risk
          </SectionHeading>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50/50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-green-700">
                <CheckCircle2 size={23} />
                <h3 className="text-lg font-bold">
                  What Risk Management Can Do
                </h3>
              </div>

              <ul className="space-y-3 text-sm leading-7 text-slate-700">
                {[
                  "Help organizations recognize potential threats before they occur.",
                  "Improve preparedness for unexpected business interruptions.",
                  "Support decisions through structured evaluation.",
                  "Reduce certain risks through controls and preventive measures.",
                  "Improve coordination when incidents occur.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-green-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-orange-700">
                <AlertTriangle size={23} />
                <h3 className="text-lg font-bold">
                  What It Cannot Guarantee
                </h3>
              </div>

              <ul className="space-y-3 text-sm leading-7 text-slate-700">
                {[
                  "Every possible risk cannot be predicted in advance.",
                  "Risk assessments may rely on incomplete or outdated information.",
                  "Some events can occur despite preventive controls.",
                  "Insurance does not eliminate every operational or reputational consequence.",
                  "Unexpected external changes can make previous assessments less reliable.",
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
              The Cost Of Overlooking Small Risks
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Consider a company that repeatedly ignores minor equipment
              maintenance warnings to save money. Initially, the decision
              may appear financially beneficial. However, an unexpected
              equipment failure could interrupt production and create
              repair expenses, delivery delays, and customer dissatisfaction.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              This illustrates why organizations should consider both
              immediate costs and the possible longer-term consequences
              of their decisions.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  A Realistic Business Mindset
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The objective is not to remove every uncertainty.
                  Businesses cannot operate without taking some risks.
                  The objective is to understand which risks are worth
                  taking, which need to be controlled, and which could
                  threaten the organization's ability to achieve its goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
<AdSlot/>
        <section id="risk-visualization" className="scroll-mt-8 pt-16">
          <SectionHeading
            eyebrow="Think Like A Business Owner"
            description="Imagine that you operate a small manufacturing business. An important supplier informs you that its next delivery may be delayed. What would you do before production is affected?"
          >
            A Practical Business Risk Scenario
          </SectionHeading>

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="border-b border-blue-100 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <BriefcaseBusiness size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Your Business Situation
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    An Essential Supplier May Fail To Deliver
                  </h3>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm leading-7 text-slate-700">
                  Your supplier informs you that a production problem
                  could delay the delivery of an important raw material.
                  Your manufacturing schedule depends on receiving it.
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-blue-700">
                  <Search size={19} />
                  <p className="font-bold">Identify The Risk</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You recognize that delayed raw material delivery
                    could interrupt manufacturing operations and affect
                    customer commitments.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-purple-700">
                  <Gauge size={19} />
                  <p className="font-bold">Assess The Exposure</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You examine the supplier's delivery history, current
                    inventory, alternative suppliers, and the possible
                    duration of a production interruption.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-orange-700">
                  <AlertTriangle size={19} />
                  <p className="font-bold">Understand The Impact</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You determine that a prolonged delay could stop
                    production, increase operating costs, and cause
                    missed customer delivery commitments.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
                <div className="flex items-center gap-2 text-green-700">
                  <ShieldCheck size={19} />
                  <p className="font-bold">Plan Your Response</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm leading-7 text-slate-700">
                    You evaluate alternative suppliers, check available
                    inventory, and prepare a backup production schedule.
                    You also communicate potential delivery changes to
                    relevant teams.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-2 text-green-800">
                  <CircleCheck size={22} />
                  <h3 className="font-bold">The Business Outcome</h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  If the original supplier experiences a delay, the
                  organization has already evaluated alternatives and
                  can respond more effectively. The disruption may not
                  be completely avoided, but its potential consequences
                  can be reduced.
                </p>
              </div>
            </div>

            <div className="border-t border-blue-100 bg-white/70 p-5 text-center sm:p-6">
              <p className="text-sm font-bold text-blue-800">
                Identify → Assess → Prioritize → Respond → Monitor
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Business risk management is about being prepared for
                uncertainty, not assuming that the future will always
                follow the plan.
              </p>
            </div>
          </div>
        </section>

        {/* CLOSING */}

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Understanding The Value Of Business Risk Management
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Every business decision involves some level of
                uncertainty. Organizations that recognize potential
                threats, evaluate their consequences, and prepare
                appropriate responses are better positioned to protect
                their resources and pursue their objectives. Effective
                risk management does not promise a problem-free future.
                It helps businesses make informed decisions and respond
                more confidently when circumstances change.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
