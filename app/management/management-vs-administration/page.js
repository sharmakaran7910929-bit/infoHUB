
import Link from "next/link";
import {
  ShieldCheck,
  BriefcaseBusiness,
  Building2,
  Settings,
  Users,
  Target,
  Brain,
  Compass,
  ClipboardList,
  Network,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Scale,
  FileText,
  Workflow,
  BarChart3,
  Handshake,
  Eye,
  Clock,
  Landmark,
  Factory,
  Store,
  AlertTriangle,
  TrendingUp,
  MessageCircle,
  Layers3,
  Search,
  GraduationCap,
  GitBranch,
  Zap,
  BadgeCheck,
  BookOpen,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

const sections = [
  { id: "meaning", label: "Meaning Of Management And Administration" },
  { id: "core-difference", label: "The Core Difference" },
  { id: "comparison", label: "Management Vs Administration Comparison" },
  { id: "functions", label: "Functions And Responsibilities" },
  { id: "relationship", label: "Relationship Between Both" },
  { id: "organizational-levels", label: "Where Each Operates In An Organization" },
  { id: "real-world", label: "Real-World Examples" },
  { id: "reality", label: "The Reality In Modern Organizations" },
  { id: "which-matters", label: "Which Is More Important?" },
  { id: "summary", label: "Key Takeaways" },
];

const comparison = [
  {
    factor: "Primary Focus",
    administration: "Determining objectives, policies, and broad organizational direction.",
    management: "Implementing plans and achieving organizational objectives.",
  },
  {
    factor: "Main Concern",
    administration: "What should be done and why?",
    management: "How should the work be done?",
  },
  {
    factor: "Nature",
    administration: "Generally more policy-oriented and strategic.",
    management: "Generally more action-oriented and operational.",
  },
  {
    factor: "Responsibilities",
    administration: "Establishing policies, objectives, and organizational frameworks.",
    management: "Planning activities, organizing teams, directing work, and monitoring performance.",
  },
  {
    factor: "Decision-Making",
    administration: "Major policy and organizational decisions.",
    management: "Operational and implementation-related decisions.",
  },
  {
    factor: "Skills Required",
    administration: "Strategic thinking, policy understanding, and organizational judgment.",
    management: "Leadership, coordination, communication, and problem-solving.",
  },
  {
    factor: "Typical Emphasis",
    administration: "Long-term direction and organizational governance.",
    management: "Effective execution and achievement of targets.",
  },
];

const responsibilities = [
  {
    title: "Setting Organizational Objectives",
    description:
      "Administration establishes the broader objectives that define what the organization wants to achieve.",
    icon: Target,
    color: "violet",
  },
  {
    title: "Creating Policies",
    description:
      "After deciding objective ,Administration establishes guidelines, rules, and frameworks that help maintain consistency in organizational decisions for achieving Goal.",
    icon: FileText,
    color: "blue",
  },
  {
    title: "Planning Activities",
    description:
      "Management converts organizational rules and policies  into practical activities, schedules, and achievable targets.",
    icon: ClipboardList,
    color: "emerald",
  },
  {
    title: "Organizing Resources",
    description:
      "Management allocates employees, equipment, finances, and responsibilities to complete the required work.",
    icon: Settings,
    color: "amber",
  },
  {
    title: "Directing Employees",
    description:
      "Managers guide employees, communicate expectations, motivate teams, and resolve everyday difficulties.",
    icon: Users,
    color: "pink",
  },
  {
    title: "Monitoring Performance",
    description:
      "Management evaluates results, identifies problems, and takes corrective action when required.",
    icon: BarChart3,
    color: "cyan",
  },
];

const examples = [
  {
    title: "A Manufacturing Company",
    icon: Factory,
    color: "blue",
    situation:
      "A manufacturing company wants to increase its annual production capacity and improve product quality.",
    administration:
      "Approves the expansion objective, investment policy, production standards, and major resource commitments.",
    management:
      "Plans production schedules, allocates workers, coordinates machinery, monitors quality, and manages daily operations.",
    outcome:
      "The organization has a defined direction, while managers convert that direction into actual production.",
  },
  {
    title: "A Retail Business",
    icon: Store,
    color: "emerald",
    situation:
      "A retail chain wants to open new stores in different cities.",
    administration:
      "Determines the expansion policy, investment limits, business objectives, and major approval requirements.",
    management:
      "Selects operational teams, coordinates inventory, organizes store activities, and monitors sales performance.",
    outcome:
      "The expansion strategy becomes a practical business operation.",
  },
  {
    title: "A College Or Educational Institution",
    icon: GraduationCap,
    color: "violet",
    situation:
      "A college wants to improve academic standards and introduce new courses.",
    administration:
      "Establishes institutional policies, approves academic priorities, and defines broad educational objectives.",
    management:
      "Coordinates teachers, classrooms, timetables, student services, and academic activities.",
    outcome:
      "Institutional objectives are translated into organized educational services.",
  },
];

const realities = [
  {
    title: "The Roles Often Overlap",
    description:
      "In small businesses, the owner may establish policies, supervise employees, approve expenses, and handle daily operations. The same person performs administrative and managerial responsibilities.",
    icon: Users,
  },
  {
    title: "Modern Organizations Are More Flexible",
    description:
      "Large organizations may have separate boards, executives, department heads, and operational managers. However, their decisions and responsibilities frequently overlap.",
    icon: Network,
  },
  {
    title: "Management Also Involves Strategy",
    description:
      "Modern managers do more than execute instructions. Senior managers participate in strategy, policy development, organizational change, and long-term planning.",
    icon: Brain,
  },
  {
    title: "Administration Is Not Just Paperwork",
    description:
      "Administration can involve major decisions about governance, policies, resources, institutional priorities, and organizational direction.",
    icon: Landmark,
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-700">
        {Icon && <Icon size={17} />}
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function ExampleBox({ children }) {
  return (
    <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-800">
        <Lightbulb size={17} />
        Practical Understanding
      </div>
      <p className="text-sm leading-7 text-slate-700">{children}</p>
    </div>
  );
}

export default function ManagementVsAdministrationPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-10 lg:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <BriefcaseBusiness size={15} />
                MANAGEMENT & ORGANIZATION
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Management <span className="text-blue-600">Vs Administration</span>: Understanding The Difference Between Direction & Execution
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                If administration establishes organizational policies and
                management implements them, how do both actually work
                together? Understand their differences, responsibilities,
                decision-making roles, and relationship through practical
                business situations rather than memorizing definitions.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-bold text-slate-600">
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">
                  Clear Comparison
                </span>
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">
                  Practical Examples
                </span>
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">
                  Modern Business Reality
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-xl shadow-blue-900/5 backdrop-blur">
                <div className="mb-5 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
                    <Building2 size={29} />
                  </div>
                  <p className="mt-3 text-lg font-bold text-slate-900">
                    Organizational Success
                  </p>
                  <p className="text-xs text-slate-500">
                    Two connected responsibilities
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-violet-600 p-3 text-white">
                        <Compass size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-violet-900">
                          Administration
                        </p>
                        <p className="text-xs text-violet-700">
                          Direction, Policies & Objectives
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="flex flex-col items-center">
                      <div className="h-3 w-px bg-slate-300" />
                      <ArrowRight className="rotate-90 text-blue-500" size={19} />
                      <div className="h-3 w-px bg-slate-300" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-600 p-3 text-white">
                        <Workflow size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-blue-900">
                          Management
                        </p>
                        <p className="text-xs text-blue-700">
                          Planning, People & Execution
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="rotate-90 text-emerald-500" size={19} />
                  </div>

                  <div className="rounded-xl bg-slate-900 p-4 text-center text-white">
                    <Target className="mx-auto mb-2 text-emerald-300" size={24} />
                    <p className="font-bold">Organizational Goals</p>
                    <p className="mt-1 text-xs text-slate-300">
                      Plans Turned Into Results
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full rounded-3xl bg-blue-200/60" />
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mb-14 mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap size={20} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <ArrowRight
                  size={14}
                  className="shrink-0 text-blue-500 transition group-hover:translate-x-1"
                />
                {section.label}
              </a>
            ))}
          </div>
        </section>

        {/* MEANING */}
        <section id="meaning" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="01 / UNDERSTANDING THE CONCEPT"
            title="What Are Management And Administration?"
            description="Both are essential organizational activities, but their traditional roles emphasize different responsibilities."
            icon={Brain}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-violet-600 p-3 text-white">
                  <Compass size={24} />
                </div>
                <h3 className="text-xl font-bold text-violet-950">
                  Administration
                </h3>
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Administration refers to the process of determining
                organizational objectives, establishing policies, setting
                broad priorities, and providing the framework within which an
                organization operates.
              </p>

              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-violet-700">
                  Central Question
                </p>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  What Should We Achieve?
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <Workflow size={24} />
                </div>
                <h3 className="text-xl font-bold text-blue-950">
                  Management
                </h3>
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Management refers to the process of planning, organizing,
                directing, coordinating, and controlling organizational
                activities to achieve defined objectives using available
                resources.
              </p>

              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                  Central Question
                </p>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  How Will We Achieve It?
                </p>
              </div>
            </div>
          </div>

          <ExampleBox>
            Imagine a company decides to enter a new city. Administration
            establishes the expansion direction and major policies. Management
            organizes employees, premises, budgets, suppliers, and daily
            activities to make the expansion happen.
          </ExampleBox>
        </section>
