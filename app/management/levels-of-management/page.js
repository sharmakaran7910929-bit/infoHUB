
import {
  Building2,
  Crown,
  Users,
  UserCog,
  Target,
  BriefcaseBusiness,
  Factory,
  ClipboardList,
  MessagesSquare,
  ArrowDown,
  ArrowUp,
  ArrowDownUp,
  ChartNoAxesCombined,
  Lightbulb,
  ShieldCheck,
  Clock,
  Workflow,
  Network,
  CheckCircle2,
  AlertTriangle,
  Settings2,
  Search,
  GraduationCap,
  Handshake,
  Compass,
  Layers3,
  CircleHelp,
  Gauge,
  TrendingUp,
  FileText,
  ListChecks,
  UserCheck,
  MessageSquare,
  Route,
  Boxes,
  Zap,
  RefreshCw,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Levels of Management: Top, Middle & Lower Management Explained",
  description:
    "Understand the three levels of management, their roles, responsibilities, authority, differences and real-world business examples. Learn how top, middle and lower-level managers work together.",
};

const topics = [
  {
    title: "Meaning of Management Levels",
    href: "#meaning",
    icon: Layers3,
    description: "Why organizations divide management responsibilities.",
  },
  {
    title: "Three Levels of Management",
    href: "#levels",
    icon: Network,
    description: "Understand top, middle and lower-level management.",
  },
  {
    title: "Top-Level Management",
    href: "#top-management",
    icon: Crown,
    description: "Who makes major organizational decisions?",
  },
  {
    title: "Middle-Level Management",
    href: "#middle-management",
    icon: BriefcaseBusiness,
    description: "Who converts business strategies into plans?",
  },
  {
    title: "Lower-Level Management",
    href: "#lower-management",
    icon: UserCog,
    description: "Who supervises everyday work?",
  },
  {
    title: "How the Levels Work Together",
    href: "#coordination",
    icon: Workflow,
    description: "Understand the flow of decisions and information.",
  },
  {
    title: "Real-World Business Examples",
    href: "#examples",
    icon: Building2,
    description: "See management hierarchy in actual business situations.",
  },
  {
    title: "Differences Between the Three Levels",
    href: "#comparison",
    icon: ScaleIcon,
    description: "Compare authority, responsibility and focus.",
  },
  {
    title: "Modern Workplace Reality",
    href: "#modern",
    icon: Lightbulb,
    description: "How management hierarchy works in today's organizations.",
  },
  {
    title: "Frequently Asked Questions",
    href: "#faqs",
    icon: CircleHelp,
    description: "Answers to common questions.",
  },
];

function ScaleIcon(props) {
  return <ChartNoAxesCombined {...props} />;
}

const levels = [
  {
    id: "top",
    number: "01",
    name: "Top-Level Management",
    short: "Strategic Direction",
    people: "CEO, Managing Director, Board of Directors",
    icon: Crown,
    color: "purple",
    description:
      "Top-level management occupies the highest position in an organization's management hierarchy. It is responsible for setting the overall direction of the business and making major decisions that affect the entire organization.",
    responsibilities: [
      "Establishing organizational goals and long-term vision.",
      "Developing business strategies and major policies.",
      "Making important investment and expansion decisions.",
      "Allocating major organizational resources.",
      "Evaluating overall business performance.",
      "Providing leadership and direction to other management levels.",
    ],
    example:
      "A company's CEO decides to expand the business into international markets. This decision involves evaluating investment, risks, competition and long-term business opportunities.",
    reality:
      "Top managers do not normally supervise every employee or handle every daily activity. Their main responsibility is to decide where the organization should go and ensure that the business remains on course.",
    focus: "Where should the organization go?",
  },
  {
    id: "middle",
    number: "02",
    name: "Middle-Level Management",
    short: "Planning & Coordination",
    people: "Department Managers, Branch Managers, Regional Managers",
    icon: BriefcaseBusiness,
    color: "blue",
    description:
      "Middle-level management acts as the connecting link between top-level management and lower-level management. It converts broad organizational goals into departmental plans and ensures that different departments work toward common objectives.",
    responsibilities: [
      "Implementing strategies developed by top management.",
      "Preparing departmental plans and budgets.",
      "Coordinating different departments and teams.",
      "Communicating management decisions to lower levels.",
      "Monitoring departmental performance.",
      "Reporting progress and operational problems to top management.",
    ],
    example:
      "After the CEO decides to expand internationally, the marketing manager develops a market-entry plan, the finance manager prepares budgets, and the operations manager organizes the resources required.",
    reality:
      "Middle managers often face pressure from both directions. They must achieve the targets set by senior leadership while dealing with the actual challenges faced by employees and departments.",
    focus: "How will the organization achieve its goals?",
  },
  {
    id: "lower",
    number: "03",
    name: "Lower-Level Management",
    short: "Execution & Supervision",
    people: "Supervisors, Team Leaders, Foremen, Section Officers",
    icon: UserCog,
    color: "emerald",
    description:
      "Lower-level management, also called supervisory or first-line management, directly supervises employees who perform the organization's daily operational activities.",
    responsibilities: [
      "Assigning daily tasks to employees.",
      "Supervising actual work and production.",
      "Maintaining quality and workplace discipline.",
      "Helping employees solve operational problems.",
      "Monitoring attendance, safety and productivity.",
      "Reporting daily progress and difficulties to middle management.",
    ],
    example:
      "A warehouse supervisor assigns employees to receive, organize, pick and pack products. The supervisor checks that orders are processed correctly and reports operational issues to the warehouse manager.",
    reality:
      "Supervisors are often the first people employees approach when something goes wrong. They need practical knowledge, communication skills and the ability to make quick decisions.",
    focus: "How will today's work get completed?",
  },
];

