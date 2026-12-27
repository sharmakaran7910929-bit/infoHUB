
import Link from "next/link";
import {Warehouse ,ClipboardCheck,
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  Building2,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Database,
  Factory,
  FileBarChart,
  FileSpreadsheet,
  Gauge,
  HardDrive,
  Info,
  Laptop,
  Lightbulb,
  LockKeyhole,
  Monitor,
  Network,
  Package,
  Settings,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  ShieldCheck,
  Clock,
  Server,
  Store,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Search,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Management Information System (MIS): Meaning, Components, Types & Uses | PriceTag HUB",
  description:
    "Understand Management Information Systems (MIS), their components, types, working process, business applications, benefits and limitations with practical examples.",
};

const learningTopics = [
  { id: "meaning", label: "Meaning And Purpose", icon: Lightbulb },
  { id: "working", label: "How MIS Works", icon: Workflow },
  { id: "components", label: "Main Components", icon: Settings },
  { id: "types", label: "Types Of MIS", icon: Database },
  { id: "business-applications", label: "Business Applications", icon: Building2 },
  { id: "decision-making", label: "Decision-Making", icon: Brain },
  { id: "benefits", label: "Benefits And Importance", icon: TrendingUp },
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
    cyan: "bg-cyan-50 text-cyan-600 border-cyan-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function RealityBox({ children, title = "REALITY CHECK" }) {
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
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={20} />
        </div>
        <span className="text-xs font-bold text-slate-400">
          STEP {number}
        </span>
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

function DataFlow({ icon: Icon, title, description, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
      <div
        className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default function ManagementInformationSystemPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO SECTION */}
      <section className="overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
              <BriefcaseBusiness size={15} />
              BUSINESS AND TECHNOLOGY
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
              Management Information{" "}
              <span className="text-blue-600">System (MIS)</span>
              <span className="mt-3 block text-xl font-bold leading-snug text-slate-700 sm:text-2xl">
                Connecting Business Data With Better Decisions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Every organization generates information through sales,
              purchases, employees, customers, inventory and daily
              operations. But collecting information is not enough.
              Managers need to understand what is happening, identify
              problems and respond at the right time. A Management
              Information System helps transform organizational data into
              useful information for planning, monitoring and decision-making.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <Database className="mr-1.5 inline text-blue-600" size={16} />
                Business Data
              </span>
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <Network className="mr-1.5 inline text-blue-600" size={16} />
                Connected Systems
              </span>
              <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-700">
                <Brain className="mr-1.5 inline text-blue-600" size={16} />
                Better Decisions
              </span>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="hidden lg:block">
            <div className="rounded-3xl border border-blue-200 bg-white/90 p-7 shadow-xl shadow-blue-900/5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Organizational Information Hub
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    One connected view of business activities
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Network size={25} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <ShoppingCart className="mb-2 text-blue-600" size={22} />
                  <p className="font-bold text-slate-900">Sales</p>
                  <p className="mt-1 text-xs text-slate-500">Customer transactions</p>
                </div>
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                  <Package className="mb-2 text-indigo-600" size={22} />
                  <p className="font-bold text-slate-900">Inventory</p>
                  <p className="mt-1 text-xs text-slate-500">Stock and supplies</p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <Users className="mb-2 text-emerald-600" size={22} />
                  <p className="font-bold text-slate-900">Employees</p>
                  <p className="mt-1 text-xs text-slate-500">Workforce information</p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                  <WalletIcon />
                  <p className="font-bold text-slate-900">Finance</p>
                  <p className="mt-1 text-xs text-slate-500">Payments and expenses</p>
                </div>
              </div>

              <div className="flex justify-center py-3">
                <ArrowDown className="text-blue-500" size={23} />
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
                <div className="flex items-center justify-center gap-3">
                  <Database size={28} />
                  <div>
                    <p className="font-bold">Management Information System</p>
                    <p className="mt-1 text-xs text-blue-100">
                      Collect • Process • Organize • Report
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-3">
                <ArrowDown className="text-blue-500" size={23} />
              </div>

              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-emerald-700">
                  <ChartNoAxesCombined size={22} />
                  <p className="font-bold">Management Decisions</p>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Understand performance and respond intelligently
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING GUIDE - DESKTOP ONLY */}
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
                Explore how information moves through an organization and
                becomes useful for business management.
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

          {/* 01 MEANING */}
          <section id="meaning" className="scroll-mt-24">
            <SectionHeading
              eyebrow="01 / Understanding The Concept"
              title="What Is A"
              blue="Management Information System?"
              description="A Management Information System (MIS) is an organized combination of people, processes, data and technology that collects, processes, stores and distributes relevant information to support an organization's operations, management and decision-making."
            />

            <p className="leading-8 text-slate-600">
              Consider a supermarket with several departments. Every day,
              it records thousands of customer purchases, product returns,
              stock movements, supplier deliveries and payments. If these
              records remain scattered across separate registers and
              disconnected files, managers may struggle to understand the
              actual condition of the business.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              An MIS helps bring relevant information together. A store
              manager can review which products are selling quickly,
              which items need replenishment and which departments are
              experiencing unusual activity. Instead of depending only
              on individual observations, management can use organized
              information to understand the situation.
            </p>

            <div className="my-7 grid gap-4 sm:grid-cols-3">
              <InfoCard icon={Database} title="Organize Information" color="blue">
                Bring information from different organizational activities
                into a structured and usable form.
              </InfoCard>
              <InfoCard icon={FileBarChart} title="Support Management" color="indigo">
                Present reports and summaries that help managers monitor
                business activities.
              </InfoCard>
              <InfoCard icon={Target} title="Improve Decisions" color="emerald">
                Help management identify situations that require attention
                and evaluate possible actions.
              </InfoCard>
            </div>

            <RealityBox>
              MIS is not simply another name for a computer system.
              Purchasing computers, installing software or storing files
              does not automatically create an effective MIS. The system
              must provide accurate, relevant and timely information that
              people can actually use.
            </RealityBox>
          </section>
<AdSlot />
          {/* 02 WORKING */}
          <section id="working" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="02 / Information Flow"
              title="How A Management Information System"
              blue="Works"
              description="MIS connects everyday organizational activities with management reporting. Information moves through a series of stages before it becomes useful for taking action."
            />

            <p className="leading-8 text-slate-600">
              Imagine a clothing store selling products through physical
              outlets and an online website. When a customer purchases
              a shirt, the transaction creates information about the
              product, quantity, price and payment. The system processes
              that information and updates relevant business records.
            </p>

            <div className="my-7 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-7">
              <h3 className="font-bold text-slate-900">
                The Information Processing Journey
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                How a customer transaction becomes useful management information.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <DataFlow
                  icon={ShoppingCart}
                  title="Input"
                  description="Sales and transaction records"
                  color="blue"
                />
                <DataFlow
                  icon={Settings}
                  title="Processing"
                  description="Organizing and calculating information"
                  color="indigo"
                />
                <DataFlow
                  icon={Database}
                  title="Storage"
                  description="Maintaining organized business records"
                  color="violet"
                />
                <DataFlow
                  icon={FileBarChart}
                  title="Output"
                  description="Reports and useful summaries"
                  color="emerald"
                />
              </div>

              <div className="mt-5 flex justify-center">
                <ArrowDown size={23} className="text-blue-600" />
              </div>

              <div className="rounded-xl border border-blue-200 bg-white p-5 text-center">
                <ChartNoAxesCombined className="mx-auto mb-2 text-blue-600" size={25} />
                <p className="font-bold text-slate-900">
                  Management Reviews The Information
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Identify stock shortages, sales patterns and operational
                  requirements.
                </p>
              </div>

              <div className="mt-3 flex justify-center">
                <ArrowDown size={23} className="text-blue-600" />
              </div>

              <div className="rounded-xl bg-blue-600 p-4 text-center text-white">
                <p className="font-bold">Management Action</p>
                <p className="mt-1 text-sm text-blue-100">
                  Reorder products, adjust stock levels or investigate
                  unusual sales patterns.
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              Why This Flow Matters
            </h3>
            <p className="mt-3 leading-8 text-slate-600">
              Without an organized information flow, different departments
              may work with outdated or inconsistent figures. A purchasing
              manager may believe stock is available while the sales team
              has already sold the remaining units. Connecting records
              reduces this information gap and supports better coordination.
            </p>

            <RealityBox>
              Information does not become useful merely because software
              processes it. If employees enter incorrect quantities,
              duplicate transactions or outdated records, the reports
              can also become misleading. Input quality matters throughout
              the entire process.
            </RealityBox>
          </section>

          {/* 03 COMPONENTS */}
          <section id="components" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="03 / System Structure"
              title="Main Components Of"
              blue="MIS"
              description="A working MIS depends on several connected elements. Technology provides the infrastructure, but people and business processes determine how effectively information is collected and used."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InfoCard icon={HardDrive} title="Hardware" color="blue">
                Physical devices such as computers, servers, scanners,
                networking equipment and storage devices that support
                information processing.
              </InfoCard>
              <InfoCard icon={Cloud} title="Software" color="indigo">
                Applications and programs that record transactions,
                organize information, generate reports and support
                organizational activities.
              </InfoCard>
              <InfoCard icon={Database} title="Data" color="emerald">
                Business records such as customer details, sales,
                inventory quantities, employee information and
                financial transactions.
              </InfoCard>
              <InfoCard icon={Network} title="Networks" color="cyan">
                Communication infrastructure that allows different
                devices, departments and locations to exchange
                information.
              </InfoCard>
              <InfoCard icon={Users} title="People" color="violet">
                Employees, managers, IT professionals and other users
                who enter, maintain, analyze and act upon information.
              </InfoCard>
              <InfoCard icon={Workflow} title="Procedures" color="amber">
                Defined instructions and business rules governing how
                information is collected, verified, accessed and used.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-1 shrink-0 text-blue-600" size={21} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Understanding Their Relationship
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Consider an employee using inventory software on a
                    computer. The hardware runs the application, the
                    software processes stock information, the database
                    maintains records, the network connects the system
                    with other departments, and established procedures
                    guide the employee's actions. Together, these elements
                    make the information system useful.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 04 TYPES */}
          <section id="types" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="04 / Different Information Systems"
              title="Types Of Management Information"
              blue="Systems"
              description="Organizations use different information systems depending on the work being performed and the level of management that needs information."
            />

            <p className="leading-8 text-slate-600">
              MIS is often discussed alongside several related information
              systems. These systems are connected, but they do not all
              perform the same job. Some handle everyday transactions,
              while others support analysis, specialized functions or
              higher-level decisions.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-blue-600">
                    <Database size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      1. Transaction Processing System (TPS)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Records routine daily transactions such as sales,
                      payments, purchases, deposits and employee attendance.
                      It provides much of the raw information used by other
                      business systems.
                    </p>
                    <p className="mt-2 text-sm text-blue-700">
                      Example: A supermarket billing system recording
                      customer purchases and updating inventory.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-indigo-600">
                    <FileBarChart size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      2. Management Reporting System
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Converts organizational records into structured
                      summaries and reports that help managers monitor
                      routine performance and identify areas requiring
                      attention.
                    </p>
                    <p className="mt-2 text-sm text-indigo-700">
                      Example: A monthly report showing sales performance
                      across different store locations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-emerald-600">
                    <Brain size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      3. Decision Support System (DSS)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Helps managers examine alternatives, compare possible
                      outcomes and analyze problems that may not have a
                      single routine solution.
                    </p>
                    <p className="mt-2 text-sm text-emerald-700">
                      Example: Evaluating different pricing strategies
                      using expected demand and cost information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-violet-600">
                    <Monitor size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      4. Executive Information System (EIS/ESS)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Presents summarized strategic information for senior
                      executives. It may combine financial results,
                      performance indicators, market trends and other
                      important organizational information.
                    </p>
                    <p className="mt-2 text-sm text-violet-700">
                      Example: A leadership dashboard displaying revenue
                      trends, profitability and regional performance.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-amber-600">
                    <BriefcaseBusiness size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      5. Enterprise Resource Planning (ERP)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Integrates important business functions such as
                      finance, procurement, inventory, production and
                      human resources through connected enterprise
                      applications and shared information.
                    </p>
                    <p className="mt-2 text-sm text-amber-700">
                      Example: A manufacturer using one integrated
                      platform to coordinate purchasing, production,
                      stock and financial records.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <RealityBox>
              These categories are related, not necessarily separate
              software products. A modern ERP platform may include
              transaction processing, management reports and analytical
              features. Organizations often combine several systems
              rather than choosing only one.
            </RealityBox>
          </section>