<AdSlot />
        {/* CORE DIFFERENCE */}
        <section id="core-difference" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="02 / THE CENTRAL DISTINCTION"
            title="The Core Difference: Deciding The Direction Vs Making It Happen"
            description="The easiest way to understand the traditional distinction is to follow a business decision from its initial purpose to its actual execution."
            icon={Target}
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid md:grid-cols-2">
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-violet-600 p-3 text-white">
                    <Brain size={26} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                      Administration
                    </p>
                    <h3 className="text-xl font-bold text-slate-900">
                      Define The Direction
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    "Set organizational objectives",
                    "Establish major policies",
                    "Determine broad priorities",
                    "Approve strategic decisions",
                    "Define the organizational framework",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 rounded-lg bg-white/80 p-3 text-sm text-slate-700">
                      <CheckCircle2 size={17} className="shrink-0 text-violet-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-blue-600 p-3 text-white">
                    <Settings size={26} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Management
                    </p>
                    <h3 className="text-xl font-bold text-slate-900">
                      Execute The Direction
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    "Prepare operational plans",
                    "Organize people and resources",
                    "Assign responsibilities",
                    "Guide everyday activities",
                    "Monitor actual performance",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 rounded-lg bg-white/80 p-3 text-sm text-slate-700">
                      <CheckCircle2 size={17} className="shrink-0 text-blue-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-slate-900 p-5 text-center text-white sm:p-7">
              <p className="text-sm font-bold">
                Direction + Execution = Organizational Progress
              </p>
              <p className="mt-2 text-xs text-slate-300">
                Both responsibilities must work together to produce meaningful results.
              </p>
            </div>
          </div>

          <ExampleBox>
            A company may establish a policy to improve customer satisfaction.
            However, that policy alone will not improve the customer experience.
            Managers must train employees, improve service processes, handle
            complaints, and monitor feedback. One defines the direction; the
            other helps convert it into action.
          </ExampleBox>
        </section>

        {/* COMPARISON */}
        <section id="comparison" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="03 / SIDE-BY-SIDE COMPARISON"
            title="Management Vs Administration: Key Differences"
            description="Compare both concepts across their major responsibilities and understand why they are traditionally distinguished."
            icon={Scale}
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-[0.8fr_1fr_1fr] bg-slate-900 text-white">
              <div className="p-3 text-xs font-bold sm:p-4">Basis</div>
              <div className="border-l border-white/10 bg-violet-900/60 p-3 text-xs font-bold sm:p-4">
                Administration
              </div>
              <div className="border-l border-white/10 bg-blue-900/60 p-3 text-xs font-bold sm:p-4">
                Management
              </div>
            </div>

            {comparison.map((item, index) => (
              <div
                key={item.factor}
                className={`grid grid-cols-[0.8fr_1fr_1fr] ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50"
                } border-t border-slate-200`}
              >
                <div className="p-3 text-xs font-bold text-slate-800 sm:p-4 sm:text-sm">
                  {item.factor}
                </div>
                <div className="border-l border-slate-200 p-3 text-xs leading-6 text-slate-600 sm:p-4 sm:text-sm">
                  {item.administration}
                </div>
                <div className="border-l border-slate-200 p-3 text-xs leading-6 text-slate-600 sm:p-4 sm:text-sm">
                  {item.management}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-xs leading-6 text-slate-500">
            Note: This comparison presents the traditional distinction.
            Actual responsibilities vary according to organizational structure,
            industry, and management authority.
          </p>
        </section>

        {/* FUNCTIONS */}
        <section id="functions" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="04 / HOW THE RESPONSIBILITIES WORK"
            title="Functions And Responsibilities"
            description="Administration and management contribute through different but connected activities. Understanding the responsibilities makes the distinction easier to apply."
            icon={ClipboardList}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {responsibilities.map((item) => {
              const Icon = item.icon;

              const styles = {
                violet: "bg-violet-50 text-violet-700",
                blue: "bg-blue-50 text-blue-700",
                emerald: "bg-emerald-50 text-emerald-700",
                amber: "bg-amber-50 text-amber-700",
                pink: "bg-pink-50 text-pink-700",
                cyan: "bg-cyan-50 text-cyan-700",
              };

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className={`mb-4 inline-flex rounded-xl p-3 ${styles[item.color]}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Why This Distinction Matters
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  An organization can have excellent policies but poor
                  execution. It can also have hardworking managers but no
                  clear direction. Organizational effectiveness depends on
                  connecting objectives with practical action.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* RELATIONSHIP */}
        <section id="relationship" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="05 / UNDERSTANDING THE CONNECTION"
            title="Relationship Between Management And Administration"
            description="They are not competing activities. In the traditional framework, administration provides the broad direction while management organizes and coordinates its implementation."
            icon={GitBranch}
          />

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 sm:p-8">
            <h3 className="mb-6 text-center text-lg font-bold text-slate-900">
              How An Organizational Decision Becomes A Result
            </h3>

            <div className="mx-auto max-w-2xl space-y-3">
              <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5 text-center">
                <Compass className="mx-auto mb-2 text-violet-700" size={27} />
                <p className="font-bold text-violet-950">
                  Administration
                </p>
                <p className="mt-1 text-sm text-violet-800">
                  Decide The Objective And Establish The Policy
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-slate-400" size={23} />
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center">
                <ClipboardList className="mx-auto mb-2 text-blue-700" size={27} />
                <p className="font-bold text-blue-950">
                  Management
                </p>
                <p className="mt-1 text-sm text-blue-800">
                  Plan, Organize, Direct And Control Activities
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-slate-400" size={23} />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["People", Users],
                  ["Resources", Settings],
                  ["Processes", Workflow],
                ].map(([title, Icon]) => (
                  <div key={title} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <Icon className="mx-auto mb-2 text-emerald-700" size={24} />
                    <p className="text-sm font-bold text-emerald-900">{title}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-slate-400" size={23} />
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-center text-white">
                <BadgeCheck className="mx-auto mb-2 text-emerald-300" size={27} />
                <p className="font-bold">Organizational Results</p>
                <p className="mt-1 text-sm text-slate-300">
                  Objectives Converted Into Actual Performance
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
              <p className="font-bold text-violet-900">
                Without Administration
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Employees may work hard without a clear organizational
                direction, shared priorities, or consistent policies.
              </p>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <p className="font-bold text-blue-900">
                Without Management
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Organizational objectives may remain ideas on paper because
                nobody effectively organizes the resources and activities
                required to achieve them.
              </p>
            </div>
          </div>
        </section>

        
{/* ORGANIZATIONAL LEVELS */}
<section id="organizational-levels" className="mb-16 scroll-mt-24">
  <SectionHeading
    eyebrow="06 / ORGANIZATIONAL STRUCTURE"
    title="Where Do Administration And Management Operate?"
    description="Understand how organizational decisions move from setting policies and objectives to managing employees, resources, and everyday work."
    icon={Layers3}
  />

  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">

    <div className="bg-slate-900 p-5 sm:p-7 text-white">
      <h3 className="text-lg font-bold">How An Organization Works</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Follow the journey of one business decision, from deciding what
        the organization wants to achieve to making it happen.
      </p>
    </div>

    <div className="space-y-5 p-5 sm:p-8">

      {/* STEP 1 */}
      <div className="rounded-2xl border-2 border-violet-200 bg-violet-50 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
            1
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
              Administrative Responsibility
            </span>
            <h3 className="mt-1 text-lg font-bold text-violet-950">
              Board Of Directors / Governing Authority
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Decides the broad direction of the organization and
              establishes major policies and objectives.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-white p-4">
          <p className="text-xs font-bold text-violet-700">
            EXAMPLE DECISION
          </p>
          <p className="mt-2 text-base font-bold text-slate-900">
            "We want to increase production capacity by 30%."
          </p>
          <p className="mt-2 text-xs leading-6 text-slate-500">
            This establishes what the organization wants to achieve,
            rather than explaining every operational step.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="h-5 w-px bg-slate-300" />
        <ArrowRight className="rotate-90 text-violet-500" size={21} />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Direction Is Communicated
        </span>
      </div>

      {/* STEP 2 */}
      <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            2
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Strategic And Managerial Responsibility
            </span>
            <h3 className="mt-1 text-lg font-bold text-blue-950">
              CEO / Senior Executives
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Converts the broad objective into a business strategy,
              allocates major resources, approves plans, and coordinates
              departments.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-4">
            <Target className="mb-2 text-blue-600" size={22} />
            <p className="text-sm font-bold text-slate-900">
              Set Implementation Targets
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Decide how the production expansion will be approached.
            </p>
          </div>
          <div className="rounded-xl bg-white p-4">
            <BarChart3 className="mb-2 text-blue-600" size={22} />
            <p className="text-sm font-bold text-slate-900">
              Allocate Resources
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Approve budgets, equipment investments, and major staffing needs.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="h-5 w-px bg-slate-300" />
        <ArrowRight className="rotate-90 text-blue-500" size={21} />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Strategy Becomes Departmental Plans
        </span>
      </div>

      {/* STEP 3 */}
      <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-lg font-bold text-white">
            3
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Management Responsibility
            </span>
            <h3 className="mt-1 text-lg font-bold text-emerald-950">
              Department Managers
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Turn the strategy into department-specific activities
              and coordinate the people and resources needed.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-4 text-center">
            <Settings className="mx-auto mb-2 text-emerald-600" size={24} />
            <p className="text-sm font-bold text-slate-900">Production</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Organizes machines and production schedules.
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center">
            <Users className="mx-auto mb-2 text-emerald-600" size={24} />
            <p className="text-sm font-bold text-slate-900">Human Resources</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Coordinates recruitment and employee requirements.
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center">
            <BarChart3 className="mx-auto mb-2 text-emerald-600" size={24} />
            <p className="text-sm font-bold text-slate-900">Finance</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Monitors budgets and department expenditure.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="h-5 w-px bg-slate-300" />
        <ArrowRight className="rotate-90 text-emerald-500" size={21} />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Plans Become Daily Activities
        </span>
      </div>

      {/* STEP 4 */}
      <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-lg font-bold text-white">
            4
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Operational Management
            </span>
            <h3 className="mt-1 text-lg font-bold text-amber-950">
              Supervisors / Team Leaders
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Guide employees, assign daily tasks, monitor work quality,
              solve immediate problems, and report progress.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-white p-4">
          <p className="text-xs font-bold text-amber-700">
            WHAT HAPPENS ON THE WORKPLACE FLOOR?
          </p>
          <div className="mt-3 space-y-3">
            {[
              "Assign workers to production tasks.",
              "Check machines and product quality.",
              "Resolve delays and coordinate shifts.",
              "Report actual production performance.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="h-5 w-px bg-slate-300" />
        <ArrowRight className="rotate-90 text-amber-500" size={21} />
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Work Produces Results
        </span>
      </div>

      {/* FINAL RESULT */}
      <div className="rounded-2xl bg-slate-900 p-6 text-center text-white sm:p-7">
        <BadgeCheck className="mx-auto mb-3 text-emerald-300" size={32} />
        <h3 className="text-xl font-bold">Organizational Objective Achieved</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Production capacity improves because organizational direction,
          resource allocation, departmental planning, and daily execution
          work together.
        </p>
      </div>
    </div>
  </div>

  {/* EXPLAIN THE DIAGRAM */}
  <div className="mt-6 grid gap-4 md:grid-cols-2">
    <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
      <div className="mb-3 flex items-center gap-2 text-violet-800">
        <Compass size={21} />
        <h3 className="font-bold">Where Is Administration?</h3>
      </div>
      <p className="text-sm leading-7 text-slate-700">
        It is most visible in the decisions about organizational
        objectives, policies, governance, and broad direction.
        In this example, the governing authority establishes the
        production expansion objective.
      </p>
    </div>

    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
      <div className="mb-3 flex items-center gap-2 text-blue-800">
        <Workflow size={21} />
        <h3 className="font-bold">Where Is Management?</h3>
      </div>
      <p className="text-sm leading-7 text-slate-700">
        It is visible throughout the implementation process:
        executives coordinate strategy, department managers organize
        resources, and supervisors guide everyday work.
      </p>
    </div>
  </div>

  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
    <p className="text-sm leading-7 text-slate-700">
      <strong>Important Reality:</strong> This diagram illustrates a
      traditional distinction, not a strict separation of job titles.
      Senior executives can perform both administrative and managerial
      functions. In modern organizations, the responsibilities often overlap.
    </p>
  </div>
</section>
<AdSlot />

        {/* REAL WORLD EXAMPLES */}
        <section id="real-world" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="07 / LEARNING THROUGH REAL SITUATIONS"
            title="Management Vs Administration: Real-World Examples"
            description="Follow the same business objective through two different sets of responsibilities. This is where the distinction becomes practical."
            icon={BriefcaseBusiness}
          />

          <div className="space-y-5">
            {examples.map((item) => {
              const Icon = item.icon;

              const styles = {
                blue: "bg-blue-50 text-blue-700",
                emerald: "bg-emerald-50 text-emerald-700",
                violet: "bg-violet-50 text-violet-700",
              };

              return (
                <div key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="flex items-center gap-3 bg-slate-50 p-4 sm:p-5">
                    <div className={`rounded-xl p-3 ${styles[item.color]}`}>
                      <Icon size={25} />
                    </div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                  </div>

                  <div className="space-y-4 p-5">
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                        Business Situation
                      </p>
                      <p className="text-sm leading-7 text-slate-700">
                        {item.situation}
                      </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-violet-700">
                          Administration
                        </p>
                        <p className="text-sm leading-7 text-slate-700">
                          {item.administration}
                        </p>
                      </div>

                      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-blue-700">
                          Management
                        </p>
                        <p className="text-sm leading-7 text-slate-700">
                          {item.management}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={19} />
                      <div>
                        <p className="text-xs font-bold text-emerald-800">
                          Combined Outcome
                        </p>
                        <p className="mt-1 text-sm leading-7 text-slate-700">
                          {item.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* REALITY */}
        <section id="reality" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="08 / THE REALITY CHECK"
            title="The Reality In Modern Organizations"
            description="Traditional textbooks often present administration and management as two clearly separated activities. Actual organizations are usually more complicated."
            icon={Eye}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {realities.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-700">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-amber-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  An Important Conceptual Difference
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Management and administration are not universally defined
                  as completely separate functions. Some management theories
                  treat administration as part of management, while traditional
                  approaches distinguish policy-making from execution.
                  Therefore, the exact distinction depends on the theoretical
                  framework being used.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
              The Real-World Perspective
            </p>
            <p className="mt-3 text-xl font-bold leading-8 sm:text-2xl">
              An organization needs both a clear direction and the ability to
              turn that direction into action. Neither a good policy nor
              excellent execution alone guarantees success.
            </p>
          </div>
        </section>

        {/* WHICH MATTERS */}
        <section id="which-matters" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="09 / CONNECTING THE IDEAS"
            title="Which Is More Important: Management Or Administration?"
            description="This question is easier to answer when we consider what an organization actually needs to function effectively."
            icon={Scale}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <Compass className="text-violet-700" size={25} />
                <h3 className="font-bold text-violet-950">
                  Administration Is Important Because
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>• It establishes organizational direction.</li>
                <li>• It creates policies and broad priorities.</li>
                <li>• It provides a framework for major decisions.</li>
                <li>• It helps maintain organizational purpose and governance.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <Workflow className="text-blue-700" size={25} />
                <h3 className="font-bold text-blue-950">
                  Management Is Important Because
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>• It converts objectives into practical activities.</li>
                <li>• It coordinates employees and resources.</li>
                <li>• It handles operational challenges.</li>
                <li>• It monitors performance and execution.</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center sm:p-7">
            <Handshake className="mx-auto mb-3 text-emerald-700" size={30} />
            <h3 className="text-xl font-bold text-emerald-950">
              The Better Answer: Both Are Essential
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-700">
              Administration without effective management may produce
              objectives that are never achieved. Management without clear
              organizational direction may produce activity without a
              meaningful purpose. Their combined contribution supports
              organizational success.
            </p>
          </div>
        </section>
<AdSlot />
        {/* SUMMARY */}
        <section id="summary" className="mb-12 scroll-mt-24">
          <SectionHeading
            eyebrow="10 / FINAL UNDERSTANDING"
            title="Key Takeaways: Management Vs Administration"
            description="Remember these central ideas to understand the topic and distinguish the two concepts in practical situations."
            icon={CheckCircle2}
          />

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
            <div className="space-y-4">
              {[
                "Administration traditionally emphasizes organizational objectives, policy-making, broad priorities, and direction.",
                "Management emphasizes planning, organizing, directing, coordinating, and controlling activities to achieve objectives.",
                "The central traditional distinction is deciding what should be achieved versus organizing how it will be achieved.",
                "Administration is generally associated with policy and strategic responsibilities, while management is generally associated with execution and operations.",
                "Both functions are interconnected and contribute to organizational effectiveness.",
                "In modern organizations, the responsibilities frequently overlap, especially among senior executives and business owners.",
                "The exact distinction depends on the management theory and organizational context being studied.",
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-blue-600" size={19} />
                  <p className="text-sm leading-7 text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUICK MEMORY DIAGRAM */}
        <section className="mb-12 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold text-slate-900">
            Remember The Difference In One Diagram
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            A simple way to recall the central distinction.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-violet-50 p-5 text-center">
              <Compass className="mx-auto mb-3 text-violet-700" size={29} />
              <p className="text-lg font-bold text-violet-950">
                Administration
              </p>
              <p className="mt-2 text-sm font-bold text-violet-800">
                WHAT & WHY?
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Objectives, Policies & Direction
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-5 text-center">
              <Settings className="mx-auto mb-3 text-blue-700" size={29} />
              <p className="text-lg font-bold text-blue-950">
                Management
              </p>
              <p className="mt-2 text-sm font-bold text-blue-800">
                HOW & WHEN?
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Planning, Execution & Coordination
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-slate-900 p-4 text-center text-white">
            <Target className="mx-auto mb-2 text-emerald-300" size={25} />
            <p className="font-bold">One Shared Purpose: Organizational Success</p>
          </div>
        </section>

     

      </div>
    </main>
  );
}


export const metadata = {
  title: "Management Vs Administration – Differences, Functions & Real-World Examples | PriceTag HUB",
  description:
    "Understand the difference between management and administration, their roles, functions, authority, responsibilities, and relationship through practical comparisons and real-world business examples."
};