const faqs = [
  {
    q: "What Are the Three Levels of Management?",
    a: "The three commonly identified levels are top-level management, middle-level management and lower-level management. They represent strategic direction, departmental coordination and day-to-day supervision respectively.",
  },
  {
    q: "What Is the Highest Level of Management?",
    a: "Top-level management is the highest level. It generally includes the CEO, managing director, president and other senior executives, along with the board of directors where applicable.",
  },
  {
    q: "Which Level of Management Is Known as the Connecting Link?",
    a: "Middle-level management is known as the connecting link because it communicates top management's policies and strategies to lower management and reports operational performance and problems upward.",
  },
  {
    q: "Which Level of Management Directly Supervises Workers?",
    a: "Lower-level management, also called supervisory or first-line management, directly supervises employees performing daily operational activities.",
  },
  {
    q: "Is a Department Manager a Top-Level or Middle-Level Manager?",
    a: "In a typical large organization, a department manager is generally a middle-level manager. However, the exact position depends on the size and structure of the organization.",
  },
  {
    q: "Can a Small Business Have All Three Management Levels?",
    a: "Not necessarily. In a small business, the owner may make strategic decisions, manage departments and supervise employees personally. The three functions still exist, but they may not be assigned to separate management positions.",
  },
  {
    q: "What Is the Difference Between Top and Middle Management?",
    a: "Top management establishes the organization's overall goals and strategies. Middle management translates those strategies into departmental plans, coordinates resources and monitors implementation.",
  },
  {
    q: "Why Are Different Levels of Management Important?",
    a: "They help divide responsibilities, establish accountability, coordinate decisions and connect long-term business objectives with everyday operational work.",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-8 max-w-3xl">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-blue-700">
        {Icon && <Icon size={17} />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon size={22} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function RealityNote({ children }) {
  return (
    <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-900">
        <Lightbulb size={17} />
        Real-World Reality
      </div>
      <p className="text-sm leading-7 text-amber-950">{children}</p>
    </div>
  );
}

function RoleCard({
  level,
  number,
  title,
  subtitle,
  icon: Icon,
  color,
  people,
}) {
  const styles = {
    purple: {
      card: "border-purple-200 bg-purple-50",
      icon: "bg-purple-600 text-white",
      number: "text-purple-700",
      title: "text-purple-950",
      subtitle: "text-purple-800",
      people: "text-purple-700",
    },
    blue: {
      card: "border-blue-200 bg-blue-50",
      icon: "bg-blue-600 text-white",
      number: "text-blue-700",
      title: "text-blue-950",
      subtitle: "text-blue-800",
      people: "text-blue-700",
    },
    emerald: {
      card: "border-emerald-200 bg-emerald-50",
      icon: "bg-emerald-600 text-white",
      number: "text-emerald-700",
      title: "text-emerald-950",
      subtitle: "text-emerald-800",
      people: "text-emerald-700",
    },
  };

  const s = styles[color];

  return (
    <div className={`mx-auto w-full max-w-2xl rounded-2xl border p-4 shadow-sm sm:p-5 ${s.card}`}>
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${s.icon}`}>
          <Icon size={25} />
        </div>
        <div className="min-w-0 flex-1">
          <p className={`text-xs font-bold tracking-widest ${s.number}`}>
            LEVEL {number}
          </p>
          <h3 className={`mt-1 text-base font-bold sm:text-lg ${s.title}`}>
            {title}
          </h3>
          <p className={`mt-1 text-xs font-semibold sm:text-sm ${s.subtitle}`}>
            {subtitle}
          </p>
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-white/80 px-4 py-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Typical Positions
        </p>
        <p className={`mt-1 text-sm font-medium leading-6 ${s.people}`}>
          {people}
        </p>
      </div>
    </div>
  );
}

function ArrowConnector({ label }) {
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="h-5 w-px bg-slate-300" />
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
        <ArrowDown size={15} className="text-blue-600" />
        <span className="text-[11px] font-semibold text-slate-600">
          {label}
        </span>
      </div>
      <div className="h-5 w-px bg-slate-300" />
    </div>
  );
}

export default function LevelsOfManagementPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 px-5 py-10 sm:px-9 sm:py-12 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-800">
              <Layers3 size={15} />
              MANAGEMENT CONCEPTS
            </div>

            <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
              Understanding the{" "}
              <span className="text-blue-700">Levels of Management</span>: Who
              Makes Decisions and Who Gets the Work Done?
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
              Who decides a company's future? Who converts those decisions
              into business plans? And who ensures employees complete their
              everyday work?
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Every organization needs people who provide direction,
              coordinate departments and supervise daily operations.
              Understanding the levels of management explains how these
              responsibilities connect to keep a business running.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#meaning"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800"
              >
                Understand Management Levels
                <ArrowUp size={17} />
              </a>
              <a
                href="#diagram"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
              >
                Explore the Diagram
              </a>
            </div>
          </div>

          {/* HERO ICONIC DIAGRAM */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-xl shadow-blue-100/70 backdrop-blur sm:p-6">

              <div className="mb-5 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  Organizational Hierarchy
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  Three Levels, One Organization
                </p>
              </div>

              <div className="space-y-3">

                <div className="mx-auto w-[65%] rounded-xl border border-purple-200 bg-purple-50 p-3 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                    <Crown size={22} />
                  </div>
                  <p className="mt-2 text-xs font-bold text-purple-950">
                    TOP MANAGEMENT
                  </p>
                  <p className="mt-1 text-[10px] text-purple-700">
                    Vision & Strategy
                  </p>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={19} className="text-purple-500" />
                </div>

                <div className="mx-auto w-[82%] rounded-xl border border-blue-200 bg-blue-50 p-3 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <BriefcaseBusiness size={22} />
                  </div>
                  <p className="mt-2 text-xs font-bold text-blue-950">
                    MIDDLE MANAGEMENT
                  </p>
                  <p className="mt-1 text-[10px] text-blue-700">
                    Planning & Coordination
                  </p>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={19} className="text-blue-500" />
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <UserCog size={22} />
                  </div>
                  <p className="mt-2 text-xs font-bold text-emerald-950">
                    LOWER MANAGEMENT
                  </p>
                  <p className="mt-1 text-[10px] text-emerald-700">
                    Execution & Supervision
                  </p>
                </div>

              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <ArrowDown size={18} className="mx-auto text-blue-600" />
                  <p className="mt-1 text-[10px] font-bold text-slate-700">
                    Decisions Flow Down
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <ArrowUp size={18} className="mx-auto text-emerald-600" />
                  <p className="mt-1 text-[10px] font-bold text-slate-700">
                    Feedback Flows Up
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                Different responsibilities working toward common goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND - HIDDEN ON MOBILE */}
      <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block lg:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <GraduationCap size={21} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="text-sm text-slate-500">
              Explore how management responsibilities are organized.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <a
                key={topic.href}
                href={topic.href}
                className="group flex gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/60"
              >
                <Icon size={19} className="mt-1 shrink-0 text-blue-700" />
                <div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-800">
                    {topic.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {topic.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* MEANING */}
      <section id="meaning" className="scroll-mt-24 py-14">
        <SectionHeading
          eyebrow="01 — UNDERSTANDING THE STRUCTURE"
          title="What Are the Levels of Management?"
          description="A business may have hundreds or thousands of employees, but not everyone is responsible for making the same type of decision."
          icon={Layers3}
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

          <div className="space-y-4 text-sm leading-8 text-slate-700 sm:text-base">
            <p>
              <strong>Levels of Management</strong> refer to the different
              layers of managerial positions in an organization. Each level
              has its own authority, responsibilities and role in achieving
              organizational objectives.
            </p>

            <p>
              Consider a large manufacturing company. Its CEO may decide to
              launch a new product. Department managers may prepare the
              production and marketing plans. Supervisors then organize
              employees and monitor the actual production process.
            </p>

            <p>
              All three groups are involved in management, but their work
              happens at different levels.
            </p>

            <p>
              This division creates a management hierarchy that connects
              long-term business decisions with everyday activities.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
            <h3 className="font-bold text-slate-900">
              Think of It Like Building a House
            </h3>

            <div className="mt-5 space-y-3">

              <div className="rounded-xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <Crown className="text-purple-600" size={22} />
                  <p className="font-bold text-purple-900">
                    Top Management
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Decides what kind of building should be constructed and
                  what the overall objective is.
                </p>
              </div>

              <div className="rounded-xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="text-blue-600" size={22} />
                  <p className="font-bold text-blue-900">
                    Middle Management
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Organizes the architectural plans, budget, materials and
                  different teams.
                </p>
              </div>

              <div className="rounded-xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <UserCog className="text-emerald-600" size={22} />
                  <p className="font-bold text-emerald-900">
                    Lower Management
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Supervises the workers and ensures that construction
                  activities are completed properly.
                </p>
              </div>

            </div>
          </div>
        </div>

        <RealityNote>
          Not every organization has three clearly separated management
          departments. A small business owner may perform all three
          functions. The levels describe management responsibilities, not
          necessarily three separate offices or fixed job titles.
        </RealityNote>
      </section>
<AdSlot />
      {/* MAIN COLORFUL DIAGRAM */}
      <section id="levels" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="02 — SEE THE ORGANIZATIONAL STRUCTURE"
          title="The Three Levels of Management: Visual Hierarchy"
          description="This diagram shows how managerial authority and responsibilities are generally distributed throughout a large organization."
          icon={Network}
        />

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4 shadow-sm sm:p-8">

          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-200">
              <Building2 size={26} />
            </div>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-blue-700">
              Organizational Management Structure
            </p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              From Strategic Leadership To Daily Operations
            </h3>
          </div>

          {/* HIERARCHY */}
          <div className="space-y-1">

            <RoleCard
              number="01"
              title="Top-Level Management"
              subtitle="VISION • STRATEGY • MAJOR DECISIONS"
              people="Board of Directors • CEO • Managing Director"
              icon={Crown}
              color="purple"
            />

            <ArrowConnector label="Policies, Plans & Instructions" />

            <div className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-2 sm:gap-4">
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
                <BriefcaseBusiness size={23} className="mx-auto text-blue-700" />
                <p className="mt-2 text-xs font-bold text-blue-950 sm:text-sm">
                  Finance Manager
                </p>
                <p className="mt-1 text-[10px] text-blue-700">
                  Budget & Finance
                </p>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
                <ChartNoAxesCombined size={23} className="mx-auto text-blue-700" />
                <p className="mt-2 text-xs font-bold text-blue-950 sm:text-sm">
                  Marketing Manager
                </p>
                <p className="mt-1 text-[10px] text-blue-700">
                  Sales & Marketing
                </p>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
                <Factory size={23} className="mx-auto text-blue-700" />
                <p className="mt-2 text-xs font-bold text-blue-950 sm:text-sm">
                  Operations Manager
                </p>
                <p className="mt-1 text-[10px] text-blue-700">
                  Production & Operations
                </p>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
                <Users size={23} className="mx-auto text-blue-700" />
                <p className="mt-2 text-xs font-bold text-blue-950 sm:text-sm">
                  HR Manager
                </p>
                <p className="mt-1 text-[10px] text-blue-700">
                  People & Recruitment
                </p>
              </div>
            </div>

            <ArrowConnector label="Departmental Instructions & Targets" />

            <RoleCard
              number="02"
              title="Middle-Level Management"
              subtitle="PLANNING • DEPARTMENTAL COORDINATION"
              people="Department Managers • Branch Managers • Regional Managers"
              icon={BriefcaseBusiness}
              color="blue"
            />

            <ArrowConnector label="Task Assignments & Daily Guidance" />

            <div className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
              {[
                { name: "Production Supervisor", icon: Factory },
                { name: "Sales Supervisor", icon: TrendingUp },
                { name: "Team Leader", icon: Users },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.name}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center sm:p-4"
                  >
                    <Icon size={23} className="mx-auto text-emerald-700" />
                    <p className="mt-2 text-xs font-bold leading-5 text-emerald-950">
                      {item.name}
                    </p>
                  </div>
                );
              })}
            </div>

            <ArrowConnector label="Supervision & Work Execution" />

            <RoleCard
              number="03"
              title="Lower-Level Management"
              subtitle="EXECUTION • SUPERVISION • DAILY CONTROL"
              people="Supervisors • Foremen • Section Officers • First-Line Managers"
              icon={UserCog}
              color="emerald"
            />

            <div className="mx-auto mt-5 max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
              <div className="flex items-center justify-center gap-2">
                <Users size={21} className="text-slate-700" />
                <p className="font-bold text-slate-900">
                  Operational Employees
                </p>
              </div>
              <p className="mt-1 text-xs leading-6 text-slate-500">
                Workers and staff who perform the organization's actual
                operational activities
              </p>
            </div>
          </div>

          {/* FEEDBACK FLOW */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-center gap-2 text-blue-800">
                <ArrowDown size={20} />
                <p className="font-bold text-sm">Downward Communication</p>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Goals, policies, plans and instructions move from senior
                management toward employees.
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-800">
                <ArrowUp size={20} />
                <p className="font-bold text-sm">Upward Communication</p>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Progress reports, feedback, operational problems and employee
                concerns move toward higher management.
              </p>
            </div>
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-slate-500">
            Simplified illustrative structure. Actual reporting relationships
            vary between organizations.
          </p>
        </div>
      </section>

      {/* TOP MANAGEMENT */}
      <section id="top-management" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="03 — STRATEGIC LEADERSHIP"
          title="Top-Level Management: Deciding the Direction"
          description="Top managers focus on the future of the organization. Their decisions can affect the entire business, its resources, employees and market position."
          icon={Crown}
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">

          <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-100">
              <Crown size={28} />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-purple-700">
              Highest Management Level
            </p>
            <h3 className="mt-2 text-2xl font-bold text-purple-950">
              The Strategic Decision Makers
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              They determine the organization's overall objectives, establish
              policies and provide leadership to the entire business.
            </p>

            <div className="mt-6 rounded-xl border border-purple-100 bg-white p-4">
              <p className="text-xs font-bold uppercase text-purple-700">
                Main Question
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                Where should this business go?
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Typical Positions
            </h3>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <InfoCard icon={UserCheck} title="Chief Executive Officer">
                Leads the organization and oversees its overall strategy and
                performance.
              </InfoCard>

              <InfoCard icon={Building2} title="Managing Director">
                Provides overall leadership and directs major organizational
                decisions, depending on the company's structure.
              </InfoCard>

              <InfoCard icon={Users} title="Board of Directors">
                Provides governance and oversight, and makes or approves
                important decisions according to its authority.
              </InfoCard>

              <InfoCard icon={BriefcaseBusiness} title="President / Senior Executive">
                Leads major business operations or organizational functions,
                depending on the organization.
              </InfoCard>
            </div>
          </div>
        </div>

        <div className="mt-7">
          <h3 className="mb-4 font-bold text-slate-900">
            Major Responsibilities
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Vision & Goals", "Setting long-term organizational objectives.", Target],
              ["Business Strategy", "Deciding how the organization will compete and grow.", Compass],
              ["Major Investments", "Approving important financial and resource commitments.", ChartNoAxesCombined],
              ["Policies", "Establishing organization-wide guidelines.", FileText],
              ["Leadership", "Guiding senior managers and organizational direction.", Users],
              ["Performance Review", "Evaluating overall organizational results.", Gauge],
            ].map(([title, description, Icon]) => (
              <InfoCard key={title} icon={Icon} title={title}>
                {description}
              </InfoCard>
            ))}
          </div>
        </div>

        <RealityNote>
          A CEO does not necessarily make every major decision alone. In
          corporations, the board of directors, shareholders and senior
          leadership may have different decision-making and approval powers.
          The exact structure depends on company law and governance
          arrangements.
        </RealityNote>
      </section>

      {/* MIDDLE MANAGEMENT */}
      <section id="middle-management" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="04 — THE CONNECTING LINK"
          title="Middle-Level Management: Turning Strategy Into Action"
          description="A business strategy is only useful when departments understand what to do, how to do it and which resources are required."
          icon={BriefcaseBusiness}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-8 text-slate-700 sm:text-base">
            <p>
              Middle-level managers work between top management and
              supervisory management. They receive organizational goals from
              senior leadership and convert them into practical departmental
              plans.
            </p>

            <p>
              They coordinate people, budgets, equipment and information
              across their departments. They also monitor progress and
              communicate important issues to top management.
            </p>

            <p>
              Without this connecting layer, senior executives could become
              overwhelmed by operational details, while supervisors might
              struggle to understand the organization's wider objectives.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
            <h3 className="font-bold text-slate-900">
              Example: A Company's Expansion Plan
            </h3>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-purple-200 bg-white p-4">
                <p className="text-xs font-bold uppercase text-purple-700">
                  Top Management
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  Decides to open 20 new branches.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown size={19} className="text-blue-600" />
              </div>

              <div className="rounded-xl border border-blue-200 bg-white p-4">
                <p className="text-xs font-bold uppercase text-blue-700">
                  Middle Management
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Regional managers identify locations, prepare budgets,
                  arrange staffing and coordinate branch operations.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown size={19} className="text-emerald-600" />
              </div>

              <div className="rounded-xl border border-emerald-200 bg-white p-4">
                <p className="text-xs font-bold uppercase text-emerald-700">
                  Lower Management
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Branch supervisors organize employees, manage daily
                  activities and ensure the new branch operates properly.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={ClipboardList} title="Departmental Planning">
            Preparing practical plans to achieve organizational objectives.
          </InfoCard>
          <InfoCard icon={Handshake} title="Coordination">
            Ensuring different teams and departments work together.
          </InfoCard>
          <InfoCard icon={ChartNoAxesCombined} title="Performance Monitoring">
            Checking departmental progress against established targets.
          </InfoCard>
          <InfoCard icon={Users} title="Team Development">
            Guiding supervisors and developing departmental employees.
          </InfoCard>
          <InfoCard icon={MessagesSquare} title="Communication">
            Passing instructions downward and reporting problems upward.
          </InfoCard>
          <InfoCard icon={Settings2} title="Resource Management">
            Managing departmental budgets, staff and equipment.
          </InfoCard>
        </div>

        <RealityNote>
          Middle management is not simply a communication channel. It also
          makes important operational decisions, resolves departmental
          conflicts and adjusts plans when business conditions change.
        </RealityNote>
      </section>
<AdSlot />
      {/* LOWER MANAGEMENT */}
      <section id="lower-management" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="05 — DAILY EXECUTION"
          title="Lower-Level Management: Making Sure Work Gets Done"
          description="This is the management level closest to the employees performing the organization's everyday activities."
          icon={UserCog}
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">

          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-100">
              <UserCog size={28} />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-emerald-700">
              First-Line Management
            </p>

            <h3 className="mt-2 text-2xl font-bold text-emerald-950">
              The People Managing Daily Operations
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              They directly guide employees, assign tasks, solve immediate
              problems and ensure that work is completed according to
              organizational requirements.
            </p>

            <div className="mt-6 rounded-xl bg-white p-4">
              <p className="text-xs font-bold uppercase text-emerald-700">
                Main Question
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                How will today's work get completed?
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Typical Positions
            </h3>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <InfoCard icon={UserCheck} title="Supervisor">
                Directly monitors employees and checks everyday work.
              </InfoCard>

              <InfoCard icon={Users} title="Team Leader">
                Organizes team activities and helps members complete
                assigned responsibilities.
              </InfoCard>

              <InfoCard icon={Factory} title="Foreman">
                Supervises production workers and workshop activities.
              </InfoCard>

              <InfoCard icon={ClipboardList} title="Section Officer">
                Oversees the daily activities of a specific section or unit,
                depending on the organization.
              </InfoCard>
            </div>
          </div>
        </div>

        <div className="mt-7">
          <h3 className="mb-4 font-bold text-slate-900">
            Major Responsibilities
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Task Assignment", "Distributing daily responsibilities among employees.", ListChecks],
              ["Direct Supervision", "Monitoring the work being performed.", EyeIcon],
              ["Quality Control", "Checking whether work meets required standards.", ShieldCheck],
              ["Problem Solving", "Addressing immediate operational difficulties.", Lightbulb],
              ["Employee Guidance", "Helping employees understand their tasks.", GraduationCap],
              ["Daily Reporting", "Communicating progress and problems to managers.", FileText],
            ].map(([title, description, Icon]) => (
              <InfoCard key={title} icon={Icon} title={title}>
                {description}
              </InfoCard>
            ))}
          </div>
        </div>

        <RealityNote>
          Supervisors often deal with real-time challenges that senior
          managers may not see immediately: equipment breakdowns, employee
          absences, customer complaints, safety issues and unexpected delays.
          Their practical decisions can strongly influence daily business
          performance.
        </RealityNote>
      </section>

      {/* COORDINATION */}
      <section id="coordination" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="06 — HOW EVERYTHING CONNECTS"
          title="How Do the Three Levels of Management Work Together?"
          description="Management levels are not independent departments competing with one another. They form a connected system in which decisions, responsibilities and information move between different levels."
          icon={Workflow}
        />

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-5 sm:p-8">

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Example: Launching a New Product
            </p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">
              One Goal, Three Management Responsibilities
            </h3>
          </div>

          <div className="mt-7 space-y-3">

            <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white">
                  <Crown size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold text-purple-700">
                    TOP MANAGEMENT
                  </p>
                  <h4 className="font-bold text-slate-900">
                    Decides the Business Goal
                  </h4>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The CEO approves the launch of a new product to enter a
                growing market and increase the company's revenue.
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowDown size={22} className="text-purple-500" />
            </div>

            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <BriefcaseBusiness size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-700">
                    MIDDLE MANAGEMENT
                  </p>
                  <h4 className="font-bold text-slate-900">
                    Creates the Action Plan
                  </h4>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Product, marketing, finance and operations managers coordinate
                budgets, production schedules, promotion and distribution.
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowDown size={22} className="text-blue-500" />
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <UserCog size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-700">
                    LOWER MANAGEMENT
                  </p>
                  <h4 className="font-bold text-slate-900">
                    Organizes Daily Execution
                  </h4>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Supervisors assign work, guide employees, monitor production
                and report operational issues.
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowDown size={22} className="text-emerald-500" />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <Target size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-300">
                    COMMON OBJECTIVE
                  </p>
                  <h4 className="font-bold">
                    Successful Product Launch
                  </h4>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The combined efforts of all management levels help the
                organization achieve its business objective.
              </p>
            </div>

          </div>

          {/* FEEDBACK */}
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-center gap-2 text-emerald-900">
              <ArrowUpDown size={22} />
              <h4 className="font-bold">
                The Feedback Cycle
              </h4>
            </div>

            <p className="mt-3 text-sm leading-7 text-emerald-950">
              Suppose employees report that a new product's packaging
              equipment is causing delays. The supervisor reports the problem
              to the department manager, who evaluates the issue and may
              request additional resources or changes from senior management.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-emerald-900">
              <span className="rounded-lg bg-white px-3 py-2">Employees</span>
              <ArrowUp size={16} />
              <span className="rounded-lg bg-white px-3 py-2">Supervisors</span>
              <ArrowUp size={16} />
              <span className="rounded-lg bg-white px-3 py-2">Managers</span>
              <ArrowUp size={16} />
              <span className="rounded-lg bg-white px-3 py-2">Leadership</span>
            </div>
          </div>
        </div>

        <RealityNote>
          Communication is not always a simple one-way chain. Modern
          organizations also use direct reporting, cross-functional teams,
          digital dashboards and meetings that allow information to move
          between departments and management levels.
        </RealityNote>
      </section>

      {/* REAL WORLD EXAMPLES */}
      <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="07 — UNDERSTANDING THROUGH BUSINESS"
          title="Real-World Examples of Management Levels"
          description="Let's see how the three levels work in different types of organizations. These are illustrative business situations rather than claims about the exact internal structures of named companies."
          icon={Building2}
        />

        <div className="space-y-5">

          {/* EXAMPLE 1 */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 bg-purple-50 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white">
                <Factory size={23} />
              </div>
              <div>
                <h3 className="font-bold text-purple-950">
                  Example 1: Manufacturing Company
                </h3>
                <p className="text-xs text-purple-700">
                  Production and expansion
                </p>
              </div>
            </div>

            <div className="space-y-3 p-5">
              <div className="rounded-xl border border-purple-100 p-4">
                <p className="text-xs font-bold text-purple-700">
                  TOP MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Decides to increase production capacity by opening another
                  manufacturing facility.
                </p>
              </div>
              <div className="rounded-xl border border-blue-100 p-4">
                <p className="text-xs font-bold text-blue-700">
                  MIDDLE MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Production and finance managers arrange machinery,
                  staffing, budgets and production schedules.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-100 p-4">
                <p className="text-xs font-bold text-emerald-700">
                  LOWER MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Supervisors assign workers to machines, monitor production
                  and check product quality.
                </p>
              </div>
            </div>
          </article>

          {/* EXAMPLE 2 */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 bg-blue-50 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ShoppingCartIcon />
              </div>
              <div>
                <h3 className="font-bold text-blue-950">
                  Example 2: Retail Business
                </h3>
                <p className="text-xs text-blue-700">
                  Opening a new store
                </p>
              </div>
            </div>

            <div className="space-y-3 p-5">
              <div className="rounded-xl border border-purple-100 p-4">
                <p className="text-xs font-bold text-purple-700">
                  TOP MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Approves the opening of new retail stores in selected
                  cities.
                </p>
              </div>
              <div className="rounded-xl border border-blue-100 p-4">
                <p className="text-xs font-bold text-blue-700">
                  MIDDLE MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Regional managers arrange locations, inventory, recruitment
                  and store budgets.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-100 p-4">
                <p className="text-xs font-bold text-emerald-700">
                  LOWER MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Store supervisors organize employees, monitor stock and
                  manage daily customer service.
                </p>
              </div>
            </div>
          </article>

          {/* EXAMPLE 3 */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 bg-emerald-50 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <GraduationCap size={23} />
              </div>
              <div>
                <h3 className="font-bold text-emerald-950">
                  Example 3: Educational Institution
                </h3>
                <p className="text-xs text-emerald-700">
                  Improving educational operations
                </p>
              </div>
            </div>

            <div className="space-y-3 p-5">
              <div className="rounded-xl border border-purple-100 p-4">
                <p className="text-xs font-bold text-purple-700">
                  TOP MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  The principal or institutional leadership establishes
                  academic goals and major institutional policies.
                </p>
              </div>
              <div className="rounded-xl border border-blue-100 p-4">
                <p className="text-xs font-bold text-blue-700">
                  MIDDLE MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Department heads and coordinators organize academic
                  schedules, subject plans and departmental activities.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-100 p-4">
                <p className="text-xs font-bold text-emerald-700">
                  LOWER MANAGEMENT
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Supervisors and relevant coordinators oversee daily
                  activities and operational responsibilities.
                </p>
              </div>
            </div>
          </article>

        </div>
      </section>
<AdSlot />
      {/* COMPARISON */}
      <section id="comparison" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="08 — UNDERSTANDING THE DIFFERENCES"
          title="Difference Between Top, Middle and Lower Management"
          description="The three levels have different responsibilities, but they depend on one another to achieve organizational objectives."
          icon={ChartNoAxesCombined}
        />

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-blue-50 text-slate-900">
              <tr>
                <th className="p-4 font-bold">Basis</th>
                <th className="p-4 font-bold">Top Management</th>
                <th className="p-4 font-bold">Middle Management</th>
                <th className="p-4 font-bold">Lower Management</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-600">
              {[
                ["Position", "Highest", "Intermediate", "Lowest managerial level"],
                ["Main Focus", "Strategy and direction", "Planning and coordination", "Execution and supervision"],
                ["Time Horizon", "Long-term", "Medium-term and departmental", "Short-term and daily"],
                ["Main Role", "Establish objectives", "Translate objectives into plans", "Complete and supervise work"],
                ["Authority", "Organization-wide", "Departmental or regional", "Direct operational supervision"],
                ["Typical Positions", "CEO, MD, Board", "Department and Branch Managers", "Supervisors, Foremen"],
                ["Key Decisions", "Business expansion and policy", "Budgets and departmental plans", "Task allocation and daily operations"],
                ["Communication", "With senior leadership and management", "Both upward and downward", "With employees and middle managers"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={`p-4 leading-6 ${
                        index === 0
                          ? "font-semibold text-slate-800"
                          : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-6 text-slate-500">
          Note: These are general characteristics. Actual authority and job
          responsibilities depend on the organization's size, industry and
          reporting structure.
        </p>
      </section>

      {/* IMPORTANCE */}
      <section className="border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="09 — WHY THIS STRUCTURE MATTERS"
          title="Why Are Different Levels of Management Important?"
          description="Dividing management responsibilities helps organizations coordinate complex activities without placing every decision on a single person."
          icon={Target}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Network} title="Clear Responsibilities">
            Employees and managers understand who is responsible for
            different decisions and activities.
          </InfoCard>

          <InfoCard icon={Workflow} title="Better Coordination">
            Different departments can work toward common organizational
            objectives.
          </InfoCard>

          <InfoCard icon={Clock} title="Faster Operational Decisions">
            Supervisors can resolve many everyday issues without waiting for
            senior leadership.
          </InfoCard>

          <InfoCard icon={ShieldCheck} title="Accountability">
            Different management levels can be evaluated according to their
            assigned responsibilities.
          </InfoCard>

          <InfoCard icon={MessagesSquare} title="Structured Communication">
            Important instructions, reports and feedback have clearer
            communication channels.
          </InfoCard>

          <InfoCard icon={TrendingUp} title="Organizational Growth">
            A suitable management structure makes it easier to coordinate
            expanding operations and teams.
          </InfoCard>
        </div>
      </section>

      {/* MODERN REALITY */}
      <section id="modern" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="10 — THE MODERN WORKPLACE"
          title="Do All Organizations Follow the Same Management Hierarchy?"
          description="The three-level model is useful for understanding management, but real organizations do not always operate like a perfectly arranged pyramid."
          icon={Lightbulb}
        />

        <div className="grid gap-5 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Building2 size={23} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Large Organizations
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Large companies often have several layers of management.
              Decisions may pass through senior executives, regional
              directors, department managers and supervisors before reaching
              operational employees.
            </p>
            <div className="mt-4 rounded-xl bg-blue-50 p-4">
              <p className="text-xs font-bold text-blue-800">
                Typical Reality
              </p>
              <p className="mt-1 text-sm leading-6 text-blue-950">
                More employees, departments and locations generally require
                more coordination and clearly defined responsibilities.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Users size={23} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Small Businesses
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              A small business may have only an owner, a few employees and
              perhaps one supervisor. The owner may make strategic
              decisions, organize departmental activities and directly
              supervise daily work.
            </p>
            <div className="mt-4 rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-bold text-emerald-800">
                Typical Reality
              </p>
              <p className="mt-1 text-sm leading-6 text-emerald-950">
                Different management functions still exist, but the same
                person may perform several of them.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle size={23} className="mt-1 shrink-0 text-amber-700" />
            <div>
              <h3 className="font-bold text-amber-950">
                The Reality of Modern Management
              </h3>
              <p className="mt-2 text-sm leading-7 text-amber-950">
                Digital tools, remote teams, project-based work and
                decentralized decision-making have changed how many
                organizations operate. A supervisor may communicate directly
                with a senior executive, while a project manager may coordinate
                employees from several departments without being their direct
                reporting manager.
              </p>
              <p className="mt-3 text-sm font-semibold leading-7 text-amber-950">
                Management levels are a useful framework, not a rule that
                every organization must follow in exactly the same way.
              </p>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* FAQ */}
      <section id="faqs" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="11 — COMMON QUESTIONS"
          title="Frequently Asked Questions About Levels of Management"
          description="Quick explanations of the most important management concepts."
          icon={CircleHelp}
        />

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details
              key={item.q}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition open:border-blue-200 open:bg-blue-50/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                <span className="flex items-start gap-3">
                  <span className="text-sm font-bold text-blue-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </span>
                <span className="text-xl text-blue-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 border-t border-slate-200 pt-4 pl-8 text-sm leading-7 text-slate-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="border-t border-slate-100 py-14">
        <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 sm:p-9">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Target size={25} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-blue-700">
            The Bigger Picture
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
            Three Levels of Management, One Common Direction
          </h2>

          <div className="mt-5 max-w-3xl space-y-4 text-sm leading-7 text-slate-700">
            <p>
              The levels of management explain how organizations divide
              managerial responsibilities between strategic leadership,
              departmental coordination and everyday supervision.
            </p>

            <p>
              Top management decides where the organization should go.
              Middle management determines how departments can achieve those
              objectives. Lower management ensures that daily activities are
              performed effectively.
            </p>

            <p>
              The real strength of this structure comes from coordination.
              Even the best strategy can fail when it is not communicated
              properly or translated into effective action.
            </p>

            <p className="font-semibold text-blue-900">
              A successful organization does not depend on one management
              level alone. It depends on all levels understanding their
              responsibilities and working toward the same objectives.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#diagram"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Revisit the Hierarchy
              <ArrowUp size={17} />
            </a>

            <span className="text-xs font-medium text-slate-500">
              Knowledge, organized.
            </span>
          </div>
        </div>
      </section>

    </main>
  );
}

function ShoppingCartIcon() {
  return <Boxes size={23} />;
}

function EyeIcon(props) {
  return <Search {...props} />;
}

function ArrowUpDown(props) {
  return <ArrowDownUp {...props} />;
}