<AdSlot />
          {/* 05 APPLICATIONS */}
          <section id="business-applications" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="05 / Practical Business Use"
              title="Applications Of MIS In"
              blue="Different Business Functions"
              description="An information system becomes valuable when it solves real coordination and information problems across departments."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={ShoppingCart} title="Retail And Sales" color="blue">
                Tracks customer transactions, sales patterns, inventory
                availability and store performance. Managers can identify
                fast-moving products and coordinate replenishment.
              </InfoCard>
              <InfoCard icon={Factory} title="Manufacturing" color="indigo">
                Connects production schedules, material requirements,
                machine utilization and quality records. It helps
                managers identify operational delays.
              </InfoCard>
              <InfoCard icon={WalletIcon} title="Banking And Finance" color="emerald">
                Supports transaction records, account information,
                financial reporting and monitoring of operational
                activities, subject to appropriate controls.
              </InfoCard>
              <InfoCard icon={Users} title="Human Resources" color="violet">
                Organizes employee records, attendance, payroll,
                recruitment information and workforce reporting.
              </InfoCard>
              <InfoCard icon={Package} title="Supply Chain" color="amber">
                Helps coordinate supplier information, purchase orders,
                deliveries, stock levels and distribution activities.
              </InfoCard>
              <InfoCard icon={Cloud} title="Service Organizations" color="cyan">
                Maintains customer records, service requests, appointments
                and operational reports to improve coordination and
                service delivery.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
              <h3 className="font-bold text-slate-900">
                Example: A Manufacturing Company
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Imagine a factory receiving a large customer order. The
                sales department records the order, inventory information
                reveals whether materials are available, procurement
                checks supplier requirements, production plans capacity,
                and finance evaluates the expected costs. Connected
                information allows departments to coordinate their work
                rather than operating with disconnected records.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-xs font-bold text-slate-700">
                {["Sales", "Inventory", "Procurement", "Production", "Finance"].map(
                  (item, index) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="rounded-lg border border-blue-100 bg-white px-3 py-2">
                        {item}
                      </span>
                      {index !== 4 && (
                        <ArrowRight size={15} className="text-blue-500" />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* 06 DECISION MAKING */}
          <section id="decision-making" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="06 / Turning Information Into Action"
              title="How MIS Supports"
              blue="Managerial Decision-Making"
              description="Managers need different information for different situations. MIS helps organize that information so decisions can be based on business conditions rather than assumptions alone."
            />

            <p className="leading-8 text-slate-600">
              Consider a retail chain whose sales have declined in one
              city. Without reliable information, management might
              immediately reduce prices or increase advertising.
              However, the actual reason could be stock shortages,
              delayed deliveries, a change in customer preferences or
              stronger competition.
            </p>

            <div className="my-6 grid gap-4 sm:grid-cols-3">
              <InfoCard icon={ClipboardList} title="Operational Decisions" color="blue">
                Routine decisions concerning daily activities, such as
                stock replenishment, staff schedules and order processing.
              </InfoCard>
              <InfoCard icon={BarChart3} title="Tactical Decisions" color="indigo">
                Medium-term decisions involving budgets, departmental
                targets, resource allocation and operational improvements.
              </InfoCard>
              <InfoCard icon={Target} title="Strategic Decisions" color="emerald">
                Long-term decisions involving expansion, market entry,
                major investments and organizational direction.
              </InfoCard>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              A Practical Decision Scenario
            </h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-2">
                  <Search className="text-blue-300" size={22} />
                  <h3 className="font-bold">Problem: Sales Are Declining</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Management needs to identify the reason before deciding
                  what action to take.
                </p>
              </div>

              <div className="space-y-0 divide-y divide-slate-100">
                {[
                  {
                    n: "01",
                    title: "Examine Sales Information",
                    text: "Compare sales across locations, products and different periods.",
                  },
                  {
                    n: "02",
                    title: "Check Operational Records",
                    text: "Review stock availability, delivery performance and customer returns.",
                  },
                  {
                    n: "03",
                    title: "Identify Possible Causes",
                    text: "Determine whether the decline relates to supply, pricing, service or demand.",
                  },
                  {
                    n: "04",
                    title: "Select An Appropriate Response",
                    text: "Adjust inventory, improve service or evaluate pricing based on the findings.",
                  },
                ].map((item) => (
                  <div key={item.n} className="flex gap-4 p-4 sm:p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                      {item.n}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <RealityBox>
              MIS provides information, not automatic business wisdom.
              A manager must still interpret the situation, consider
              external conditions, evaluate risks and take responsibility
              for the final decision. A dashboard cannot replace sound
              judgment.
            </RealityBox>
          </section>

          {/* 07 BENEFITS */}
          <section id="benefits" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="07 / Organizational Value"
              title="Benefits And Importance Of"
              blue="Management Information Systems"
              description="A well-designed MIS can improve the way an organization handles information, coordinates departments and monitors business activities."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Clock} title="Timely Information" color="blue">
                Gives managers access to relevant information without
                depending entirely on manual collection from separate
                departments.
              </InfoCard>
              <InfoCard icon={Network} title="Better Coordination" color="indigo">
                Helps departments share consistent information and
                coordinate activities across the organization.
              </InfoCard>
              <InfoCard icon={Gauge} title="Performance Monitoring" color="emerald">
                Makes it easier to review targets, compare performance
                and identify unusual changes in business activities.
              </InfoCard>
              <InfoCard icon={TrendingDown} title="Reduced Information Gaps" color="amber">
                Reduces the need for repeated manual reporting and helps
                minimize confusion caused by disconnected records.
              </InfoCard>
              <InfoCard icon={Target} title="Improved Planning" color="violet">
                Gives managers a clearer view of available resources,
                operational requirements and historical trends.
              </InfoCard>
              <InfoCard icon={ShieldCheck} title="Greater Accountability" color="cyan">
                Properly designed records and access controls can help
                establish responsibility and support organizational
                monitoring.
              </InfoCard>
            </div>

            <RealityBox>
              Benefits depend on implementation quality. An expensive
              system with poor employee adoption, unreliable data or
              complicated workflows may create more work instead of
              improving efficiency. Technology investment alone does
              not guarantee better management.
            </RealityBox>
          </section>
<AdSlot />
          {/* 08 LIMITATIONS */}
          <section id="limitations" className="mt-16 scroll-mt-24">
            <SectionHeading
              eyebrow="08 / Practical Challenges"
              title="Limitations And Challenges Of"
              blue="MIS"
              description="Organizations must understand the risks and practical difficulties involved in implementing and maintaining information systems."
            />

            <div className="space-y-4">
              {[
                {
                  icon: Database,
                  title: "Incorrect Or Incomplete Data",
                  text: "If employees enter inaccurate information or important records are missing, reports may present a misleading picture of business performance.",
                },
                {
                  icon: LockKeyhole,
                  title: "Data Security And Privacy",
                  text: "Business information may contain customer details, employee records and financial information. Unauthorized access, data leaks and cyberattacks can create serious consequences.",
                },
                {
                  icon: WalletIcon,
                  title: "Implementation And Maintenance Costs",
                  text: "Software, infrastructure, integration, training, technical support and upgrades can require substantial financial investment.",
                },
                {
                  icon: Users,
                  title: "Employee Resistance",
                  text: "Employees may struggle with unfamiliar systems, additional data-entry requirements or changes to established working practices.",
                },
                {
                  icon: Server,
                  title: "Technical Failures",
                  text: "Network interruptions, server problems, software bugs and system downtime can affect access to important business information.",
                },
                {
                  icon: Brain,
                  title: "Overdependence On Reports",
                  text: "Managers may focus too heavily on numerical indicators and overlook customer experience, employee concerns, market changes and other important factors.",
                },
                {
                  icon: Settings,
                  title: "Integration Difficulties",
                  text: "Connecting older systems, different software platforms and separate departments can be complicated and may require additional resources.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-xl border border-slate-200 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Icon size={20} />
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
                );
              })}
            </div>
          </section>

          
{/* FINAL VISUALIZATION */}
<section className="mt-16">
  <div className="mb-5">
    <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
      PUTTING IT INTO PRACTICE
    </p>
    <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
      How A Retail Manager Uses MIS To Solve Daily Problems
    </h2>
    <p className="mt-3 max-w-3xl leading-7 text-slate-600">
      Imagine you manage a retail store. Different operational problems
      occur throughout the day. Instead of making assumptions, you use
      information from the Management Information System to identify
      the cause and take corrective action.
    </p>
  </div>

  <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white sm:p-8">
    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs font-bold tracking-widest text-blue-300">
          RETAIL MANAGER'S ACTION PLAN
        </p>
        <h3 className="mt-2 text-xl font-bold sm:text-2xl">
          Identify The Problem. Take The Right Action.
        </h3>
      </div>
      <div className="rounded-xl bg-white/10 p-3 text-blue-200">
        <Store size={27} />
      </div>
    </div>

    <div className="space-y-4">
      {/* Situation 1 */}
      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-400/15 p-3 text-amber-300">
            <Package size={23} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Situation 01 · Product Shortage
            </p>
            <h4 className="mt-1 font-bold text-white">
              Products Are Running Out Quickly
            </h4>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Sales reports show that customer demand is higher than
              the available stock, and current inventory may not last
              until the next replenishment.
            </p>
            <div className="mt-3 rounded-xl bg-emerald-400/10 p-3">
              <p className="text-sm font-bold text-emerald-300">
                Manager's Action
              </p>
              <p className="mt-1 text-sm leading-6 text-white">
                Coordinate with the production or purchasing team,
                share demand information and arrange timely replenishment
                to maintain product availability.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Situation 2 */}
      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-sky-400/15 p-3 text-sky-300">
            <Warehouse size={23} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Situation 02 · Shelf Availability
            </p>
            <h4 className="mt-1 font-bold text-white">
              Products Are In The Godown, But Missing From Shelves
            </h4>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Inventory records confirm that products are available
              in the warehouse, but customers cannot find them in
              the display area.
            </p>
            <div className="mt-3 rounded-xl bg-emerald-400/10 p-3">
              <p className="text-sm font-bold text-emerald-300">
                Manager's Action
              </p>
              <p className="mt-1 text-sm leading-6 text-white">
                Instruct store staff to transfer products from the
                godown to the shelves, assign responsibility for
                shelf replenishment and verify product display.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Situation 3 */}
      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-rose-400/15 p-3 text-rose-300">
            <TrendingDown size={23} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-300">
              Situation 03 · Declining Sales
            </p>
            <h4 className="mt-1 font-bold text-white">
              A Product's Sales Suddenly Decline
            </h4>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Sales reports reveal that a previously popular product
              is selling less than expected, despite sufficient stock.
            </p>
            <div className="mt-3 rounded-xl bg-emerald-400/10 p-3">
              <p className="text-sm font-bold text-emerald-300">
                Manager's Action
              </p>
              <p className="mt-1 text-sm leading-6 text-white">
                Review pricing, customer feedback and competitor
                activity. Discuss the findings with the sales team
                and adjust the product's promotion or pricing where
                justified.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Situation 4 */}
      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-purple-400/15 p-3 text-purple-300">
            <ClipboardCheck size={23} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Situation 04 · Inventory Mismatch
            </p>
            <h4 className="mt-1 font-bold text-white">
              System Stock Does Not Match Physical Stock
            </h4>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              The MIS shows 100 units available, but a physical
              stock check finds only 82 units.
            </p>
            <div className="mt-3 rounded-xl bg-emerald-400/10 p-3">
              <p className="text-sm font-bold text-emerald-300">
                Manager's Action
              </p>
              <p className="mt-1 text-sm leading-6 text-white">
                Arrange a stock verification, investigate missing
                or unrecorded transactions, correct inventory
                records after verification and strengthen stock controls.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="my-6 flex justify-center">
      <ArrowDown className="text-blue-300" size={25} />
    </div>

    <div className="rounded-2xl border border-blue-300/30 bg-blue-500/15 p-5">
      <div className="flex items-center gap-2">
        <Database className="text-blue-200" size={23} />
        <p className="font-bold text-white">
          Where Does MIS Help?
        </p>
      </div>
      <p className="mt-3 text-sm leading-6 text-blue-100">
        It brings together sales reports, inventory records,
        purchase information and operational updates, helping
        the manager understand what is happening and coordinate
        the appropriate response.
      </p>
    </div>

    <div className="mt-5 rounded-xl bg-emerald-400/15 p-5 text-center">
      <CheckCircle2 className="mx-auto mb-2 text-emerald-300" size={26} />
      <p className="font-bold text-white">
        Better Information. Practical Management Decisions.
      </p>
      <p className="mt-2 text-sm leading-6 text-blue-100">
        MIS does not manage the store on its own. It gives the
        manager the information needed to take timely,
        informed and effective action.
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
              A Management Information System helps an organization
              convert scattered operational records into structured
              information that supports coordination, monitoring and
              decision-making. Its importance is not limited to computers
              or software. Its real value comes from connecting people,
              processes, data and technology to help an organization
              understand its activities and respond more effectively.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}

function WalletIcon() {
  return <BriefcaseBusiness className="mb-2 text-amber-600" size={22} />;
}
