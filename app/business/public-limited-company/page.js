
import Link from "next/link";
import {
  Building2,
  Users,
  UserRound,
  BriefcaseBusiness,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Wallet,
  ChartNoAxesCombined,
  Scale,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleHelp,
  Network,
  FileText,
  Globe,
  LockKeyhole,
  Handshake,
  PieChart,
  ClipboardCheck,
  Building,
  Lightbulb,
  AlertTriangle,
  Eye,
  Target,
  Banknote,
  Coins,
  Factory,
  GitBranch,
  CircleDollarSign,
  Gavel,
  ListChecks,
  BadgeCheck,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";
import { ADS_ENABLED } from "../../../lib/config";

export const metadata = {
  title: "Public Limited Company: Meaning, Ownership, Shares & Working",
  description:
    "Understand public limited companies, their ownership structure, shareholders, directors, capital raising, stock exchange listing, advantages, responsibilities and real-world business examples.",
  keywords: [
    "public limited company",
    "public limited company meaning",
    "features of public limited company",
    "public company vs private company",
    "public limited company examples",
    "shareholders and directors",
    "how public companies work",
    "listed vs unlisted company",
    "public limited company in India",
  ],
  alternates: {
    canonical: "/business/public-limited-company",
  },
};

const sections = [
  ["meaning", "What Is a Public Limited Company?"],
  ["ownership", "How Ownership Works"],
  ["structure", "Company Structure"],
  ["shares", "How Shares Work"],
  ["capital", "How It Raises Capital"],
  ["listed", "Listed vs Unlisted Companies"],
  ["comparison", "Public vs Private Company"],
  ["advantages", "Advantages"],
  ["challenges", "Responsibilities and Challenges"],
  ["example", "Real-World Example"],
  ["reality", "Business Reality"],
  ["visualization", "A Real-Life Business Situation"],
];

function SectionTitle({ icon: Icon, eyebrow, children }) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-700">
        <Icon size={17} />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function Note({ children, type = "info" }) {
  const styles = {
    info: "border-blue-200 bg-blue-50",
    warning: "border-amber-200 bg-amber-50",
    reality: "border-purple-200 bg-purple-50",
    success: "border-emerald-200 bg-emerald-50",
  };

  const icons = {
    info: Lightbulb,
    warning: AlertTriangle,
    reality: Eye,
    success: CheckCircle2,
  };

  const Icon = icons[type];

  return (
    <div className={`my-6 flex gap-3 rounded-xl border p-4 ${styles[type]}`}>
      <Icon className="mt-1 shrink-0 text-slate-700" size={19} />
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function FlowCard({ icon: Icon, title, description, color }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
        <Icon size={23} />
      </div>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default function PublicLimitedCompanyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-9 lg:p-12">
          <div className="grid items-center gap-9 lg:grid-cols-[1.25fr_0.75fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Building2 size={15} />
                BUSINESS STRUCTURES & OWNERSHIP
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Public Limited{" "}
                <span className="text-blue-700">Company</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                What happens when a business grows beyond its original
                owners and allows a wider group of investors to become
                part of its ownership? A public limited company makes
                this possible through a formal ownership structure built
                around shares, shareholders and professional management.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">7+</p>
                  <p className="text-xs text-slate-500">Founding members</p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">3+</p>
                  <p className="text-xs text-slate-500">Directors</p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">Shares</p>
                  <p className="text-xs text-slate-500">Ownership units</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Indian legal framework: Companies Act, 2013.
                The figures above refer to general minimum formation
                requirements, not the requirements of every special
                company category.
              </p>
            </div>

            {/* HERO DIAGRAM */}
            <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900">
                  The Ownership Model
                </p>
                <Network className="text-blue-600" size={20} />
              </div>

              <div className="mx-auto w-fit rounded-2xl bg-blue-600 px-6 py-4 text-center text-white shadow-lg">
                <Building2 className="mx-auto mb-2" size={30} />
                <p className="font-bold">The Company</p>
                <p className="text-xs text-blue-100">
                  Independent legal entity
                </p>
              </div>

              <div className="mx-auto flex h-10 w-0.5 bg-blue-200" />

              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Users, label: "Investors", color: "bg-purple-100 text-purple-700" },
                  { icon: BriefcaseBusiness, label: "Directors", color: "bg-cyan-100 text-cyan-700" },
                  { icon: UserRound, label: "Managers", color: "bg-emerald-100 text-emerald-700" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-slate-50 p-2 text-center">
                    <div className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${item.color}`}>
                      <item.icon size={19} />
                    </div>
                    <p className="text-xs font-bold text-slate-700">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center">
                <p className="text-sm font-bold text-blue-800">
                  Capital + Governance + Ownership
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Different people can own, govern and operate
                  the same business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}
        <section className="mt-7 hidden rounded-2xl border border-slate-200 bg-white p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <Target size={19} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Follow this learning guide to understand the complete
            business structure step by step.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map(([id, label], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{label}</span>
                <ArrowUpRight size={14} className="ml-auto shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 1 */}
        <section id="meaning" className="scroll-mt-24 py-12">
          <SectionTitle icon={Building2} eyebrow="01 · THE BASIC IDEA">
            What Is a Public Limited Company?
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            A public limited company is a legally incorporated business
            whose ownership is divided into shares and which is not
            classified as a private company under company law. Its shares
            can be transferred subject to applicable laws and the
            company's governing documents. It can have a wider
            shareholder base than a private company.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            The important idea is that the company exists separately
            from the individuals who own it. The shareholders provide
            ownership capital, while the company carries on its business
            through its management and board of directors.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-2">
            <InfoCard
              icon={Building}
              title="Separate Legal Identity"
              color="blue"
            >
              The company owns its assets, enters into contracts and
              carries its own legal responsibilities. Its identity
              does not disappear simply because a shareholder leaves.
            </InfoCard>

            <InfoCard
              icon={ShieldCheck}
              title="Limited Liability"
              color="green"
            >
              In a company limited by shares, a shareholder's liability
              is generally limited to the unpaid amount on their shares,
              subject to legal exceptions.
            </InfoCard>
          </div>

          <Note>
            Think of a large company as an independent organisation.
            Its owners may change over time, but the organisation can
            continue operating, employing people, selling products and
            entering into agreements.
          </Note>
        </section>
<AdSlot />
        {/* SECTION 2 */}
        <section id="ownership" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Users} eyebrow="02 · OWNERSHIP">
            How Ownership Works
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            Imagine a company divides its ownership into 1,00,000 shares.
            People who purchase or subscribe to these shares become
            shareholders. Each share represents a unit of ownership
            rather than a physical part of the company's factory,
            office or equipment.
          </p>

          {/* OWNERSHIP DIAGRAM */}
          <div className="my-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                Illustrative Ownership Distribution
              </h3>
              <PieChart size={21} className="text-blue-600" />
            </div>

            <div className="flex h-5 overflow-hidden rounded-full">
              <div className="w-1/2 bg-blue-600" />
              <div className="w-[30%] bg-purple-500" />
              <div className="w-[20%] bg-emerald-500" />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  name: "Founder A",
                  shares: "50%",
                  number: "50,000 shares",
                  color: "bg-blue-600",
                },
                {
                  name: "Investor B",
                  shares: "30%",
                  number: "30,000 shares",
                  color: "bg-purple-500",
                },
                {
                  name: "Investor C",
                  shares: "20%",
                  number: "20,000 shares",
                  color: "bg-emerald-500",
                },
              ].map((item) => (
                <div key={item.name} className="rounded-xl bg-white p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <span className={`h-3 w-3 rounded-full ${item.color}`} />
                    <p className="text-sm font-bold text-slate-800">
                      {item.name}
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">
                    {item.shares}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.number}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              Illustration only. Assumes all shares have equal voting
              and economic rights.
            </p>
          </div>

          <h3 className="mb-3 text-lg font-bold text-slate-900">
            What Does This Distribution Mean?
          </h3>

          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={18} />
              Founder A owns half of the shares in this example.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={18} />
              Investor B owns 30% of the shares.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={18} />
              Investor C owns the remaining 20%.
            </li>
          </ul>

          <p className="mt-5 leading-8 text-slate-600">
            If the company distributes profits as dividends, shareholders
            may receive distributions according to the rights attached
            to their shares and the applicable legal requirements.
            Dividends are not automatic or guaranteed.
          </p>

          <Note type="reality">
            Owning 50% of shares does not necessarily mean having direct
            control over every daily business decision. Voting rights,
            board composition, agreements and applicable law also matter.
          </Note>
        </section>

        {/* SECTION 3 */}
        <section id="structure" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Network} eyebrow="03 · ORGANISATIONAL STRUCTURE">
            Who Runs a Public Limited Company?
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            Ownership and management are not necessarily the same thing.
            Shareholders own shares, directors oversee the company's
            governance, and managers handle its day-to-day operations.
          </p>

          <div className="my-7 rounded-2xl border border-slate-200 bg-gradient-to-b from-blue-50 to-white p-5 sm:p-7">
            <div className="mx-auto max-w-xs rounded-2xl bg-blue-700 p-4 text-center text-white">
              <Users size={25} className="mx-auto mb-2" />
              <p className="font-bold">Shareholders</p>
              <p className="mt-1 text-xs text-blue-100">
                Ownership and shareholder voting
              </p>
            </div>

            <div className="mx-auto h-8 w-0.5 bg-blue-300" />

            <div className="mx-auto max-w-xs rounded-2xl border border-purple-200 bg-purple-100 p-4 text-center">
              <BriefcaseBusiness size={25} className="mx-auto mb-2 text-purple-700" />
              <p className="font-bold text-purple-900">
                Board of Directors
              </p>
              <p className="mt-1 text-xs text-purple-800">
                Oversight, strategy and governance
              </p>
            </div>

            <div className="mx-auto h-8 w-0.5 bg-purple-300" />

            <div className="mx-auto max-w-xs rounded-2xl border border-emerald-200 bg-emerald-100 p-4 text-center">
              <UserRound size={25} className="mx-auto mb-2 text-emerald-700" />
              <p className="font-bold text-emerald-900">
                Management
              </p>
              <p className="mt-1 text-xs text-emerald-800">
                Daily business operations
              </p>
            </div>

            <div className="mx-auto h-8 w-0.5 bg-emerald-300" />

            <div className="mx-auto max-w-xs rounded-2xl border border-orange-200 bg-orange-100 p-4 text-center">
              <Factory size={25} className="mx-auto mb-2 text-orange-700" />
              <p className="font-bold text-orange-900">
                Business Operations
              </p>
              <p className="mt-1 text-xs text-orange-800">
                Production, sales and services
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={Users} title="Shareholders" color="blue">
              They invest in the company and exercise rights such as
              voting on matters reserved for shareholders.
            </InfoCard>
            <InfoCard icon={BriefcaseBusiness} title="Directors" color="purple">
              They guide the company, oversee its affairs and carry
              statutory duties.
            </InfoCard>
            <InfoCard icon={UserRound} title="Management" color="green">
              They implement business plans and manage employees,
              finances and operations.
            </InfoCard>
          </div>

          <Note>
            A shareholder does not automatically become a director.
            Similarly, a director does not automatically own a large
            percentage of the company. These are separate roles.
          </Note>
        </section>

        {/* SECTION 4 */}
        <section id="shares" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={PieChart} eyebrow="04 · SHARE OWNERSHIP">
            What Are Shares and How Do They Work?
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            A share is a unit of a company's share capital. When an
            investor acquires shares, they obtain the rights associated
            with that particular class of shares.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-2">
            <InfoCard icon={Coins} title="Equity Shares" color="blue">
              These generally carry voting rights and participation
              in potential dividends and the company's residual value.
              Their market price can rise or fall.
            </InfoCard>
            <InfoCard icon={Banknote} title="Preference Shares" color="purple">
              These generally receive preferential rights relating
              to dividends and repayment of capital, subject to their
              terms and applicable law.
            </InfoCard>
          </div>

          <h3 className="mb-3 text-lg font-bold text-slate-900">
            A Simple Share Price Example
          </h3>

          <div className="rounded-2xl border border-slate-200 p-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-xs text-slate-500">Shares purchased</p>
                <p className="mt-2 text-xl font-bold text-blue-700">100</p>
              </div>
              <div className="rounded-xl bg-purple-50 p-4">
                <p className="text-xs text-slate-500">Purchase price</p>
                <p className="mt-2 text-xl font-bold text-purple-700">
                  ₹100
                </p>
              </div>
              <div className="col-span-2 rounded-xl bg-emerald-50 p-4 sm:col-span-1">
                <p className="text-xs text-slate-500">Investment value</p>
                <p className="mt-2 text-xl font-bold text-emerald-700">
                  ₹10,000
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              If the market price later increases to ₹130, the same
              100 shares have a market value of ₹13,000. This represents
              an unrealised gain of ₹3,000 before transaction costs
              and taxes.
            </p>
          </div>

          <Note type="warning">
            Share price is not the same as the company's original
            investment or book value. A rising share price does not
            guarantee that the company is profitable.
          </Note>
        </section>
<AdSlot />
        {/* SECTION 5 */}
        <section id="capital" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={TrendingUp} eyebrow="05 · BUSINESS FINANCING">
            How Does a Public Limited Company Raise Capital?
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            A company that wants to expand may need money for factories,
            technology, employees, research or entering new markets.
            Instead of depending entirely on its existing owners,
            it can explore different financing methods.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Users} title="Issue of Shares" color="blue">
              The company issues new shares to investors and receives
              the subscription money. Existing ownership percentages
              may be diluted.
            </InfoCard>
            <InfoCard icon={Landmark} title="Borrowing" color="purple">
              It may raise debt through loans, bonds or debentures.
              Borrowed money creates repayment and interest obligations.
            </InfoCard>
            <InfoCard icon={Handshake} title="Rights Issue" color="green">
              New shares may be offered to existing shareholders
              according to the applicable rights-issue process.
            </InfoCard>
            <InfoCard icon={ChartNoAxesCombined} title="Further Public Offer" color="orange">
              An already listed company may make another public
              offering of securities to raise funds or facilitate
              an offer for sale.
            </InfoCard>
          </div>

          {/* CAPITAL FLOW */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-7">
            <h3 className="mb-6 font-bold text-slate-900">
              How New Equity Capital Reaches a Company
            </h3>

            <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <FlowCard
                icon={Users}
                title="Investors"
                description="Provide investment money"
                color="bg-purple-100 text-purple-700"
              />
              <ArrowRight className="mx-auto hidden text-blue-500 sm:block" />
              <FlowCard
                icon={Wallet}
                title="Company"
                description="Receives funds from new share issue"
                color="bg-blue-100 text-blue-700"
              />
              <ArrowRight className="mx-auto hidden text-blue-500 sm:block" />
              <FlowCard
                icon={Factory}
                title="Expansion"
                description="Uses capital for business growth"
                color="bg-emerald-100 text-emerald-700"
              />
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-500">
              This diagram represents a new equity issue, not a normal
              purchase of existing shares from another investor.
            </p>
          </div>

          <Note>
            This distinction is important: when a company issues new
            shares, the money generally goes to the company. When an
            investor buys existing shares from another shareholder,
            the money generally goes to the selling shareholder.
          </Note>
        </section>

        {/* SECTION 6 */}
        <section id="listed" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Globe} eyebrow="06 · STOCK MARKET">
            Is Every Public Limited Company Listed on a Stock Exchange?
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            No. This is one of the most misunderstood aspects of public
            limited companies. A company can have a public-company legal
            structure without its shares being available for trading
            on a recognised stock exchange.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Building2 size={23} />
              </div>
              <h3 className="text-lg font-bold text-blue-900">
                Unlisted Public Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>• Has public-company legal status.</li>
                <li>• Its shares are not listed on a stock exchange.</li>
                <li>• May raise capital through legally permitted routes.</li>
                <li>• Does not have ordinary exchange-based trading of its shares.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ChartNoAxesCombined size={23} />
              </div>
              <h3 className="text-lg font-bold text-emerald-900">
                Listed Public Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>• Has securities listed on a recognised exchange.</li>
                <li>• Listed shares can be traded through exchange mechanisms.</li>
                <li>• Must follow applicable listing requirements.</li>
                <li>• Has additional securities-market compliance obligations.</li>
              </ul>
            </div>
          </div>

          <h3 className="mb-3 text-lg font-bold text-slate-900">
            Understanding the IPO Connection
          </h3>

          <p className="leading-8 text-slate-600">
            An Initial Public Offering (IPO) is the process through which
            an unlisted company offers securities to the public for the
            first time. The process can involve issuing new shares,
            selling existing shares held by shareholders, or both.
            An IPO can pave the way for stock exchange listing.
          </p>

          <div className="my-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              {[
                ["01", "Unlisted Company"],
                ["02", "IPO Process"],
                ["03", "Stock Exchange Listing"],
                ["04", "Market Trading"],
              ].map((item, index) => (
                <div key={item[0]} className="flex w-full items-center gap-2 sm:flex-col sm:text-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {item[0]}
                  </div>
                  <p className="text-sm font-bold text-slate-700">
                    {item[1]}
                  </p>
                  {index !== 3 && (
                    <ArrowRight className="ml-auto hidden text-blue-400 sm:block" size={17} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Note type="reality">
            A public company does not automatically become listed,
            and an IPO is not a compulsory step for every public company.
            Listing involves separate regulatory and exchange requirements.
          </Note>
        </section>

        {/* SECTION 7 */}
        <section id="comparison" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Scale} eyebrow="07 · COMPARISON">
            Public Limited Company vs Private Limited Company
          </SectionTitle>

          <p className="mb-6 leading-8 text-slate-600">
            Both structures provide a separate legal identity, but
            their ownership restrictions, formation requirements and
            fundraising possibilities differ.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[570px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold">Public Limited</th>
                  <th className="p-4 font-bold">Private Limited</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Minimum members", "7", "2"],
                  ["Minimum directors", "3", "2"],
                  ["Share transfer", "Generally more freely transferable", "Restricted by articles"],
                  ["Member limit", "No general 200-member cap", "Generally 200"],
                  ["Public invitation", "May invite public subject to law", "Cannot invite public to subscribe for its securities"],
                  ["Stock exchange listing", "May be listed", "Cannot list its equity shares as a private company"],
                  ["Compliance", "Generally more extensive", "Generally comparatively simpler"],
                  ["Ownership", "Can have a wider shareholder base", "More restricted ownership structure"],
                ].map((row) => (
                  <tr key={row[0]} className="bg-white">
                    <td className="p-4 font-bold text-slate-800">{row[0]}</td>
                    <td className="p-4 leading-6 text-blue-800">{row[1]}</td>
                    <td className="p-4 leading-6 text-slate-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-6 text-slate-500">
            General comparison under Indian company law. Exceptions,
            special company categories and other statutory conditions
            may apply.
          </p>

          <Note>
            A private company cannot invite the general public to subscribe
            for its securities. This is a fundamental distinction between
            the two structures.
          </Note>
        </section>
<AdSlot />
        {/* SECTION 8 */}
        <section id="advantages" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={TrendingUp} eyebrow="08 · BUSINESS BENEFITS">
            Advantages of a Public Limited Company
          </SectionTitle>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={CircleDollarSign} title="Wider Capital Access" color="blue">
              Can access a broader pool of investors through permitted
              fundraising methods.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Limited Liability" color="green">
              Shareholders generally have limited liability in a
              company limited by shares.
            </InfoCard>
            <InfoCard icon={Globe} title="Expansion Opportunities" color="purple">
              A larger capital base can support expansion into
              new locations and markets.
            </InfoCard>
            <InfoCard icon={Handshake} title="Ownership Flexibility" color="cyan">
              Ownership can change as shares are transferred,
              subject to applicable rules.
            </InfoCard>
            <InfoCard icon={BadgeCheck} title="Business Continuity" color="orange">
              The company can continue independently of changes
              in its shareholders.
            </InfoCard>
            <InfoCard icon={Eye} title="Greater Transparency" color="rose">
              Regulatory disclosure requirements can provide investors
              and stakeholders with important information.
            </InfoCard>
          </div>
        </section>

        {/* SECTION 9 */}
        <section id="challenges" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={AlertTriangle} eyebrow="09 · THE OTHER SIDE">
            Responsibilities and Challenges
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            A larger ownership structure creates opportunities, but it
            also brings responsibilities. A public limited company must
            maintain proper governance, financial records and statutory
            compliance.
          </p>

          <div className="my-7 space-y-4">
            {[
              {
                icon: ClipboardCheck,
                title: "Regulatory Compliance",
                description:
                  "Companies must follow applicable provisions of company law, filing requirements, meetings and statutory procedures.",
              },
              {
                icon: FileText,
                title: "Financial Reporting",
                description:
                  "Financial statements, audit requirements and applicable disclosures need proper attention.",
              },
              {
                icon: Users,
                title: "Shareholder Expectations",
                description:
                  "Investors may expect business growth, transparency, responsible decisions and fair treatment.",
              },
              {
                icon: LockKeyhole,
                title: "Governance Responsibilities",
                description:
                  "Directors and key management personnel must respect their legal duties and maintain appropriate oversight.",
              },
              {
                icon: TrendingUp,
                title: "Market Pressure",
                description:
                  "Listed companies may face additional pressure from market expectations, share-price movements and disclosure obligations.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Note type="warning">
            Public-company status should not be selected merely because
            it sounds prestigious. Incorporation, annual compliance,
            audits, governance and professional costs must be evaluated
            against the actual business requirements.
          </Note>
        </section>
<AdSlot />
        {/* SECTION 10 */}
        <section id="example" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Factory} eyebrow="10 · REAL-WORLD EXAMPLES">
            How Public Companies Operate in Real Life
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            Consider large Indian businesses that operate through
            public-company structures. Their ownership, management
            and operations are not necessarily concentrated in one
            individual.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-blue-50 p-5">
                <Building2 size={27} className="text-blue-700" />
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Reliance Industries Limited
                </h3>
                <p className="mt-1 text-xs text-blue-700">
                  Diversified business group
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-600">
                  Operates across businesses including energy,
                  retail and digital services. Its corporate structure
                  demonstrates how a large enterprise can have multiple
                  businesses under one listed company.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-emerald-50 p-5">
                <Landmark size={27} className="text-emerald-700" />
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  State Bank of India
                </h3>
                <p className="mt-1 text-xs text-emerald-700">
                  Banking and financial services
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-600">
                  Demonstrates how a large banking institution operates
                  through a corporate structure with shareholders,
                  directors, management and extensive operational
                  responsibilities.
                </p>
              </div>
            </div>
          </div>

          <Note>
            These are real-world examples of listed public companies.
            Their industries and ownership arrangements differ,
            but both demonstrate the separation between shareholders,
            governance and daily operations.
          </Note>
        </section>

        {/* SECTION 11 */}
        <section id="reality" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Eye} eyebrow="11 · BEYOND THE DEFINITION">
            What People Often Misunderstand
          </SectionTitle>

          <div className="space-y-4">
            {[
              {
                wrong: "A public limited company must be a stock-market-listed company.",
                right: "It can be an unlisted public company. Listing is a separate process.",
              },
              {
                wrong: "Shareholders directly operate the business.",
                right: "Management generally handles operations, while the board provides governance and oversight.",
              },
              {
                wrong: "Every shareholder receives a guaranteed profit.",
                right: "Dividends depend on applicable rights, available profits and valid corporate decisions. Share prices can also decline.",
              },
              {
                wrong: "The founder loses all ownership after going public.",
                right: "Founders can continue holding shares and may retain significant ownership, depending on the shareholding structure.",
              },
              {
                wrong: "Limited liability means nobody can ever be held personally responsible.",
                right: "Fraud, personal guarantees, statutory violations and other legal circumstances can create personal liability.",
              },
            ].map((item, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex gap-2">
                  <CircleHelp className="mt-1 shrink-0 text-orange-600" size={18} />
                  <p className="font-bold text-slate-900">{item.wrong}</p>
                </div>
                <div className="flex gap-2 pl-6">
                  <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={17} />
                  <p className="text-sm leading-7 text-slate-600">{item.right}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionTitle icon={Lightbulb} eyebrow="12 · APPLY YOUR UNDERSTANDING">
            A Real-Life Business Situation
          </SectionTitle>

          <p className="leading-8 text-slate-600">
            Imagine you started a manufacturing business with a few
            partners. Initially, your own investment was sufficient.
            Over time, demand increased and you wanted to establish
            several new factories.
          </p>

          <div className="my-7 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-5 sm:p-8">
            <div className="mb-6">
              <span className="rounded-full bg-blue-700 px-3 py-1.5 text-xs font-bold text-white">
                BUSINESS GROWTH SCENARIO
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-950 sm:text-2xl">
                Your Business Needs More Capital
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Your existing owners cannot comfortably finance
                the entire expansion themselves.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Factory size={21} />
                </div>
                <h4 className="font-bold text-slate-900">
                  Your Existing Business
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  One factory, existing partners and limited
                  available expansion capital.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Users size={21} />
                </div>
                <h4 className="font-bold text-slate-900">
                  Potential Investors
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Other individuals and institutions interested
                  in investing in your business.
                </p>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <div className="rounded-full bg-white p-3 shadow-sm">
                <ArrowRight className="rotate-90 text-blue-600" size={22} />
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-white p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Building2 size={26} />
              </div>
              <h4 className="mt-3 font-bold text-slate-900">
                A Public Limited Company Structure
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                You establish an appropriate public-company structure,
                bring in investors through legally permitted methods
                and create a governance system to manage the larger
                organisation.
              </p>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowRight className="rotate-90 text-blue-600" size={22} />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Coins, title: "Capital", text: "Investment" },
                { icon: Network, title: "Governance", text: "Oversight" },
                { icon: TrendingUp, title: "Expansion", text: "Growth" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-white bg-white/90 p-3 text-center shadow-sm">
                  <item.icon className="mx-auto mb-2 text-blue-700" size={22} />
                  <p className="text-xs font-bold text-slate-900 sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-slate-900 p-4 text-white">
              <p className="text-sm font-bold">
                The Important Decision
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                You are no longer thinking only about how to run
                a small business. You are thinking about how to
                organise ownership, investment, management and
                accountability on a much larger scale.
              </p>
            </div>
          </div>

          <Note type="success">
            The real lesson: a public limited company is not simply
            a bigger business. It is a way of organising a business
            so that ownership, capital, governance and operations
            can function through a structured legal entity.
          </Note>
        </section>

        {/* KEY TAKEAWAY */}
        <section className="border-t border-slate-100 py-10">
          <div className="rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
            <div className="mb-4 flex items-center gap-2 text-blue-300">
              <BadgeCheck size={21} />
              <span className="text-sm font-bold">
                THE CENTRAL IDEA
              </span>
            </div>

            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
              Ownership Can Be Shared. Responsibility Cannot Be Ignored.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300">
              A public limited company creates a framework in which
              multiple investors can own a business, directors can
              provide governance and professional management can
              execute operations. Its real strength comes from
              combining investment opportunities with structured
              accountability.
            </p>
          </div>
        </section>

        {/* LEGAL REFERENCE */}
        <section className="border-t border-slate-100 py-8">
          <div className="flex items-center gap-2">
            <Gavel size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">
              Legal Framework and Further Reading
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            The Indian provisions discussed on this page are based
            primarily on the Companies Act, 2013 and applicable
            securities-market regulations. Actual incorporation,
            share issues and listing require compliance with the
            relevant rules and amendments.
          </p>

          <div className="mt-4 space-y-3">
            <a
              href="https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <FileText size={18} />
                The Companies Act, 2013 – India Code
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.sebi.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <Landmark size={18} />
                Securities and Exchange Board of India
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.mca.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <Building2 size={18} />
                Ministry of Corporate Affairs
              </span>
              <ArrowUpRight size={17} />
            </a>
          </div>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Educational information only. This page is not a substitute
            for professional legal, tax or company-secretarial advice.
            Applicable laws and compliance requirements may change.
          </p>
        </section>

      </div>
    </main>
  );
}
