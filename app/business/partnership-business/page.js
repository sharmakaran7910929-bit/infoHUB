
import Link from "next/link";
import {
  Users,
  Handshake,
  BriefcaseBusiness,
  Wallet,
  Scale,
  ShieldAlert,
  FileText,
  ChartNoAxesCombined,
  UserRound,
  Building2,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Target,
  TrendingUp,
  Coins,
  Calculator,
  ClipboardCheck,
  CircleHelp,
  Landmark,
  FileCheck,
  AlertTriangle,
  Settings,
  Clock,
  MessagesSquare,
  GitBranch,
  Banknote,
  BadgeCheck,
  BookOpen,
  ChevronRight,
  Network,
  UserCheck,
  Receipt,
  LockKeyhole,
  Gavel,
  RefreshCw,
  CircleDollarSign,
  HandCoins,
  Scale3D,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Partnership Business | Meaning, Types, Advantages & Risks",
  description:
    "Understand partnership businesses, how partners share capital, profits and responsibilities, partnership deeds, registration, liability, real-world examples and the difference between a partnership and an LLP in India.",
};

const guide = [
  { id: "meaning", title: "What Is A Partnership?", icon: Handshake },
  { id: "working", title: "How Does It Work?", icon: Settings },
  { id: "capital", title: "Capital & Profit Sharing", icon: Coins },
  { id: "deed", title: "Partnership Deed", icon: FileText },
  { id: "types", title: "Types Of Partnership", icon: Network },
  { id: "liability", title: "Liability & Risks", icon: ShieldAlert },
  { id: "registration", title: "Registration & Legal Side", icon: ClipboardCheck },
  { id: "comparison", title: "Partnership Vs LLP", icon: Scale },
  { id: "advantages", title: "Advantages & Disadvantages", icon: ChartNoAxesCombined },
  { id: "reality", title: "Real-World Example", icon: BriefcaseBusiness },
  { id: "decision", title: "Is Partnership Right For You?", icon: Target },
  { id: "visualization", title: "Put Yourself In The Situation", icon: Lightbulb },
];

const partners = [
  {
    name: "Aman",
    role: "Investment & Finance",
    amount: "₹3,00,000",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Rohit",
    role: "Operations & Management",
    amount: "₹2,00,000",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Neha",
    role: "Sales & Marketing",
    amount: "₹1,00,000",
    color: "bg-emerald-100 text-emerald-700",
  },
];

