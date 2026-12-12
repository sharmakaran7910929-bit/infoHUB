
import {
  Users, Handshake, Building2, ShieldCheck, Wallet, FileText,
  BriefcaseBusiness, Scale, UserRound, Landmark, BadgeCheck,
  ChartNoAxesCombined, ArrowRight, CheckCircle2, AlertTriangle,
  XCircle, Lightbulb, Target, Settings, ClipboardCheck, Receipt,
  Calculator, Coins, Network, Gavel, RefreshCw, CalendarDays,
  MessagesSquare, Banknote, FileCheck, UserCheck, LockKeyhole,
  TrendingUp, BookOpen, ChevronRight, CircleDollarSign,
  ShieldAlert, Fingerprint, FileSpreadsheet, UserPlus,
  PieChart, Search, Info, Clock, CircleCheck, UserCog,
  Briefcase, CircleHelp, HandCoins, Scale3D, Building,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";




export  function LLPLoanLiability() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 text-left text-slate-800">

      {/* Heading */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-blue-700">
          Understanding LLP Liability
        </span>
        <h2 className="text-2xl font-bold text-slate-900">
          What If An LLP Cannot Repay A ₹10 Lakh Loan?
        </h2>
        <p className="text-slate-600">
          Suppose an LLP suffers business losses, becomes unable to repay
          its loan, and does not have enough assets to cover the outstanding
          amount.
        </p>
      </div>

      {/* Example */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 space-y-4">
        <div className="flex items-center gap-3">
          <Building2 className="h-8 w-8 text-blue-700" />
          <div>
            <h3 className="font-semibold text-slate-900">
              Example: Business Loan Default
            </h3>
            <p className="text-sm text-slate-600">
              The LLP is unable to repay its lender.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white p-4 border border-slate-100">
            <p className="text-sm text-slate-500">Outstanding Loan</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              ₹10 Lakh
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 border border-slate-100">
            <p className="text-sm text-slate-500">LLP Assets Available</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              ₹2 Lakh
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-green-700 font-medium">
              Assets available: ₹2 lakh
            </span>
            <span className="text-red-600 font-medium">
              Shortfall: ₹8 lakh
            </span>
          </div>
          <div className="flex h-3 overflow-hidden rounded-full bg-red-100">
            <div className="w-1/5 bg-green-600" />
            <div className="w-4/5 bg-red-400" />
          </div>
          <p className="text-xs text-slate-500">
            Illustrative figures. Actual recovery depends on asset values,
            security interests and creditor priorities.
          </p>
        </div>
      </div>

      {/* What happens */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">
          What Happens Next?
        </h3>

        <div className="space-y-3">
          {[
            {
              icon: Landmark,
              title: "The lender takes legal action",
              desc: "The bank can demand repayment and pursue applicable recovery or insolvency proceedings against the LLP.",
            },
            {
              icon: Wallet,
              title: "LLP assets are used",
              desc: "Available LLP assets may be realised and distributed to creditors according to the applicable legal process.",
            },
            {
              icon: ShieldCheck,
              title: "Partners are generally protected",
              desc: "If the assets are insufficient, partners are not automatically required to pay the remaining debt from their personal wealth.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <Icon size={21} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main answer */}
      <div className="rounded-2xl border border-green-200 bg-green-50 p-5 space-y-3">
        <div className="flex items-center gap-2 text-green-800">
          <CheckCircle2 size={22} />
          <h3 className="font-semibold">
            Who Bears The Remaining ₹8 Lakh?
          </h3>
        </div>
        <p className="text-sm leading-6 text-slate-700">
          If the LLP has no more assets to pay its creditors, and there is
          no separate legal basis to recover the money from a partner,
          the lender may ultimately have to bear the unrecovered loss.
          The unpaid amount does not automatically become the partners'
          personal debt.
        </p>
      </div>

      {/* Exceptions */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-3">
        <div className="flex items-center gap-2 text-amber-800">
          <AlertTriangle size={21} />
          <h3 className="font-semibold">
            When Can Partners Become Personally Liable?
          </h3>
        </div>

        <ul className="space-y-2 text-sm leading-6 text-slate-700">
          <li>• A partner personally guarantees the LLP loan.</li>
          <li>• A partner commits fraud or knowingly participates in fraudulent conduct.</li>
          <li>• A partner is liable for their own wrongful act or omission.</li>
        </ul>

        <p className="text-xs text-slate-600">
          Personal liability depends on the facts, applicable law and
          the terms of any guarantee.
        </p>
      </div>

      {/* Final takeaway */}
      <div className="rounded-xl bg-slate-900 p-5 text-white">
        <h3 className="font-semibold text-lg">
          The Key Principle
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          An LLP is responsible for its own business debts. Partners do
          not automatically lose their personal savings, homes or other
          assets just because the LLP business fails.
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-blue-300">
          LLP Debt ≠ Automatically Personal Debt
          <ArrowRight size={17} />
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        Based on the general principles under Sections 27, 28 and 30 of
        the Limited Liability Partnership Act, 2008 (India). This is a
        simplified explanation, not legal advice. Stopping business
        operations does not itself close an LLP or cancel its debts.
      </p>

    </section>
  );
}

export const metadata = {
  title:
    "Limited Liability Partnership (LLP) in India | Meaning, Management, Liability, Registration & Tax",
  description:
    "Understand how an LLP works in India, who manages it, whether paid management is needed, partner liability, business loans, registration, compliance and taxation.",
};

const guide = [
  { id: "meaning", title: "What Is An LLP?", icon: Building2 },
  { id: "management", title: "Who Manages An LLP?", icon: UserCog },
  { id: "partners", title: "Partners & Designated Partners", icon: Users },
  { id: "contribution", title: "Capital & Profit Sharing", icon: Coins },
  { id: "agreement", title: "LLP Agreement", icon: FileText },
  { id: "liability", title: "What If The LLP Cannot Pay?", icon: ShieldCheck },
  { id: "incorporation", title: "How To Register An LLP", icon: ClipboardCheck },
  { id: "compliance", title: "Annual Compliance", icon: CalendarDays },
  { id: "taxation", title: "LLP Taxation", icon: Calculator },
  { id: "comparison", title: "LLP Vs Other Structures", icon: Scale },
  { id: "advantages", title: "Advantages & Disadvantages", icon: ChartNoAxesCombined },
  { id: "decision", title: "Should You Choose An LLP?", icon: Target },
  { id: "visualization", title: "See The Structure In Practice", icon: Lightbulb },
];

function SectionHeading({ eyebrow, title, highlight, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
        {title} {highlight && <span className="text-blue-600">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    rose: "bg-rose-100 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={21} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function RealityNote({ title = "Reality Check", children }) {
  return (
    <div className="my-7 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
      <div className="flex items-center gap-2 text-amber-800">
        <Lightbulb size={19} />
        <h3 className="font-bold">{title}</h3>
      </div>
      <div className="mt-2 text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function ExampleBox({ title, children }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
      <div className="mb-2 flex items-center gap-2 text-blue-700">
        <BriefcaseBusiness size={19} />
        <h3 className="font-bold">{title}</h3>
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function ProcessStep({ number, title, description, icon: Icon, last = false }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
          <Icon size={21} />
        </div>
        {!last && <div className="mt-2 min-h-8 w-px flex-1 bg-blue-200" />}
      </div>
      <div className="pb-5">
        <p className="text-xs font-bold text-blue-600">STEP {number}</p>
        <h3 className="mt-1 font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

function Bullet({ children, color = "blue" }) {
  const colors = {
    blue: "text-blue-600",
    green: "text-emerald-600",
    violet: "text-violet-600",
    rose: "text-rose-600",
    amber: "text-amber-600",
  };

  return (
    <li className="flex gap-2 text-sm leading-6 text-slate-700">
      <CheckCircle2 className={`mt-0.5 shrink-0 ${colors[color]}`} size={17} />
      <span>{children}</span>
    </li>
  );
}

export default function LLPBusinessPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 px-5 py-9 sm:px-9 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Building2 size={15} />
                BUSINESS STRUCTURE IN INDIA
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Limited Liability{" "}
                <span className="text-blue-600">Partnership</span>
                <span className="mt-2 block text-xl font-bold text-slate-700 sm:text-2xl">
                  Shared Ownership. Separate Legal Identity. Defined Responsibility.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600 sm:text-base">
                An LLP allows two or more partners to run a business through
                a separate legal entity. The partners can manage the business
                themselves, decide how profits are shared and generally
                receive protection from the LLP&apos;s debts. That protection
                has important legal limits.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Separate Legal Entity",
                  "Partner-Managed",
                  "Limited Liability",
                  "LLP Agreement",
                  "Perpetual Succession",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-100 bg-white/95 p-5 shadow-lg shadow-blue-900/5">
                <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                  How An LLP Is Structured
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-center">
                    <UserRound className="mx-auto text-blue-700" size={27} />
                    <p className="mt-2 text-sm font-bold text-slate-900">Partner A</p>
                    <p className="mt-1 text-xs text-slate-500">Capital / Skills</p>
                  </div>
                  <div className="rounded-xl bg-violet-50 p-3 text-center">
                    <UserRound className="mx-auto text-violet-700" size={27} />
                    <p className="mt-2 text-sm font-bold text-slate-900">Partner B</p>
                    <p className="mt-1 text-xs text-slate-500">Capital / Skills</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="h-7 w-px bg-blue-300" />
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center">
                  <FileText className="mx-auto text-blue-700" size={22} />
                  <p className="mt-1 text-sm font-bold text-blue-900">LLP Agreement</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Defines rights, duties and management
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="h-7 w-px bg-blue-300" />
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center text-white shadow-md">
                  <Building2 className="mx-auto mb-2" size={28} />
                  <p className="font-bold">LLP Legal Entity</p>
                  <p className="mt-1 text-xs text-blue-100">
                    Owns assets and owes business obligations
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-center">
                    <ShieldCheck className="mx-auto text-emerald-600" size={21} />
                    <p className="mt-1 text-xs font-bold text-emerald-900">Limited Liability</p>
                    <p className="mt-1 text-[10px] text-emerald-700">
                      Subject to exceptions
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50 p-3 text-center">
                    <UserCog className="mx-auto text-amber-600" size={21} />
                    <p className="mt-1 text-xs font-bold text-amber-900">Partner Managed</p>
                    <p className="mt-1 text-[10px] text-amber-700">
                      As agreed by partners
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <BookOpen size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-950">
                What You Will <span className="text-blue-600">Understand</span>
              </h2>
              <p className="text-xs text-slate-500">
                Follow the practical questions founders should understand
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3">
            {guide.map(({ id, title, icon: Icon }, index) => (
              <a
                key={id}
                href={`#${id}`}
                className="group flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-blue-50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700">
                  <Icon size={16} />
                </span>
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-700">
                  {String(index + 1).padStart(2, "0")}. {title}
                </span>
                <ChevronRight className="ml-auto text-slate-300 group-hover:text-blue-600" size={16} />
              </a>
            ))}
          </div>
        </section>

        {/* MEANING */}
        <section className="mt-12">
          <SectionHeading
            eyebrow="Understand The Foundation"
            title="What Is A"
            highlight="Limited Liability Partnership?"
            id="meaning"
            description="An LLP is a partnership formed and registered under the Limited Liability Partnership Act, 2008. It combines a separate legal identity with a flexible, agreement-based way for partners to run a business."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4 text-[15px] leading-7 text-slate-600">
              <p>
                Imagine two architects who want to open a design consultancy.
                One handles client projects while the other manages finance
                and administration. They want to work together, share profits
                and operate under a business name.
              </p>
              <p>
                They incorporate an LLP. After registration, the LLP becomes
                a legal person separate from its partners. The LLP can own
                property, open a bank account, enter contracts, employ people,
                borrow money and conduct business in its own name.
              </p>
              <p>
                The partners are the people behind the business, but the LLP
                is the legal entity that carries on the business. The partners&apos;
                rights and responsibilities are mainly set out in the LLP
                agreement and the applicable law.
              </p>

              <div className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-4">
                <p className="font-bold text-slate-900">The Core Idea</p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  The partners run and own interests in the LLP, while the LLP
                  itself has its own legal identity, assets, contracts and debts.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="mb-4 font-bold text-slate-900">
                Four Important Characteristics
              </h3>
              <div className="space-y-3">
                {[
                  {
                    icon: Building2,
                    title: "Separate Legal Entity",
                    desc: "The LLP exists independently of its partners.",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Limited Liability",
                    desc: "A partner is not personally liable for LLP obligations merely because they are a partner.",
                    color: "bg-emerald-100 text-emerald-700",
                  },
                  {
                    icon: RefreshCw,
                    title: "Perpetual Succession",
                    desc: "A change in partners does not automatically end the LLP.",
                    color: "bg-violet-100 text-violet-700",
                  },
                  {
                    icon: FileText,
                    title: "Agreement-Based Management",
                    desc: "Partners can define internal roles, decision-making and profit sharing.",
                    color: "bg-amber-100 text-amber-700",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3 rounded-xl bg-white p-3.5">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <item.icon size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <RealityNote>
            An LLP is not created merely by using the words "LLP" in a business
            name. It must be incorporated under the LLP Act. The Act gives it
            its separate legal identity.
          </RealityNote>
        </section>
<AdSlot />
        {/* MANAGEMENT */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="A Practical Question For Founders"
            title="Who Actually"
            highlight="Runs An LLP?"
            id="management"
            description="An LLP does not automatically come with a CEO, manager or professional management team. Its partners can manage the business themselves, with responsibilities arranged through the LLP agreement."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Partners Can Manage The Business
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Partners may handle customers, operations, sales, finance,
                hiring and everyday decisions themselves. The LLP agreement
                can specify who is responsible for each function and which
                decisions require approval from other partners.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A small LLP can therefore begin with its partners doing most
                of the work instead of immediately hiring a management team.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <BriefcaseBusiness size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Hiring Managers Is A Business Choice
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                As the business grows, the LLP may hire employees, an
                accountant, an operations manager or other professionals.
                These people can handle delegated work without necessarily
                becoming partners.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Hiring a manager does not transfer every legal responsibility
                away from the partners or designated partners. The LLP must
                still meet its statutory obligations.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              Example: Two Partners Running A Small Consultancy
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              They decide not to hire a full-time manager at the beginning.
              Instead, they divide the work between themselves:
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="flex items-center gap-2">
                  <UserRound className="text-blue-700" size={21} />
                  <p className="font-bold text-slate-900">Partner A</p>
                </div>
                <ul className="mt-3 space-y-2">
                  <Bullet>Handles clients and sales.</Bullet>
                  <Bullet>Manages project delivery.</Bullet>
                  <Bullet>Coordinates employees and suppliers.</Bullet>
                </ul>
              </div>

              <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
                <div className="flex items-center gap-2">
                  <UserRound className="text-violet-700" size={21} />
                  <p className="font-bold text-slate-900">Partner B</p>
                </div>
                <ul className="mt-3 space-y-2">
                  <Bullet>Handles accounts and budgets.</Bullet>
                  <Bullet>Manages administration.</Bullet>
                  <Bullet>Coordinates statutory filings with professionals.</Bullet>
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-sm leading-6 text-slate-700">
                Both partners may approve major decisions such as taking a
                large loan, admitting a new partner or changing the business
                direction. They can hire a qualified accountant when needed
                rather than employ a full management team from day one.
              </p>
            </div>
          </div>

          <RealityNote title="Does The Law Require A Paid Management Team?">
            No general rule requires an LLP to hire a paid CEO or a separate
            professional management team simply because it is an LLP. Partners
            can manage it. However, statutory filings, accounting, audit and
            other applicable legal requirements still have to be fulfilled.
            Designated partner duties also remain important.
          </RealityNote>
        </section>

        {/* PARTNERS */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="People Behind The Business"
            title="Partners And"
            highlight="Designated Partners"
            id="partners"
            description="Every LLP needs partners. It must also have at least two individual designated partners, who carry specific responsibilities under the LLP Act."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Partner</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A partner is a person or eligible body corporate that joins
                the LLP as a partner. A partner may contribute money,
                property, services, skills or another agreed form of value.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>Participates according to the LLP agreement.</Bullet>
                <Bullet>May take part in business management.</Bullet>
                <Bullet>Receives profit-sharing and other agreed rights.</Bullet>
                <Bullet>Must comply with legal and contractual duties.</Bullet>
              </ul>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <BadgeCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Designated Partner</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A designated partner is also a partner, but has additional
                statutory responsibilities. These include responsibility
                for prescribed compliance, filings and other obligations
                under the LLP Act.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet color="violet">Oversees statutory compliance.</Bullet>
                <Bullet color="violet">Ensures required filings are addressed.</Bullet>
                <Bullet color="violet">May face statutory consequences for relevant defaults.</Bullet>
                <Bullet color="violet">Must meet the applicable eligibility requirements.</Bullet>
              </ul>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-2 bg-slate-50">
              <div className="p-4">
                <p className="font-bold text-blue-700">Partner</p>
                <p className="mt-1 text-xs text-slate-500">Business participation and agreed duties</p>
              </div>
              <div className="border-l border-slate-200 p-4">
                <p className="font-bold text-violet-700">Designated Partner</p>
                <p className="mt-1 text-xs text-slate-500">Partner duties plus statutory responsibilities</p>
              </div>
            </div>
            <div className="border-t border-slate-200 p-4 text-sm leading-6 text-slate-600">
              A designated partner is not a separate ownership category.
              The person is a partner with additional responsibilities under law.
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard icon={UserPlus} title="Minimum Number Of Partners">
              An LLP must have at least two partners. If it continues business
              with only one partner for more than six months, the remaining
              partner who knows this may become personally liable for
              obligations incurred during the period after those six months.
            </InfoCard>
            <InfoCard icon={Landmark} title="Minimum Designated Partners" color="violet">
              An LLP must have at least two individual designated partners,
              and at least one must be resident in India. For this purpose,
              the Act generally defines a resident as someone who has stayed
              in India for at least 120 days during the financial year.
            </InfoCard>
          </div>

          <RealityNote>
            A person can be both a partner and a designated partner. The LLP
            does not need a different individual for every business role.
            However, designated partner responsibilities should not be
            accepted casually because statutory defaults can have consequences.
          </RealityNote>
        </section>

        {/* CONTRIBUTION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Money And Profit Sharing"
            title="How Does An LLP Handle"
            highlight="Capital And Profits?"
            id="contribution"
            description="Partners agree on what each person contributes and how profits and losses are shared. These arrangements should be clearly recorded in the LLP agreement."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 font-bold text-slate-900">
                Contributions Can Be Different
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Partner A", role: "Money", amount: "₹4,00,000", color: "bg-blue-100 text-blue-700" },
                  { name: "Partner B", role: "Money and equipment", amount: "₹2,00,000", color: "bg-violet-100 text-violet-700" },
                  { name: "Partner C", role: "Agreed services and expertise", amount: "As valued and recorded", color: "bg-emerald-100 text-emerald-700" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <UserRound size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                    <p className="text-right text-xs font-bold text-slate-800">{item.amount}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Illustrative example. Non-cash contributions must be valued
                and recorded as required by the Act and applicable rules.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <p className="text-sm font-bold text-slate-900">
                Profit Sharing Is A Separate Agreement
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The partners can agree on a profit-sharing ratio that is
                different from their contribution ratio.
              </p>

              <div className="mt-5 space-y-4">
                {[
                  { name: "Partner A", share: "50%", width: "50%", color: "bg-blue-500" },
                  { name: "Partner B", share: "30%", width: "30%", color: "bg-violet-500" },
                  { name: "Partner C", share: "20%", width: "20%", color: "bg-emerald-500" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1 flex justify-between text-xs font-bold text-slate-700">
                      <span>{item.name}</span>
                      <span>{item.share}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-white">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-sm font-bold text-slate-900">
                  Example: ₹3,00,000 Distributable Profit
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <p className="text-xs font-bold text-blue-800">50%</p>
                    <p className="mt-1 text-xs text-slate-600">₹1,50,000</p>
                  </div>
                  <div className="rounded-lg bg-violet-50 p-2">
                    <p className="text-xs font-bold text-violet-800">30%</p>
                    <p className="mt-1 text-xs text-slate-600">₹90,000</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-2">
                    <p className="text-xs font-bold text-emerald-800">20%</p>
                    <p className="mt-1 text-xs text-slate-600">₹60,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <RealityNote>
            Contribution, profit share and management responsibility are
            different matters. The partner who contributes the most money
            does not automatically have to receive the largest profit share.
            The agreement should state the actual arrangement.
          </RealityNote>
        </section>
<AdSlot />
        {/* AGREEMENT */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="The Rules Of The Business"
            title="Why Is The"
            highlight="LLP Agreement Important?"
            id="agreement"
            description="The LLP agreement records the mutual rights and duties of the partners and the relationship between the LLP and its partners."
          />

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <FileText size={28} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Think Of It As The Operating Rulebook
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Suppose one partner wants to withdraw available profits,
                while the other wants to reinvest the money in new equipment.
                Without clear rules, this ordinary business decision can
                become a serious dispute.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A properly drafted agreement sets expectations before
                disagreements arise. It should reflect how the partners
                actually intend to operate the business.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-bold text-slate-900">
                Important Matters To Include
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  [Wallet, "Contributions", "What each partner contributes and when."],
                  [ChartNoAxesCombined, "Profit & Loss", "How profits and losses are shared."],
                  [Users, "Roles", "Who handles which business functions."],
                  [Scale, "Decision Making", "Voting, approvals and authority limits."],
                  [Banknote, "Remuneration", "Agreed payments to working partners."],
                  [Receipt, "Accounts & Banking", "Financial records and account access."],
                  [UserPlus, "New Partners", "How another partner may be admitted."],
                  [RefreshCw, "Exit & Retirement", "How a partner can leave and settle accounts."],
                  [Gavel, "Disputes", "How disagreements will be handled."],
                  [Building2, "Dissolution", "How the LLP may be brought to an end."],
                ].map(([Icon, title, desc]) => (
                  <div key={title} className="flex gap-3 rounded-xl border border-slate-200 p-3.5">
                    <Icon size={19} className="mt-0.5 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              What If There Is No Agreement On A Particular Matter?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Section 23 of the LLP Act makes the First Schedule relevant
              where the agreement does not provide otherwise. The default
              rules include equal sharing of capital, profits and losses,
              each partner being entitled to participate in management,
              and no automatic entitlement to remuneration for acting in
              the business or management of the LLP.
            </p>
            <p className="mt-3 text-sm leading-6 text-violet-800">
              Do not assume that an informal understanding will override
              the statutory default rules. Put the intended arrangement in writing.
            </p>
          </div>

          <RealityNote>
            The agreement should be prepared for the actual business, not
            copied blindly from another LLP. It must also be filed with the
            Registrar in the prescribed manner and time.
          </RealityNote>
        </section>

        {/* LIABILITY */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Understand The Most Important Legal Protection"
            title="What Happens If An LLP"
            highlight="Cannot Repay Its Debt?"
            id="liability"
            description="An LLP is responsible for its own business obligations. Partners are generally not personally liable for those obligations simply because they are partners—but that does not mean a lender loses every right or that partners are protected from their own conduct."
          />

          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <Building2 size={26} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  The LLP Is The Borrower
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Under Sections 27 and 28 of the LLP Act, an LLP&apos;s
                  obligations are generally its own obligations and are met
                  from LLP property. A partner is not personally liable,
                  directly or indirectly, for an LLP obligation solely because
                  they are a partner. A partner remains personally responsible
                  for their own wrongful act or omission.
                </p>
              </div>
            </div>

            {/* LOAN EXAMPLE */}
            <div className="mt-7 rounded-2xl border border-blue-100 bg-white p-5">
              <h3 className="font-bold text-slate-900">
                Example: The LLP Borrows ₹10 Lakh
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A consulting LLP borrows ₹10 lakh from a bank to purchase
                equipment and expand its operations. Later, the business
                loses customers and cannot repay the loan on time.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
                  <Building2 className="mx-auto text-blue-700" size={27} />
                  <p className="mt-2 font-bold text-slate-900">The LLP</p>
                  <p className="mt-1 text-2xl font-bold text-blue-700">₹10 Lakh</p>
                  <p className="text-xs text-slate-500">Outstanding loan example</p>
                </div>
                <ArrowRight className="mx-auto rotate-90 text-blue-500 sm:rotate-0" size={24} />
                <div className="rounded-xl border border-violet-100 bg-violet-50 p-4 text-center">
                  <Landmark className="mx-auto text-violet-700" size={27} />
                  <p className="mt-2 font-bold text-slate-900">The Lender</p>
                  <p className="mt-1 text-sm font-bold text-violet-700">Can Seek Recovery</p>
                  <p className="text-xs text-slate-500">Against the borrower and relevant security</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                  <Wallet className="mt-0.5 shrink-0 text-blue-600" size={21} />
                  <div>
                    <p className="font-bold text-slate-900">1. The LLP's Assets Are At Risk</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The lender may pursue recovery against the LLP and
                      enforce valid security over assets, subject to the
                      loan documents and applicable law.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                  <Scale className="mt-0.5 shrink-0 text-violet-600" size={21} />
                  <div>
                    <p className="font-bold text-slate-900">2. Legal Recovery May Follow</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      If the debt remains unpaid, the lender may take
                      contractual or legal recovery steps. Depending on
                      the facts and applicable thresholds, insolvency
                      proceedings may also be available.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
                  <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600" size={21} />
                  <div>
                    <p className="font-bold text-slate-900">3. Partners Are Not Automatically Debtors</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      If the partners did not personally guarantee the loan
                      and no legal exception applies, they are not required
                      to repay the LLP loan from their personal assets merely
                      because they are partners.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                This is an illustration, not a prediction of the outcome of
                a particular loan dispute. Loan terms, security, guarantees,
                conduct and insolvency law can change the result.
              </p>
            </div>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            When Can A Partner Become Personally Liable?
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard icon={FileCheck} title="Personal Guarantee" color="violet">
              If a partner personally guarantees the LLP&apos;s loan, the
              lender may enforce that guarantee against the guarantor
              according to its terms. This is a separate commitment from
              simply being a partner.
            </InfoCard>

            <InfoCard icon={UserCheck} title="Own Wrongful Act Or Omission" color="amber">
              A partner remains personally liable for their own wrongful
              act or omission. Section 28 does not give a partner immunity
              for their own misconduct.
            </InfoCard>

            <InfoCard icon={ShieldAlert} title="Fraud Against Creditors" color="rose">
              Section 30 addresses fraud. Where an LLP or partner carries
              on business with intent to defraud creditors or for a
              fraudulent purpose, the liability of the LLP and the partners
              who acted with that intent can become unlimited, subject to
              the section and proof of the relevant facts.
            </InfoCard>

            <InfoCard icon={UserPlus} title="Specific Statutory Liability" color="blue">
              The LLP Act also contains specific situations where personal
              liability can arise. For example, Section 6 addresses an LLP
              continuing business with only one partner beyond the
              prescribed period, where that partner knows the situation.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-rose-700" size={23} />
              <div>
                <h3 className="font-bold text-rose-900">
                  Can Partners Simply Blame The LLP And Escape?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  No. Separate legal identity does not mean partners can
                  commit fraud, misuse business funds, make false statements
                  or personally cause wrongful loss and then avoid
                  responsibility by saying that the LLP did it.
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The LLP is responsible for its own obligations. A partner
                  remains accountable for their own wrongful conduct,
                  personal guarantees and liabilities imposed by specific
                  legal provisions. The law distinguishes an ordinary
                  business debt from a partner&apos;s personal wrongdoing.
                </p>
              </div>
            </div>
          </div>

          {/* CLOSURE */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold text-slate-900">
              What If The Business Stops Operating?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Simply closing the office, stopping sales or leaving the
              business inactive does not automatically dissolve the LLP
              or erase its debts. The LLP must follow the applicable legal
              process for closure. Outstanding claims and creditor rights
              do not disappear merely because the partners stop trading.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Where the LLP is unable to pay its debts, the applicable
              insolvency framework may become relevant. Where it is
              eligible for voluntary closure or striking off, the prescribed
              process and conditions must be followed.
            </p>
          </div>

          <RealityNote title="The Correct Meaning Of Limited Liability">
            Limited liability protects a partner from being personally
            responsible for every LLP debt just because they are a partner.
            It does not cancel the LLP&apos;s debt, stop creditors from
            pursuing the LLP, protect personal guarantors or excuse fraud
            and personal wrongdoing.
          </RealityNote>
        </section>

        {/* INCORPORATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Starting An LLP In India"
            title="How To Register And"
            highlight="Incorporate An LLP?"
            id="incorporation"
            description="An LLP becomes a separate legal entity through incorporation under the Limited Liability Partnership Act, 2008. The process is completed through the Ministry of Corporate Affairs (MCA) system."
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="mb-6 rounded-xl bg-blue-50 p-4">
              <div className="flex gap-3">
                <Landmark className="mt-1 shrink-0 text-blue-700" size={23} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Official Incorporation Authority
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The Ministry of Corporate Affairs (MCA), Government of
                    India, administers LLP incorporation and statutory filing.
                  </p>
                </div>
              </div>
            </div>

            <ProcessStep
              number="01"
              title="Identify The Partners"
              description="An LLP needs at least two partners. It must also have at least two individual designated partners, with at least one meeting the resident-in-India requirement."
              icon={Users}
            />
            <ProcessStep
              number="02"
              title="Arrange Digital Signatures"
              description="Obtain the required Digital Signature Certificates for the individuals who need to authenticate incorporation documents and electronic filings."
              icon={Fingerprint}
            />
            <ProcessStep
              number="03"
              title="Choose And Reserve The Name"
              description="Select a name that complies with MCA naming rules. Use the prescribed name reservation route where required."
              icon={Search}
            />
            <ProcessStep
              number="04"
              title="File The Incorporation Application"
              description="Submit the prescribed FiLLiP form with the required partner details, registered office information, declarations, documents and fees."
              icon={FileSpreadsheet}
            />
            <ProcessStep
              number="05"
              title="Receive The Certificate Of Incorporation"
              description="After the Registrar approves the application, the LLP is incorporated and receives its Certificate of Incorporation and LLPIN."
              icon={BadgeCheck}
            />
            <ProcessStep
              number="06"
              title="Execute And File The LLP Agreement"
              description="Prepare and execute the agreement with applicable stamp duty formalities. File the prescribed Form 3 within the applicable period, generally 30 days from incorporation."
              icon={FileText}
            />
            <ProcessStep
              number="07"
              title="Complete Business Registrations"
              description="Arrange PAN, banking and accounting systems, and obtain GST, local, labour or industry-specific registrations where applicable."
              icon={ClipboardCheck}
              last
            />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard icon={FileCheck} title="Certificate Of Incorporation">
              This is evidence that the LLP has been legally incorporated.
              It is not the same as the LLP agreement or a traditional
              partnership deed.
            </InfoCard>
            <InfoCard icon={Landmark} title="LLPIN" color="violet">
              The Limited Liability Partnership Identification Number is
              the unique identification number assigned to the incorporated LLP.
            </InfoCard>
          </div>

          <RealityNote>
            Incorporation does not automatically provide every licence a
            business may need. Requirements depend on the activity and
            location. A food business, for example, may need FSSAI
            registration or a licence, while other businesses may need
            local trade or professional permissions.
          </RealityNote>
        </section>
<AdSlot />
        {/* COMPLIANCE */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="After The Business Starts"
            title="What Annual Compliance Does"
            highlight="An LLP Need?"
            id="compliance"
            description="An LLP has ongoing statutory responsibilities after incorporation. Even an LLP with little or no business activity should check which filings and obligations continue to apply."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard icon={FileSpreadsheet} title="Form 11 – Annual Return">
              The annual return contains prescribed information about the
              LLP and its partners. It is generally due within 60 days
              after the end of the financial year.
            </InfoCard>
            <InfoCard icon={Calculator} title="Form 8 – Statement Of Account & Solvency" color="violet">
              This filing reports prescribed financial and solvency
              information. It is generally due within 30 days after the
              end of six months from the financial year-end.
            </InfoCard>
            <InfoCard icon={Receipt} title="Books Of Account" color="green">
              An LLP must maintain proper books of account and prepare
              its Statement of Account and Solvency in accordance with
              the applicable law and rules.
            </InfoCard>
            <InfoCard icon={Landmark} title="Income Tax Return" color="amber">
              The LLP must meet applicable income-tax return, payment,
              withholding and audit requirements. The exact obligations
              depend on its financial and tax circumstances.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              Basic Annual Filing Calendar
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-white p-4">
                <CalendarDays className="mb-2 text-blue-600" size={23} />
                <p className="font-bold text-slate-900">Form 11</p>
                <p className="mt-1 text-sm text-slate-600">Generally by 30 May</p>
                <p className="mt-1 text-xs text-slate-500">
                  Within 60 days of the 31 March financial year-end.
                </p>
              </div>
              <div className="rounded-xl border border-violet-100 bg-white p-4">
                <CalendarDays className="mb-2 text-violet-600" size={23} />
                <p className="font-bold text-slate-900">Form 8</p>
                <p className="mt-1 text-sm text-slate-600">Generally by 30 October</p>
                <p className="mt-1 text-xs text-slate-500">
                  Within 30 days after the end of six months from financial year-end.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              These are the general statutory timelines for an LLP whose
              financial year ends on 31 March. Check MCA notifications,
              extensions and current filing instructions before filing.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-bold text-slate-900">
              Does Every LLP Need A Statutory Audit?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Under the LLP Rules, an LLP is generally exempt from audit
              where its turnover does not exceed ₹40 lakh or its contribution
              does not exceed ₹25 lakh. Where the applicable exemption
              conditions are not met, audit requirements apply. Other
              circumstances or separate laws may also affect the requirement.
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Check the current LLP Rules and professional guidance for
              the financial year concerned.
            </p>
          </div>

          <RealityNote title="An Inactive LLP Is Not Automatically Free From Compliance">
            Stopping business activity does not by itself cancel the LLP's
            filing and record-keeping responsibilities. If the LLP is no
            longer required, examine the formal closure options rather
            than simply ignoring the filings.
          </RealityNote>
        </section>

        {/* TAXATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Understanding Business Tax"
            title="How Is An LLP"
            highlight="Taxed In India?"
            id="taxation"
            description="An LLP has its own income-tax obligations. Its taxable income is assessed at the LLP level, while payments to partners are governed by the agreement and applicable tax provisions."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard icon={Calculator} title="Tax On LLP Income">
              The LLP is a taxable entity and must calculate and pay tax
              on its taxable income under the income-tax law applicable
              to the relevant tax year.
            </InfoCard>
            <InfoCard icon={Banknote} title="Payments To Partners" color="violet">
              Remuneration, interest and other payments to partners must
              be supported by the agreement and satisfy the relevant
              tax-law conditions for their treatment.
            </InfoCard>
            <InfoCard icon={Receipt} title="Tax Deducted At Source" color="green">
              Depending on the nature of payments and applicable thresholds,
              the LLP may have tax deduction, collection or reporting duties.
            </InfoCard>
            <InfoCard icon={FileCheck} title="Tax Audit And Returns" color="amber">
              Return filing, tax audit and other reporting requirements
              depend on the LLP's income, turnover, transactions and
              applicable tax rules.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-1 shrink-0 text-amber-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Check The Relevant Tax Year
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Tax rates, partner-payment deductions, surcharge, cess,
                  advance tax and audit rules can change. Do not rely on an
                  old rate or assume that every amount withdrawn by a partner
                  is automatically a deductible business expense. Check the
                  current Income Tax Department guidance for the relevant year.
                </p>
              </div>
            </div>
          </div>

          <RealityNote>
            Limited liability does not mean tax-free income. An LLP must
            maintain records and fulfil its applicable tax obligations.
            Tax compliance is separate from the question of whether partners
            are personally liable for an LLP loan.
          </RealityNote>
        </section>

        {/* COMPARISON */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Choose The Right Structure"
            title="LLP Vs Partnership"
            highlight="Vs Private Limited Company"
            id="comparison"
            description="These structures can all be used to operate a business, but they differ in legal identity, liability, management and ownership."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-3">
              <div className="bg-blue-600 p-3 text-center text-white sm:p-4">
                <Users className="mx-auto mb-2" size={22} />
                <p className="text-xs font-bold sm:text-sm">Partnership</p>
              </div>
              <div className="bg-violet-600 p-3 text-center text-white sm:p-4">
                <Building2 className="mx-auto mb-2" size={22} />
                <p className="text-xs font-bold sm:text-sm">LLP</p>
              </div>
              <div className="bg-emerald-600 p-3 text-center text-white sm:p-4">
                <Landmark className="mx-auto mb-2" size={22} />
                <p className="text-xs font-bold sm:text-sm">Private Ltd.</p>
              </div>
            </div>

            {[
              [
                "Legal Identity",
                "Not separate from partners in the same way as an LLP.",
                "Separate legal entity.",
                "Separate legal entity.",
              ],
              [
                "Liability",
                "Partners generally have unlimited personal liability.",
                "Partners generally have limited liability, subject to exceptions.",
                "Shareholders generally have limited liability, subject to exceptions.",
              ],
              [
                "Governing Law",
                "Indian Partnership Act, 1932.",
                "LLP Act, 2008.",
                "Companies Act, 2013.",
              ],
              [
                "Ownership",
                "Partners.",
                "Partners.",
                "Shareholders.",
              ],
              [
                "Management",
                "Partners under the partnership arrangement.",
                "Flexible management through the LLP agreement.",
                "Company governance through directors and shareholders.",
              ],
              [
                "Continuity",
                "May be affected by partner changes and agreement terms.",
                "Perpetual succession.",
                "Perpetual succession.",
              ],
              [
                "Compliance",
                "Generally fewer central entity-level filings.",
                "Annual LLP filings and other applicable requirements.",
                "Company filings, governance and other statutory requirements.",
              ],
              [
                "Equity Funding",
                "No ordinary share-issuance structure.",
                "No ordinary company share capital structure.",
                "Can issue shares subject to company law.",
              ],
            ].map(([label, partnership, llp, company]) => (
              <div key={label} className="grid grid-cols-3 border-t border-slate-200">
                <div className="border-r border-slate-200 p-3 sm:p-4">
                  <p className="mb-1 text-[10px] font-bold text-blue-700 sm:text-xs">{label}</p>
                  <p className="text-[11px] leading-5 text-slate-600 sm:text-sm">{partnership}</p>
                </div>
                <div className="border-r border-slate-200 p-3 sm:p-4">
                  <p className="mb-1 text-[10px] font-bold text-violet-700 sm:text-xs">{label}</p>
                  <p className="text-[11px] leading-5 text-slate-600 sm:text-sm">{llp}</p>
                </div>
                <div className="p-3 sm:p-4">
                  <p className="mb-1 text-[10px] font-bold text-emerald-700 sm:text-xs">{label}</p>
                  <p className="text-[11px] leading-5 text-slate-600 sm:text-sm">{company}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <InfoCard icon={Users} title="Ordinary Partnership">
              May suit people who want a relatively simple partnership
              structure and understand the risk of partners&apos; personal liability.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="LLP" color="violet">
              May suit two or more people who want flexible partner-led
              management and a separate legal identity.
            </InfoCard>
            <InfoCard icon={ChartNoAxesCombined} title="Private Limited Company" color="green">
              May suit businesses that need share-based ownership,
              formal company governance or equity investment.
            </InfoCard>
          </div>

          <RealityNote>
            An LLP is not automatically better than a private limited company.
            A business planning to raise equity from investors may prefer a
            company structure. The appropriate choice depends on funding
            plans, ownership, governance, compliance and the business model.
          </RealityNote>
        </section>

        {/* ADVANTAGES */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Look At Both Sides"
            title="Advantages And"
            highlight="Disadvantages Of An LLP"
            id="advantages"
            description="An LLP can be practical for a partner-run business, but it is not free from cost, compliance or management challenges."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 size={23} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Advantages</h3>
              </div>
              <div className="space-y-4">
                {[
                  ["Limited Liability", "Partners generally are not personally liable for LLP debts merely because they are partners."],
                  ["Separate Legal Identity", "The LLP can own assets and enter contracts in its own name."],
                  ["Flexible Management", "Partners can divide business responsibilities through their agreement."],
                  ["Partner Expertise", "Different partners can contribute money, skills and professional experience."],
                  ["Continuity", "A change in partners does not automatically end the LLP."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={18} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  <AlertTriangle size={23} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Disadvantages</h3>
              </div>
              <div className="space-y-4">
                {[
                  ["Statutory Compliance", "Annual filings, accounts and other legal duties continue after incorporation."],
                  ["No Ordinary Share Issuance", "An LLP does not offer the standard company share-issuance route for equity investment."],
                  ["Partner Disagreements", "Unclear roles or profit-sharing terms can create disputes."],
                  ["Professional Costs", "Accounting, filing, audit and legal services may create ongoing expenses."],
                  ["Liability Exceptions", "Personal guarantees, fraud and a partner's own wrongful acts can create personal liability."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <XCircle className="mt-0.5 shrink-0 text-rose-600" size={18} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* DECISION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Make An Informed Choice"
            title="When Should You"
            highlight="Choose An LLP?"
            id="decision"
            description="An LLP can be a suitable structure when people want to run a business together, share profits and responsibilities, and operate through a separate legal entity."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <h3 className="font-bold text-emerald-900">
                An LLP May Be Suitable When...
              </h3>
              <ul className="mt-4 space-y-3">
                <Bullet color="green">Two or more people want to operate a business together.</Bullet>
                <Bullet color="green">Partners want a separate legal business identity.</Bullet>
                <Bullet color="green">They want limited liability protection, subject to law.</Bullet>
                <Bullet color="green">They prefer flexible, partner-led management.</Bullet>
                <Bullet color="green">They do not need a conventional share-based ownership structure.</Bullet>
                <Bullet color="green">They can meet the statutory filing and compliance requirements.</Bullet>
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
              <h3 className="font-bold text-rose-900">
                Consider Other Structures When...
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2 text-sm leading-6 text-slate-700">
                  <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={17} />
                  You want to operate alone without another partner.
                </li>
                <li className="flex gap-2 text-sm leading-6 text-slate-700">
                  <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={17} />
                  You plan to raise equity by issuing shares.
                </li>
                <li className="flex gap-2 text-sm leading-6 text-slate-700">
                  <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={17} />
                  You need a formal shareholder and board structure.
                </li>
                <li className="flex gap-2 text-sm leading-6 text-slate-700">
                  <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={17} />
                  Your business model or regulatory requirements point to another structure.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <Target className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Questions To Discuss Before Incorporating
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Who will be the partners? What will each person contribute?
                  Who will manage daily operations? How will profits be
                  shared? Who will oversee compliance? Will anyone provide
                  a personal guarantee for business borrowing? What happens
                  if a partner wants to leave? Do you expect to raise equity
                  investment later?
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="mt-16 scroll-mt-24" id="visualization">
          <SectionHeading
            eyebrow="Bring The Concept Together"
            title="Imagine Two People"
            highlight="Starting An LLP"
            description="They have a business idea and want to work together. Here is what they need to establish before the business begins operating."
          />

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <div className="p-5 sm:p-8">
              <div className="mx-auto max-w-3xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-blue-100 bg-white p-4 text-center">
                    <UserRound className="mx-auto text-blue-700" size={27} />
                    <p className="mt-2 font-bold text-slate-900">Partner A</p>
                    <p className="mt-1 text-xs text-slate-500">Skills / Contribution</p>
                  </div>
                  <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                    <UserRound className="mx-auto text-violet-700" size={27} />
                    <p className="mt-2 font-bold text-slate-900">Partner B</p>
                    <p className="mt-1 text-xs text-slate-500">Skills / Contribution</p>
                  </div>
                </div>

                <div className="my-5 flex justify-center">
                  <div className="h-8 w-px bg-blue-300" />
                </div>

                <div className="rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-sm">
                  <FileText className="mx-auto text-blue-600" size={28} />
                  <h3 className="mt-2 text-lg font-bold text-slate-950">
                    LLP Agreement
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Defines contributions, management, profit sharing and exit rules.
                  </p>
                </div>

                <div className="my-5 flex justify-center">
                  <div className="h-8 w-px bg-blue-300" />
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-center text-white">
                  <Building2 className="mx-auto" size={31} />
                  <h3 className="mt-2 text-lg font-bold">Registered LLP</h3>
                  <p className="mt-1 text-sm text-blue-100">
                    A separate legal entity that conducts the business.
                  </p>
                </div>

                <div className="my-5 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      icon: UserCog,
                      title: "Management",
                      text: "Partners can run daily operations themselves.",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Liability",
                      text: "LLP debts belong to the LLP, subject to legal exceptions.",
                      color: "bg-emerald-100 text-emerald-700",
                    },
                    {
                      icon: ClipboardCheck,
                      title: "Compliance",
                      text: "The LLP must meet its filing and legal duties.",
                      color: "bg-violet-100 text-violet-700",
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                      <div className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                        <item.icon size={21} />
                      </div>
                      <p className="font-bold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto text-emerald-600" size={30} />
                  <h3 className="mt-2 font-bold text-emerald-900">
                    Understand What You Are Creating
                  </h3>
                  <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-700">
                    You are creating a separate legal entity, not simply
                    sharing a business name. The partners decide how to
                    manage it, the LLP carries its own obligations, and
                    the law defines when personal liability can still arise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
<LLPLoanLiability/>
        {/* LEGAL REFERENCES */}
        <section className="mt-10 border-t border-slate-200 pt-7">
          <h2 className="font-bold text-slate-900">
            Official Legal References & Further Reading
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Use government sources to verify legislation, incorporation,
            filing and tax requirements before making business decisions.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href="https://www.indiacode.nic.in/bitstream/123456789/2023/1/A2009-06.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300"
            >
              <Landmark className="shrink-0 text-blue-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">
                  Limited Liability Partnership Act, 2008
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  India Code – Government legislation
                </span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>

            <a
              href="https://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300"
            >
              <FileCheck className="shrink-0 text-violet-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">
                  MCA – LLP E-Filing
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Incorporation and statutory filing services
                </span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>

            <a
              href="https://www.incometax.gov.in/iec/foportal/help/partnership-firm-llp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300"
            >
              <Calculator className="shrink-0 text-emerald-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">
                  Income Tax Department – LLP
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Tax guidance for partnership firms and LLPs
                </span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>

            <a
              href="https://www.mca.gov.in/content/mca/global/en/home.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300"
            >
              <Building2 className="shrink-0 text-blue-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">
                  Ministry Of Corporate Affairs
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Government of India corporate information
                </span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>
          </div>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            This page provides general educational information, not legal
            or tax advice. Laws, forms, fees, filing requirements and tax
            provisions may change. Verify current requirements with MCA,
            the Income Tax Department and qualified professionals before
            acting on a specific matter.
          </p>
        </section>
      </div>
    </main>
  );
}