function SectionHeading({ eyebrow, title, highlight, description, id }) {
  return (
    <div id={id} className="scroll-mt-24 mb-7">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight">
        {title}{" "}
        {highlight && <span className="text-blue-600">{highlight}</span>}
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
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}>
        <Icon size={21} />
      </div>
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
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
      <p className="mt-2 text-sm leading-7 text-slate-700">{children}</p>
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

function FlowArrow() {
  return <ArrowRight className="hidden shrink-0 text-slate-300 sm:block" size={23} />;
}

export default function PartnershipBusinessPage() {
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
                <Handshake size={15} />
                BUSINESS OWNERSHIP STRUCTURES
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Partnership{" "}
                <span className="text-blue-600">Business</span>
                <span className="block mt-2 text-xl font-bold text-slate-700 sm:text-2xl">
                  Two Or More People. One Business. Shared Responsibility.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600 sm:text-base">
                What happens when two friends decide to start a business
                together? One invests money, another manages daily operations,
                and both expect to share the rewards. This is where partnership
                business begins — but sharing a business also means sharing
                decisions, risks and responsibilities.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Shared Ownership", "Profit Sharing", "Joint Decisions", "Mutual Responsibility"].map((item) => (
                  <span key={item} className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-lg shadow-blue-900/5">
                <div className="mb-5 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    How Partnership Comes Together
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <UserRound size={25} />
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                      <UserRound size={25} />
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <UserRound size={25} />
                    </div>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    Different People, Different Contributions
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="h-7 w-px bg-blue-300" />
                </div>
                <div className="mx-auto flex max-w-[230px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm font-bold text-blue-800">
                  <Handshake size={20} />
                  Partnership Agreement
                </div>
                <div className="flex justify-center">
                  <div className="h-7 w-px bg-blue-300" />
                </div>
                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center text-white shadow-md">
                  <Building2 className="mx-auto mb-2" size={27} />
                  <p className="font-bold">One Business</p>
                  <p className="mt-1 text-xs text-blue-100">
                    Shared ownership and responsibility
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-center">
                    <TrendingUp className="mx-auto mb-1 text-emerald-600" size={20} />
                    <p className="text-xs font-bold text-emerald-800">Profits</p>
                    <p className="text-[11px] text-emerald-700">Shared as agreed</p>
                  </div>
                  <div className="rounded-xl bg-rose-50 p-3 text-center">
                    <Scale className="mx-auto mb-1 text-rose-600" size={20} />
                    <p className="text-xs font-bold text-rose-800">Risks</p>
                    <p className="text-[11px] text-rose-700">Shared responsibility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND - DESKTOP */}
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
                A learning guide to explore the complete concept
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
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover:bg-blue-100 group-hover:text-blue-700">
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

        {/* INTRODUCTION */}
        <section className="mt-12">
          <SectionHeading
            eyebrow="Start With The Basic Idea"
            title="What Is A"
            highlight="Partnership Business?"
            id="meaning"
            description="A partnership business is formed when two or more people agree to operate a business together and share its profits. Instead of one person carrying the entire business alone, partners combine their resources, abilities and efforts."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4 text-[15px] leading-7 text-slate-600">
              <p>
                Imagine you want to open a restaurant. You have money but
                limited experience in managing a kitchen. Your friend is an
                experienced chef but does not have enough capital to start
                independently.
              </p>
              <p>
                You both decide to start the restaurant together. You arrange
                the investment and financial management, while your friend
                manages food quality and kitchen operations.
              </p>
              <p>
                Both of you become business partners. You agree on how profits
                will be shared, who will handle which responsibilities, and
                how important decisions will be made.
              </p>
              <p>
                The business now operates through your combined contribution
                rather than depending on one person's money or skills alone.
              </p>

              <div className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-4">
                <p className="font-bold text-slate-900">
                  The Core Idea
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Partnership is not simply two people putting money into one
                  business. It is a business relationship based on agreement,
                  mutual agency and sharing profits.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="mb-4 font-bold text-slate-900">
                Three Elements That Build A Partnership
              </h3>
              <div className="space-y-3">
                <div className="flex gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Users size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Two Or More Persons</p>
                    <p className="mt-1 text-sm text-slate-600">
                      People come together to establish and run a business.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <FileCheck size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">An Agreement</p>
                    <p className="mt-1 text-sm text-slate-600">
                      They agree to operate the business and define their relationship.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <HandCoins size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Sharing Business Profits</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Partners agree to share the profits of the business.
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Legal reference: Section 4, Indian Partnership Act, 1932.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* HOW IT WORKS */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="From Agreement To Daily Operations"
            title="How Does A Partnership"
            highlight="Actually Work?"
            id="working"
            description="Partners combine their contributions and agree on how the business will function. Their agreement establishes the foundation, while their everyday decisions determine how effectively the business runs."
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                { icon: Wallet, title: "Contribute", desc: "Money, assets, skills or work", bg: "bg-blue-100 text-blue-700" },
                { icon: Handshake, title: "Agree", desc: "Roles, rights and profit sharing", bg: "bg-violet-100 text-violet-700" },
                { icon: Building2, title: "Operate", desc: "Run the business together", bg: "bg-emerald-100 text-emerald-700" },
                { icon: ChartNoAxesCombined, title: "Share Results", desc: "Distribute profits as agreed", bg: "bg-amber-100 text-amber-700" },
              ].map((step, index) => (
                <div key={step.title} className="relative rounded-2xl border border-slate-200 bg-white p-4 text-center">
                  <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${step.bg}`}>
                    <step.icon size={23} />
                  </div>
                  <p className="font-bold text-slate-900">{step.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{step.desc}</p>
                  {index !== 3 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-blue-400 sm:block" size={19} />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-xs leading-5 text-slate-500">
              A simplified illustration of how a partnership business is organised.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <InfoCard icon={UserRound} title="Partners Can Have Different Roles">
              One partner may handle accounts, another may manage customers,
              and another may supervise production. Equal involvement is not
              necessary.
            </InfoCard>
            <InfoCard icon={MessagesSquare} title="Decisions Need Coordination" color="violet">
              Partners must communicate about spending, expansion, hiring,
              pricing and other business decisions. Their agreement should
              clarify decision-making authority.
            </InfoCard>
          </div>

          <RealityNote>
            A partnership does not automatically mean every partner must work
            for the same number of hours or invest the same amount. What
            matters is the agreement and the applicable law. However, unclear
            expectations can quickly turn into disputes.
          </RealityNote>
        </section>

        {/* CAPITAL AND PROFITS */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Money And Ownership"
            title="How Are Capital, Profits"
            highlight="And Losses Shared?"
            id="capital"
            description="One of the most important parts of a partnership is deciding how each person contributes and how financial results will be distributed."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 font-bold text-slate-900">
                Partners May Contribute Differently
              </h3>
              <div className="space-y-3">
                {partners.map((partner) => (
                  <div key={partner.name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${partner.color}`}>
                      <UserRound size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-900">{partner.name}</p>
                      <p className="text-xs text-slate-500">{partner.role}</p>
                    </div>
                    <p className="font-bold tabular-nums text-slate-800">{partner.amount}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Illustrative capital contributions for a hypothetical business.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Total Capital</h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700">
                  Example
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-blue-700">₹6,00,000</p>
              <div className="mt-5 space-y-4">
                {[
                  { name: "Aman", amount: "₹3,00,000", width: "50%", color: "bg-blue-500" },
                  { name: "Rohit", amount: "₹2,00,000", width: "33.33%", color: "bg-violet-500" },
                  { name: "Neha", amount: "₹1,00,000", width: "16.67%", color: "bg-emerald-500" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1 flex justify-between text-xs font-bold text-slate-700">
                      <span>{item.name}</span>
                      <span>{item.amount}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-white">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                Notice that investment contributions are unequal. That does
                not automatically determine the profit-sharing ratio.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="mb-4 text-lg font-bold text-slate-900">
              Understand Profit Sharing With A Simple Example
            </h3>
            <ExampleBox title="A Business Earns ₹2,40,000">
              Suppose the partners have agreed to divide profits as follows:
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { name: "Aman", share: "50%", amount: "₹1,20,000", color: "bg-blue-100 text-blue-800" },
                  { name: "Rohit", share: "30%", amount: "₹72,000", color: "bg-violet-100 text-violet-800" },
                  { name: "Neha", share: "20%", amount: "₹48,000", color: "bg-emerald-100 text-emerald-800" },
                ].map((item) => (
                  <div key={item.name} className={`rounded-xl p-3 text-center ${item.color}`}>
                    <p className="text-xs font-bold">{item.name}</p>
                    <p className="my-2 text-xl font-bold">{item.share}</p>
                    <p className="text-xs font-bold">{item.amount}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4">
                Each partner receives the agreed share, even though the
                original capital contributions were different.
              </p>
            </ExampleBox>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard icon={TrendingUp} title="When The Business Makes A Profit" color="green">
              Partners distribute the available profit according to the
              agreed terms after accounting for business expenses, applicable
              taxes and other obligations.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="When The Business Makes A Loss" color="rose">
              Losses must be handled according to the partnership agreement
              and applicable law. Partners should decide how losses and
              additional funding will be managed.
            </InfoCard>
          </div>

          <RealityNote title="Important Financial Distinction">
            Capital contribution, profit-sharing ratio, management
            responsibility and legal liability are four different things.
            Never assume that investing 50% of the money automatically gives
            someone 50% of the profits or limits their legal responsibility.
          </RealityNote>
        </section>

        {/* PARTNERSHIP DEED */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Put The Understanding In Writing"
            title="What Is A"
            highlight="Partnership Deed?"
            id="deed"
            description="A partnership deed is a written agreement that records how the partners intend to run their business and what rights and responsibilities each person will have."
          />

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <FileText size={28} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Think Of It As The Business Rulebook
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Imagine two friends start a business without discussing what
                happens if one wants to leave. After two years, one wants to
                exit, but they disagree about the value of the business and
                how much should be paid.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A well-drafted agreement can reduce this uncertainty by
                establishing the rules before a disagreement occurs.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-bold text-slate-900">
                What Should A Partnership Deed Cover?
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Capital Contribution", "How much each partner invests.", Wallet],
                  ["Profit & Loss Ratio", "How financial results are shared.", ChartNoAxesCombined],
                  ["Roles & Duties", "Who manages which activities.", Users],
                  ["Decision Making", "How important decisions are approved.", Scale],
                  ["Partner Remuneration", "Whether working partners receive agreed remuneration.", Banknote],
                  ["Banking & Accounts", "How records and money are managed.", Receipt],
                  ["Admission & Retirement", "How partners can join or leave.", RefreshCw],
                  ["Dispute Resolution", "How disagreements will be handled.", Gavel],
                  ["Dissolution", "How the business can be closed.", Building2],
                  ["Other Conditions", "Restrictions, notices and other agreed terms.", FileCheck],
                ].map(([title, desc, Icon]) => (
                  <div key={title} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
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

          <RealityNote>
            A partnership deed is not just paperwork for registration. It is
            protection against misunderstandings. A professional should draft
            or review it to ensure that its terms are legally valid and suit
            the business.
          </RealityNote>
        </section>
<AdSlot />
        {/* TYPES */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Different Partnership Arrangements"
            title="Types Of"
            highlight="Partnership"
            id="types"
            description="Partnerships can be classified according to their duration, purpose and legal structure. The exact legal treatment depends on the jurisdiction."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard icon={Clock} title="Partnership At Will">
              The partners have not fixed a specific duration or a particular
              undertaking for the partnership. Under the Indian Partnership
              Act, 1932, it can be dissolved by a partner giving notice to
              the other partners, subject to the Act and agreement.
            </InfoCard>
            <InfoCard icon={Target} title="Particular Partnership" color="violet">
              Partners form a business partnership for a specific project,
              undertaking or venture. For example, two contractors may
              collaborate to complete one construction project.
            </InfoCard>
            <InfoCard icon={Users} title="General Partnership">
              A common term for an ordinary partnership where partners
              participate in the business relationship and may have
              personal liability for the firm's obligations.
            </InfoCard>
            <InfoCard icon={ShieldAlert} title="Limited Partnership">
              A structure recognised in some countries where general and
              limited partners have different responsibilities and liability.
              It should not be confused with an ordinary Indian partnership
              firm or an LLP.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
            <div className="flex items-start gap-3">
              <Landmark className="mt-1 shrink-0 text-blue-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  A Note About Indian Business Structures
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  In India, an ordinary partnership firm under the Indian
                  Partnership Act, 1932 and a Limited Liability Partnership
                  under the LLP Act, 2008 are distinct legal structures.
                  The words "general partnership" and "limited partnership"
                  are also used differently across countries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LIABILITY */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Understand The Biggest Risk"
            title="Who Is Responsible When"
            highlight="Something Goes Wrong?"
            id="liability"
            description="This is one of the most important concepts in an ordinary partnership. Sharing ownership can also mean sharing legal responsibility for business obligations."
          />

          <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                <ShieldAlert size={25} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Unlimited Personal Liability
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  In an ordinary partnership under Indian law, partners are
                  jointly and severally liable for acts of the firm done
                  while they are partners. This means a partner's personal
                  financial position may be exposed to business debts and
                  obligations, subject to the applicable legal rules.
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-rose-100 bg-white p-5">
              <h3 className="font-bold text-slate-900">
                Understand The Risk Through An Example
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Suppose three people operate a trading business. The business
                cannot repay a legitimate outstanding debt of ₹10 lakh. The
                liability is not necessarily restricted to the amount each
                person originally invested.
              </p>

              <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-center sm:w-44">
                  <Building2 className="mx-auto mb-2 text-slate-600" size={25} />
                  <p className="font-bold text-slate-900">Business Debt</p>
                  <p className="mt-1 text-lg font-bold text-rose-600">₹10 Lakh</p>
                </div>
                <ArrowRight className="rotate-90 text-rose-400 sm:rotate-0" size={23} />
                <div className="grid w-full grid-cols-3 gap-2 sm:w-auto">
                  {["Partner A", "Partner B", "Partner C"].map((name) => (
                    <div key={name} className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center">
                      <UserRound className="mx-auto mb-2 text-rose-600" size={21} />
                      <p className="text-xs font-bold text-slate-800">{name}</p>
                      <p className="mt-1 text-[10px] text-rose-700">Personal liability risk</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Illustration only. This does not mean each partner automatically
                owes one-third. Joint and several liability can allow recovery
                of the full amount from an individual partner, subject to law.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard icon={UserCheck} title="A Partner Can Bind The Firm">
              In an ordinary partnership, a partner acts as an agent of the
              firm for its business. Certain acts performed in the usual
              course of the firm's business can bind the firm and its partners.
            </InfoCard>
            <InfoCard icon={AlertTriangle} title="One Person's Mistake Can Affect Everyone" color="rose">
              An authorised or ordinary business action by one partner can
              create obligations for the firm. This is why trust, monitoring
              and clearly defined authority are essential.
            </InfoCard>
          </div>

          <RealityNote title="Think Beyond The Initial Investment">
            If you invest ₹2 lakh in a traditional partnership, do not assume
            that ₹2 lakh is the maximum amount you could ever lose. Personal
            liability is a major difference between an ordinary partnership
            and a limited liability structure.
          </RealityNote>
        </section>

        {/* REGISTRATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Setting Up The Business In India"
            title="How Is A Partnership"
            highlight="Firm Registered?"
            id="registration"
            description="A partnership is created through an agreement, but properly documenting and registering the firm can make business operations and legal enforcement easier."
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="space-y-6">
              {[
                {
                  no: "01",
                  title: "Choose Your Partners",
                  desc: "Decide who will join the business, what each person will contribute and whether their objectives are aligned.",
                  icon: Users,
                },
                {
                  no: "02",
                  title: "Agree On Business Terms",
                  desc: "Discuss capital, profit sharing, roles, decision-making, retirement, disputes and business closure.",
                  icon: MessagesSquare,
                },
                {
                  no: "03",
                  title: "Prepare The Partnership Deed",
                  desc: "Record the agreed terms in a properly drafted document and complete applicable execution and stamp requirements.",
                  icon: FileText,
                },
                {
                  no: "04",
                  title: "Apply For Firm Registration",
                  desc: "For an ordinary partnership, submit the prescribed statement and required particulars to the relevant State Registrar of Firms under the applicable procedure.",
                  icon: ClipboardCheck,
                },
                {
                  no: "05",
                  title: "Complete Business Formalities",
                  desc: "Obtain applicable PAN, open the firm's bank account and check tax, GST, local licences and other registrations relevant to the business.",
                  icon: Landmark,
                },
              ].map((step, index) => (
                <div key={step.no} className="relative flex gap-4">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <step.icon size={21} />
                    </div>
                    {index !== 4 && (
                      <div className="mt-2 h-full min-h-8 w-px bg-blue-200" />
                    )}
                  </div>
                  <div className="pb-3">
                    <p className="text-xs font-bold text-blue-600">STEP {step.no}</p>
                    <h3 className="mt-1 font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard icon={FileCheck} title="Is Registration Compulsory?">
              Under the Indian Partnership Act, registration of an ordinary
              partnership is not generally compulsory. However, Section 69
              imposes important restrictions on enforcing certain contractual
              rights through court proceedings when the firm is unregistered.
              Registration is therefore highly important in practice.
            </InfoCard>
            <InfoCard icon={BadgeCheck} title="Why Registration Matters" color="green">
              It helps establish the firm's recorded particulars and partner
              details and avoids certain legal disabilities associated with
              an unregistered firm.
            </InfoCard>
          </div>

          <RealityNote title="Do Not Confuse Registration With Business Licences">
            Registration of the partnership firm does not automatically
            provide every permission required to operate. GST registration,
            municipal permissions, FSSAI, professional licences and other
            approvals may apply depending on the activity, location and
            business circumstances.
          </RealityNote>
        </section>
<AdSlot />
        {/* PARTNERSHIP VS LLP */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="An Important Business Decision"
            title="Partnership Firm"
            highlight="Vs LLP"
            id="comparison"
            description="Both structures allow multiple people to run a business, but their legal identity, liability and compliance requirements are different."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-2">
              <div className="bg-blue-600 p-4 text-center text-white sm:p-5">
                <Users className="mx-auto mb-2" size={24} />
                <h3 className="font-bold">Ordinary Partnership</h3>
                <p className="mt-1 text-xs text-blue-100">Partnership Act, 1932</p>
              </div>
              <div className="bg-violet-600 p-4 text-center text-white sm:p-5">
                <Building2 className="mx-auto mb-2" size={24} />
                <h3 className="font-bold">LLP</h3>
                <p className="mt-1 text-xs text-violet-100">LLP Act, 2008</p>
              </div>
            </div>

            {[
              ["Legal Identity", "Firm is not a separate legal person distinct from its partners in the same way as an LLP.", "Separate legal entity from its partners."],
              ["Personal Liability", "Generally unlimited, joint and several liability.", "Generally limited to the agreed contribution, with exceptions such as a partner's own wrongful conduct or fraud."],
              ["Registration", "With the State Registrar of Firms; generally not compulsory under the Act.", "Incorporation and registration with the Registrar of Companies are required."],
              ["Continuity", "May be affected by changes in partners and the partnership agreement.", "Has perpetual succession."],
              ["Compliance", "Generally simpler statutory structure.", "Additional statutory filings and compliance obligations."],
              ["Legal Framework", "Indian Partnership Act, 1932.", "Limited Liability Partnership Act, 2008."],
            ].map(([label, ordinary, llp]) => (
              <div key={label} className="grid grid-cols-2 border-t border-slate-200">
                <div className="border-r border-slate-200 p-3 sm:p-4">
                  <p className="mb-1 text-xs font-bold text-blue-700">{label}</p>
                  <p className="text-xs leading-5 text-slate-600 sm:text-sm">{ordinary}</p>
                </div>
                <div className="p-3 sm:p-4">
                  <p className="mb-1 text-xs font-bold text-violet-700">{label}</p>
                  <p className="text-xs leading-5 text-slate-600 sm:text-sm">{llp}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              What About A Private Limited Company?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              A private limited company is another distinct structure. It
              operates as a separate legal entity, with ownership represented
              by shares and management governed by company law. It may be
              suitable when the founders need a more formal ownership
              structure or plan to bring in investors.
            </p>
            
          </div>
        </section>

        {/* ADVANTAGES AND DISADVANTAGES */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Look At Both Sides"
            title="Advantages And"
            highlight="Disadvantages"
            id="advantages"
            description="A partnership can make business ownership easier to start, but it also creates shared decision-making and personal liability challenges."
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
                  ["Combined Resources", "Partners can pool money, experience, skills and business connections."],
                  ["Shared Workload", "Different people can manage different areas of the business."],
                  ["More Perspectives", "Multiple partners can contribute ideas and solve problems."],
                  ["Flexible Agreement", "Partners can decide many internal business arrangements."],
                  ["Relatively Simple Setup", "An ordinary partnership generally has fewer incorporation formalities than a company or LLP."],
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
                  ["Unlimited Liability", "Personal assets may be exposed to business obligations."],
                  ["Disagreements", "Different opinions about money, strategy and responsibilities can create conflict."],
                  ["Shared Authority", "A partner's actions may bind the firm in the ordinary course of business."],
                  ["Profit Sharing", "The entire profit does not belong to one person."],
                  ["Continuity Challenges", "A partner's retirement, death or exit can affect the business arrangement."],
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

        {/* REAL WORLD EXAMPLE */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Business In Real Life"
            title="A Partnership Business"
            highlight="In Action"
            id="reality"
            description="Let's understand what partnership looks like when money, skills, decisions and business risks come together."
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Building2 size={27} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-100">Illustrative Business Story</p>
                  <h3 className="mt-1 text-xl font-bold">Three Friends Start A Clothing Store</h3>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-50">
                Instead of starting separately, three people decide to combine
                their resources and establish one clothing business.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-3">
              {[
                { name: "Aman", job: "Finance & Purchasing", contribution: "Invests capital and handles supplier payments.", icon: Wallet, bg: "bg-blue-50 text-blue-700" },
                { name: "Rohit", job: "Store Operations", contribution: "Manages stock, employees and daily activities.", icon: Settings, bg: "bg-violet-50 text-violet-700" },
                { name: "Neha", job: "Sales & Marketing", contribution: "Manages customers, promotions and online sales.", icon: ChartNoAxesCombined, bg: "bg-emerald-50 text-emerald-700" },
              ].map((person) => (
                <div key={person.name} className="border-b border-slate-200 p-5 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${person.bg}`}>
                    <person.icon size={23} />
                  </div>
                  <h4 className="font-bold text-slate-900">{person.name}</h4>
                  <p className="mt-1 text-sm font-bold text-blue-700">{person.job}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{person.contribution}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 bg-slate-50 p-5 sm:p-7">
              <h3 className="font-bold text-slate-900">
                Now Imagine Three Different Situations
              </h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-emerald-100 bg-white p-4">
                  <TrendingUp className="mb-2 text-emerald-600" size={23} />
                  <p className="font-bold text-slate-900">Business Grows</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Sales increase. The partners distribute profits as agreed
                    and decide whether to reinvest some money.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-white p-4">
                  <AlertTriangle className="mb-2 text-amber-600" size={23} />
                  <p className="font-bold text-slate-900">Business Loses Money</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Sales fall. The partners review expenses, manage losses
                    and decide whether the business can continue.
                  </p>
                </div>
                <div className="rounded-xl border border-rose-100 bg-white p-4">
                  <MessagesSquare className="mb-2 text-rose-600" size={23} />
                  <p className="font-bold text-slate-900">Partners Disagree</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    One wants to expand while another wants to reduce costs.
                    Their agreement helps determine how the decision is made.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <RealityNote title="The Real Lesson">
            A partnership is not successful simply because the partners are
            friends or relatives. It needs financial discipline, transparency,
            clear responsibilities, honest communication and an agreement
            that explains what happens when things do not go as planned.
          </RealityNote>
        </section>

        {/* DECISION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Think Before Choosing"
            title="Is A Partnership Business"
            highlight="Right For You?"
            id="decision"
            description="The right business structure depends on the type of business, the people involved, the risks they are willing to accept and their long-term plans."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <h3 className="font-bold text-emerald-900">
                Partnership May Make Sense When...
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "You have a trustworthy business partner.",
                  "Each person brings useful skills or resources.",
                  "The business can benefit from shared management.",
                  "Partners agree on financial and business goals.",
                  "Everyone understands the liability implications.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
              <h3 className="font-bold text-rose-900">
                Think Carefully When...
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "Partners do not trust each other financially.",
                  "Nobody has defined decision-making authority.",
                  "One person expects control without an agreement.",
                  "The business has substantial financial or legal risks.",
                  "You need limited liability or a different ownership structure.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <Target className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">Before You Become A Partner</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Ask yourself: Do I trust this person with business money?
                  Are our expectations similar? What happens if we disagree?
                  What happens if one person wants to leave? Who bears the
                  financial risk? If these questions have no clear answers,
                  the partnership is not ready.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* FINAL VISUALIZATION */}
        <section className="mt-16 scroll-mt-24" id="visualization">
          <SectionHeading
            eyebrow="Apply What You Have Learned"
            title="Imagine You Are Starting"
            highlight="A Business With A Friend"
            description="You both have a business idea. You have the money, while your friend has the experience. Before opening the shop, imagine how you would handle the decisions ahead."
          />

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <div className="p-5 sm:p-8">
              <div className="mx-auto max-w-3xl">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                    <UserRound size={27} />
                  </div>
                  <div className="text-center">
                    <Handshake className="mx-auto text-blue-600" size={26} />
                    <p className="mt-1 text-xs font-bold text-slate-500">YOU + YOUR FRIEND</p>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                    <UserRound size={27} />
                  </div>
                </div>

                <div className="my-5 flex justify-center">
                  <div className="h-8 w-px bg-blue-300" />
                </div>

                <div className="rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-sm">
                  <Building2 className="mx-auto text-blue-600" size={30} />
                  <h3 className="mt-2 text-lg font-bold text-slate-950">
                    Your New Business
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Two people. One shared business journey.
                  </p>
                </div>

                <div className="my-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Coins, title: "Investment", text: "Who contributes how much?", color: "bg-amber-100 text-amber-700" },
                    { icon: Scale, title: "Agreement", text: "How will profits and decisions work?", color: "bg-violet-100 text-violet-700" },
                    { icon: ShieldAlert, title: "Responsibility", text: "Who bears the business risks?", color: "bg-rose-100 text-rose-700" },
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
                  <CheckCircle2 className="mx-auto text-emerald-600" size={29} />
                  <h3 className="mt-2 font-bold text-emerald-900">
                    A Stronger Business Begins With A Clear Understanding
                  </h3>
                  <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-700">
                    You do not simply open a shop and hope everything works.
                    You first understand the people, money, agreement,
                    responsibilities and risks involved. That is the real
                    foundation of a partnership business.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

       

        {/* SOURCES AND DISCLAIMER */}
        <section className="mt-10 border-t border-slate-200 pt-7">
          <h2 className="font-bold text-slate-900">Legal References & Further Reading</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href="https://www.indiacode.nic.in/bitstream/123456789/2394/1/A1932-9.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300"
            >
              <Landmark className="shrink-0 text-blue-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">Indian Partnership Act, 1932</span>
                <span className="mt-1 block text-xs text-slate-500">Official India Code legislation</span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>
            <a
              href="https://www.indiacode.nic.in/indiacode/handle/123456789/2023?locale=en"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300"
            >
              <Building2 className="shrink-0 text-violet-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">Limited Liability Partnership Act, 2008</span>
                <span className="mt-1 block text-xs text-slate-500">Official India Code legislation</span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>
            <a
              href="https://www.incometax.gov.in/iec/foportal/help/partnership-firm-llp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300"
            >
              <Calculator className="shrink-0 text-emerald-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">Income Tax Department</span>
                <span className="mt-1 block text-xs text-slate-500">Partnership firm and LLP tax guidance</span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>
            <a
              href="https://www.mca.gov.in/content/mca/global/en/home.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300"
            >
              <FileCheck className="shrink-0 text-blue-600" size={22} />
              <span>
                <span className="block text-sm font-bold text-slate-900">Ministry Of Corporate Affairs</span>
                <span className="mt-1 block text-xs text-slate-500">Official company and LLP information</span>
              </span>
              <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
            </a>
          </div>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Educational information, not legal, financial or tax advice.
            Registration procedures, tax provisions and applicable compliance
            requirements can change. Verify the current requirements with
            the relevant authorities and qualified professionals before
            establishing a business.
          </p>
        </section>
      </div>
    </main>
  );
}
