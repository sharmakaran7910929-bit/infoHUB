
import {
    SproutIcon,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Clock,
  FileSearch,
  Handshake,
  Lightbulb,
  PieChart,
  Rocket,
  Scale,
  ShieldAlert,
  Target,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is Venture Capital? How It Works, Funding Stages & Real Examples",
  description:
    "Understand what venture capital means, how VC funding works, how investors evaluate startups, equity dilution, funding stages, risks, and when venture capital makes sense for a business.",
};

const learningTopics = [
  { id: "venture-capital-meaning", label: "Meaning of Venture Capital" },
  { id: "how-vc-works", label: "How Venture Capital Works" },
  { id: "who-is-involved", label: "Who Is Involved in VC Funding?" },
  { id: "funding-stages", label: "Stages of Venture Capital" },
  { id: "equity-and-valuation", label: "Equity, Valuation & Dilution" },
  { id: "investor-evaluation", label: "What Investors Evaluate" },
  { id: "value-beyond-money", label: "What Investors Bring Beyond Money" },
  { id: "risks-and-reality", label: "Risks and Business Reality" },
  { id: "vc-vs-other-funding", label: "VC vs Other Funding Options" },
  { id: "when-vc-makes-sense", label: "When Should a Startup Seek VC?" },
  { id: "venture-capital-visualization", label: "Practical Decision Visualization" },
];

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
          {number}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-base leading-7 text-slate-600">{subtitle}</p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    violet: "bg-violet-50 border-violet-200 text-violet-700",
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
    amber: "bg-amber-50 border-amber-200 text-amber-700",
    rose: "bg-rose-50 border-rose-200 text-rose-700",
    cyan: "bg-cyan-50 border-cyan-200 text-cyan-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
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

function RealityBox({ title = "The Business Reality", children, type = "info" }) {
  const styles = {
    info: "border-blue-300 bg-blue-50",
    warning: "border-amber-300 bg-amber-50",
    success: "border-emerald-300 bg-emerald-50",
  };

  const Icon = type === "warning" ? ShieldAlert : type === "success" ? CheckCircle2 : Lightbulb;

  return (
    <div className={`my-7 rounded-2xl border-l-4 p-5 ${styles[type]}`}>
      <div className="mb-2 flex items-center gap-2">
        <Icon size={19} className="text-slate-700" />
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function FlowCard({ icon: Icon, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    violet: "bg-violet-100 text-violet-700 border-violet-200",
    emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
    amber: "bg-amber-100 text-amber-700 border-amber-200",
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border ${colors[color]}`}>
        <Icon size={23} />
      </div>
      <p className="font-bold text-slate-900">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

function NumberCard({ number, title, description, color }) {
  return (
    <div className={`rounded-2xl border p-5 ${color}`}>
      <p className="text-2xl font-bold">{number}</p>
      <h3 className="mt-2 font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6">{description}</p>
    </div>
  );
}

export default function VentureCapitalPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* One centered parent contains the complete page */}
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-10 sm:px-9 sm:py-14 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                <TrendingUp size={16} />
                Startup Finance & Business Growth
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                What Is{" "}
                <span className="text-blue-700">Venture Capital?</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
                A promising business idea may have the potential to grow much
                faster than its available money allows. Venture capital helps
                some startups bridge that gap by exchanging a share of
                ownership for investment. But how does this arrangement work,
                and what does a founder give up in return?
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  Startup Investment
                </span>
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  Equity Ownership
                </span>
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  Business Expansion
                </span>
              </div>
            </div>

            {/* Hero diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-900/10 backdrop-blur sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-bold text-slate-900">The Investment Exchange</p>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                    Equity Funding
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Wallet size={25} />
                    </div>
                    <p className="mt-3 font-bold text-slate-900">Investor</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Provides capital
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Rocket size={25} />
                    </div>
                    <p className="mt-3 font-bold text-slate-900">Startup</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Receives investment
                    </p>
                  </div>
                </div>

                <div className="my-4 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-violet-200" />
                  <div className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                    Capital ↔ Ownership
                  </div>
                  <div className="h-px flex-1 bg-emerald-200" />
                </div>

                <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <TrendingUp size={21} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Growth Opportunity</p>
                      <p className="text-xs leading-5 text-slate-600">
                        Build, expand and pursue a future return.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  Both parties take on risk. A successful outcome is not guaranteed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* On-page learning guide */}
        <section className="mx-auto mt-8 hidden max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block lg:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                What You Will Understand
              </h2>
              <p className="text-sm text-slate-500">
                Use this guide to explore the important parts of venture capital.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-start gap-2 rounded-lg py-1 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="mt-0.5 text-xs font-bold text-blue-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="border-b border-transparent group-hover:border-blue-300">
                  {topic.label}
                </span>
                <ArrowUpRight
                  size={14}
                  className="mt-0.5 shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </section>

        {/* Main article stays within the same centered parent */}
        <div className="mx-auto mt-12 max-w-4xl">
          <article className="space-y-16">

            {/* 1. Meaning */}
            <section id="venture-capital-meaning" className="scroll-mt-8">
              <SectionHeading
                number="01"
                title="What Does Venture Capital Mean?"
                subtitle="Understanding why investors fund businesses that are still growing."
              />

              <p className="text-base leading-8 text-slate-700">
                <strong>Venture capital (VC)</strong> is a form of private
                investment in which investors provide money to startups and
                early-stage businesses in exchange for an ownership stake,
                usually called equity. These businesses often have the
                potential to grow significantly, but they may not yet have
                enough revenue, assets, or operating history to qualify for
                traditional financing.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                Consider a company developing software that helps hospitals
                manage appointments and patient records. Its product may solve
                a real problem, but building the technology, hiring engineers,
                reaching hospitals, and supporting customers all require
                money. A venture capital investor may fund the company because
                it believes the business could become much larger in the
                future.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={CircleDollarSign} title="Capital Today" color="blue">
                  The startup receives money to develop its product, hire
                  people, acquire customers, and expand operations.
                </InfoCard>
                <InfoCard icon={PieChart} title="Ownership in Return" color="violet">
                  The investor receives an agreed percentage of the company
                  and may benefit financially if its value increases.
                </InfoCard>
              </div>

              <RealityBox>
                Venture capital is not a grant or a donation. The investor
                expects a financial return, generally through a future sale of
                shares, acquisition, or another liquidity event. A startup can
                receive funding and still fail to deliver that return.
              </RealityBox>
            </section>
<AdSlot />
            {/* 2. Process */}
            <section id="how-vc-works" className="scroll-mt-8">
              <SectionHeading
                number="02"
                title="How Does Venture Capital Work?"
                subtitle="From an investment opportunity to a possible financial return."
              />

              <p className="text-base leading-8 text-slate-700">
                Venture capital works through a relationship between a startup
                seeking funds and an investor looking for businesses with
                strong growth potential. The investor studies the opportunity,
                negotiates the terms, and may invest in exchange for shares.
                After the investment, the company uses the money to pursue its
                business plan.
              </p>

              <div className="my-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
                <h3 className="mb-6 text-center text-lg font-bold text-slate-900">
                  The Venture Capital Funding Journey
                </h3>

                <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-4 sm:gap-2">
                  <FlowCard
                    icon={Lightbulb}
                    title="Business Idea"
                    description="A problem, solution and growth opportunity."
                    color="amber"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={22} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={22} />
                  </div>
                  <FlowCard
                    icon={FileSearch}
                    title="Evaluation"
                    description="Market, team, product and business risks."
                    color="violet"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={22} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={22} />
                  </div>
                  <FlowCard
                    icon={Handshake}
                    title="Investment"
                    description="Terms are agreed and capital is provided."
                    color="blue"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={22} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={22} />
                  </div>
                  <FlowCard
                    icon={TrendingUp}
                    title="Growth & Exit"
                    description="The company scales; investors seek a return."
                    color="emerald"
                  />
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                  This is a simplified journey. Funding rounds, follow-on
                  investments and exits can happen over several years.
                </p>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                A Practical Example
              </h3>
              <p className="mt-3 text-base leading-8 text-slate-700">
                Imagine two founders have built a working logistics platform.
                They have a few paying business customers, but need funding to
                expand into several cities. A venture capital firm reviews
                their product, customer demand, operating costs, team and
                expansion plan. If the firm believes the opportunity justifies
                the risk, it may invest an agreed amount for a percentage of
                the business.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                The founders can then use the capital to hire employees,
                improve the platform, build sales operations and enter new
                markets. The investor monitors progress and may participate in
                important strategic discussions, depending on the agreement.
              </p>

              <RealityBox type="warning" title="Investment Does Not Mean Guaranteed Growth">
                Funding gives a company additional resources. It does not
                automatically create customer demand, a profitable business
                model, or successful expansion.
              </RealityBox>
            </section>

            {/* 3. Participants */}
            <section id="who-is-involved" className="scroll-mt-8">
              <SectionHeading
                number="03"
                title="Who Is Involved in Venture Capital?"
                subtitle="Several participants contribute money, decisions and business expertise."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Rocket} title="Startup Founders" color="blue">
                  They create the business, develop the product, lead the team
                  and decide how to use the investment.
                </InfoCard>
                <InfoCard icon={BriefcaseBusiness} title="Venture Capital Firms" color="violet">
                  They identify investment opportunities, assess businesses,
                  negotiate deals and manage investments.
                </InfoCard>
                <InfoCard icon={Users} title="Limited Partners (LPs)" color="emerald">
                  These are the individuals or institutions that commit capital
                  to a venture capital fund. Examples may include pension
                  funds, endowments, family offices and wealthy individuals.
                </InfoCard>
                <InfoCard icon={Scale} title="General Partners (GPs)" color="amber">
                  They manage the fund, select investments, support portfolio
                  companies and work toward returns for the fund's investors.
                </InfoCard>
              </div>

              <p className="mt-5 text-base leading-8 text-slate-700">
                A venture capital firm often manages a fund rather than
                investing only its own money. Limited partners supply the
                committed capital, while general partners make investment
                decisions and manage the fund under its agreed structure.
              </p>

              <RealityBox>
                A venture capital firm and a venture capital fund are not
                exactly the same thing. The firm manages investment activity;
                a fund is a pool of capital raised for investments over a
                defined period and under specific terms.
              </RealityBox>
            </section>

            {/* 4. Stages */}
            <section id="funding-stages" className="scroll-mt-8">
              <SectionHeading
                number="04"
                title="What Are the Stages of Venture Capital Funding?"
                subtitle="Investment needs change as a startup moves from an idea toward a larger business."
              />

              <div className="relative space-y-4">
                <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-blue-300 via-violet-300 to-emerald-300 sm:left-6" />

                {[
                  {
                    name: "Pre-Seed",
                    color: "bg-amber-100 text-amber-700",
                    icon: Lightbulb,
                    description:
                      "The earliest stage. Founders may be researching a problem, testing an idea, building a prototype or validating whether customers actually need the solution.",
                    example:
                      "A team develops an initial prototype for an agricultural monitoring application.",
                  },
                  {
                    name: "Seed Funding",
                    color: "bg-blue-100 text-blue-700",
                    icon: SproutIcon,
                    description:
                      "Funding helps develop the product, test the business model, acquire early customers and understand whether demand can become repeatable.",
                    example:
                      "The application launches in a few farming communities and starts collecting paying customers.",
                  },
                  {
                    name: "Series A",
                    color: "bg-violet-100 text-violet-700",
                    icon: TrendingUp,
                    description:
                      "The business usually needs evidence that its model can work. Investment may support a more established team, stronger operations and repeatable customer acquisition.",
                    example:
                      "The company demonstrates consistent customer demand and plans expansion into additional regions.",
                  },
                  {
                    name: "Series B and Later",
                    color: "bg-emerald-100 text-emerald-700",
                    icon: Building2,
                    description:
                      "Later rounds may finance larger expansion, new markets, acquisitions, infrastructure or stronger market positioning.",
                    example:
                      "The company expands nationally, builds regional teams and develops additional products.",
                  },
                ].map((stage, index) => {
                  const Icon = stage.icon;
                  return (
                    <div key={stage.name} className="relative flex gap-4 sm:gap-5">
                      <div className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white shadow-sm sm:h-12 sm:w-12 ${stage.color}`}>
                        <Icon size={21} />
                      </div>
                      <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900">{stage.name}</h3>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-500">
                            Stage {index + 1}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-7 text-slate-600">{stage.description}</p>
                        <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
                          <strong>Example:</strong> {stage.example}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <RealityBox>
                Not every startup follows this sequence. Some bootstrap for
                years, some raise only one round, and others never raise
                venture capital. Round labels describe common funding stages,
                not compulsory milestones.
              </RealityBox>
            </section>
<AdSlot />
            {/* 5. Equity */}
            <section id="equity-and-valuation" className="scroll-mt-8">
              <SectionHeading
                number="05"
                title="Equity, Valuation and Ownership Dilution"
                subtitle="Understanding what a startup gives investors in exchange for capital."
              />

              <p className="text-base leading-8 text-slate-700">
                Venture capital is generally an equity investment. Equity
                represents ownership in a company. When a startup issues new
                shares to an investor, the investor receives a percentage of
                ownership, while the existing owners' percentage may decrease.
                This reduction is called <strong>dilution</strong>.
              </p>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Example: A ₹1 Crore Investment
              </h3>
              <p className="mt-3 text-base leading-8 text-slate-700">
                Suppose a startup and an investor agree that the company is
                worth ₹4 crore before the investment. The investor puts in
                ₹1 crore. Its value immediately after the investment is
                ₹5 crore, assuming this is a straightforward primary equity
                investment.
              </p>

              <div className="my-7 rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-5 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-3">
                  <NumberCard
                    number="₹4 Cr"
                    title="Pre-Money Valuation"
                    description="Agreed company value before the new investment."
                    color="border-blue-200 bg-blue-100/70 text-blue-900"
                  />
                  <NumberCard
                    number="₹1 Cr"
                    title="New Investment"
                    description="Capital contributed by the venture investor."
                    color="border-violet-200 bg-violet-100/70 text-violet-900"
                  />
                  <NumberCard
                    number="₹5 Cr"
                    title="Post-Money Valuation"
                    description="Pre-money valuation plus the new investment."
                    color="border-emerald-200 bg-emerald-100/70 text-emerald-900"
                  />
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h4 className="font-bold text-slate-900">Illustrative Ownership After Funding</h4>
                    <span className="text-xs text-slate-500">100% total</span>
                  </div>
                  <div className="flex h-9 w-full overflow-hidden rounded-xl">
                    <div className="flex w-4/5 items-center justify-center bg-blue-600 text-sm font-bold text-white">
                      Founders 80%
                    </div>
                    <div className="flex w-1/5 items-center justify-center bg-violet-500 text-xs font-bold text-white">
                      20%
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-5 text-xs text-slate-600">
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm bg-blue-600" />
                      Founders: 80%
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm bg-violet-500" />
                      Investor: 20%
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Calculation: ₹1 crore ÷ ₹5 crore = 20% investor ownership.
                  The founders collectively retain 80% in this simplified
                  example.
                </p>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Why Dilution Matters
              </h3>
              <p className="mt-3 text-base leading-8 text-slate-700">
                If the company raises another round by issuing more shares,
                the founders' ownership percentage may fall again. That does
                not necessarily mean their shares have lost monetary value:
                the company's overall valuation may have increased. What
                matters is the combination of ownership percentage, company
                value, share rights and the eventual outcome.
              </p>

              <RealityBox type="warning" title="A Valuation Is Not Cash in the Bank">
                A company valued at ₹50 crore does not have ₹50 crore available
                to spend. Valuation is an agreed estimate used in a financing
                transaction or other assessment. It is not a guaranteed sale
                price or proof of profitability.
              </RealityBox>
            </section>

            {/* 6. Investor evaluation */}
            <section id="investor-evaluation" className="scroll-mt-8">
              <SectionHeading
                number="06"
                title="What Do Venture Capital Investors Evaluate?"
                subtitle="An attractive idea is only one part of an investment decision."
              />

              <p className="text-base leading-8 text-slate-700">
                Investors examine whether a startup has the potential to
                become a valuable business. They want to understand the
                opportunity, the people building it, the customers it serves
                and the economics behind its growth.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Target} title="Market Opportunity" color="blue">
                  Is the customer problem significant? How many potential
                  customers exist, and is the market large enough to support
                  substantial growth?
                </InfoCard>
                <InfoCard icon={Users} title="Founding Team" color="violet">
                  Can the founders execute the plan, understand the industry,
                  make decisions and adapt when the original approach fails?
                </InfoCard>
                <InfoCard icon={CheckCircle2} title="Product and Demand" color="emerald">
                  Does the product solve a real problem? Are people using it,
                  paying for it or returning to use it?
                </InfoCard>
                <InfoCard icon={Banknote} title="Business Economics" color="amber">
                  What does it cost to acquire a customer? How much revenue
                  does each customer generate? Can the business eventually
                  produce healthy margins?
                </InfoCard>
                <InfoCard icon={TrendingUp} title="Growth Potential" color="cyan">
                  Can the business serve more customers without its costs
                  increasing at the same rate as its revenue?
                </InfoCard>
                <InfoCard icon={ShieldAlert} title="Risk and Competition" color="rose">
                  What could prevent success? Consider competitors, regulation,
                  technology, supply chains and customer behaviour.
                </InfoCard>
              </div>

              <RealityBox>
                High revenue alone does not make a startup attractive.
                Investors may also examine customer retention, gross margins,
                cash consumption, repeat purchases and the cost of expansion.
                A business growing quickly while losing money on every sale
                may have a serious underlying problem.
              </RealityBox>
            </section>

            {/* 7. Value beyond money */}
            <section id="value-beyond-money" className="scroll-mt-8">
              <SectionHeading
                number="07"
                title="What Can Venture Capital Firm Bring Beyond Money?"
                subtitle="The relationship may provide access, experience and strategic support."
              />

              <p className="text-base leading-8 text-slate-700">
                Some venture capital firms contribute more than financial
                resources. Depending on their experience and involvement, they
                may help founders make connections, recruit senior employees,
                understand financial performance and prepare for future
                fundraising.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Handshake} title="Industry Connections" color="blue">
                  Introductions to potential customers, business partners,
                  experienced founders and other investors.
                </InfoCard>
                <InfoCard icon={BriefcaseBusiness} title="Business Guidance" color="violet">
                  Support with strategy, leadership decisions, expansion plans
                  and financial discipline.
                </InfoCard>
                <InfoCard icon={Users} title="Recruitment Support" color="emerald">
                  Help finding experienced managers, specialists and people
                  needed for the next stage of growth.
                </InfoCard>
                <InfoCard icon={TrendingUp} title="Future Fundraising" color="amber">
                  Guidance and introductions that may help a company approach
                  future investors.
                </InfoCard>
              </div>

              <RealityBox>
                The value of investor support depends on the individual firm
                and its actual involvement. A famous investor name does not
                guarantee useful guidance, customers or successful expansion.
              </RealityBox>
            </section>
<AdSlot />
            {/* 8. Risks */}
            <section id="risks-and-reality" className="scroll-mt-8">
              <SectionHeading
                number="08"
                title="Risks and the Reality of Venture Capital"
                subtitle="Funding can accelerate growth, but it also introduces pressure and obligations."
              />

              <div className="space-y-4">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
                  <div className="flex items-start gap-3">
                    <XCircle className="mt-1 shrink-0 text-rose-600" size={21} />
                    <div>
                      <h3 className="font-bold text-slate-900">Ownership Dilution</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        Founders may own a smaller percentage after successive
                        funding rounds. The company can become more valuable,
                        but founders must understand how much ownership they
                        are giving up and on what terms.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-1 shrink-0 text-amber-700" size={21} />
                    <div>
                      <h3 className="font-bold text-slate-900">Pressure to Grow</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        Venture funds generally seek substantial returns
                        within a defined investment horizon. This can create
                        pressure to grow quickly, raise additional capital or
                        pursue an exit.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
                  <div className="flex items-start gap-3">
                    <Scale className="mt-1 shrink-0 text-violet-700" size={21} />
                    <div>
                      <h3 className="font-bold text-slate-900">Shared Decision-Making</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        Shareholder agreements may provide investors with
                        information rights, board representation, approval
                        rights or other protections. Founders should understand
                        how these provisions affect control.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-1 shrink-0 text-blue-700" size={21} />
                    <div>
                      <h3 className="font-bold text-slate-900">No Guaranteed Exit</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        An acquisition or public listing may never happen.
                        Investors may be unable to sell their shares for years,
                        or the business may fail and the investment may lose
                        most or all of its value.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <RealityBox type="warning" title="Raising More Money Is Not Always a Sign of Success">
                A company may raise large funding rounds and still struggle
                with weak customer demand, high operating costs or an
                unsustainable business model. The quality of the business
                matters more than the headline investment amount.
              </RealityBox>
            </section>

            {/* 9. Comparison */}
            <section id="vc-vs-other-funding" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="Venture Capital vs Other Funding Options"
                subtitle="Different funding sources solve different business problems."
              />

              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="p-4 font-bold">Funding Type</th>
                        <th className="p-4 font-bold">What the Business Receives</th>
                        <th className="p-4 font-bold">What It Gives in Return</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-blue-50/70">
                        <td className="p-4 font-bold text-blue-800">Venture Capital</td>
                        <td className="p-4 text-slate-700">Investment for growth and expansion.</td>
                        <td className="p-4 text-slate-700">Equity and agreed investor rights.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-slate-900">Bank Loan</td>
                        <td className="p-4 text-slate-700">Borrowed money for business needs.</td>
                        <td className="p-4 text-slate-700">Repayment with interest, under loan terms.</td>
                      </tr>
                      <tr className="bg-slate-50">
                        <td className="p-4 font-bold text-slate-900">Angel Investment</td>
                        <td className="p-4 text-slate-700">Capital, often at an earlier stage.</td>
                        <td className="p-4 text-slate-700">Usually equity or another agreed investment instrument.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-slate-900">Bootstrapping</td>
                        <td className="p-4 text-slate-700">Growth funded through personal funds and business cash flow.</td>
                        <td className="p-4 text-slate-700">No outside equity required, but founders carry the financial burden.</td>
                      </tr>
                      <tr className="bg-slate-50">
                        <td className="p-4 font-bold text-slate-900">Private Equity</td>
                        <td className="p-4 text-slate-700">Investment, often in more established businesses.</td>
                        <td className="p-4 text-slate-700">Ownership and negotiated control or governance rights.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-5 text-base leading-8 text-slate-700">
                The central difference is the type of capital and the
                obligations attached to it. A bank loan creates a repayment
                obligation. Equity funding generally does not require regular
                loan repayments, but founders share ownership and may share
                certain decisions with investors.
              </p>

              <RealityBox>
                Angel investors and venture capital firms can both invest in
                early-stage companies, and their activities sometimes overlap.
                Private equity also has a broad range of investment strategies.
                These categories are useful distinctions, not rigid rules.
              </RealityBox>
            </section>

            {/* 10. Suitability */}
            <section id="when-vc-makes-sense" className="scroll-mt-8">
              <SectionHeading
                number="10"
                title="When Should a Startup Seek Venture Capital?"
                subtitle="The right question is not simply whether a startup can raise money, but whether it should."
              />

              <p className="text-base leading-8 text-slate-700">
                Venture capital may suit a business that has a large market
                opportunity, a scalable product and a realistic plan for using
                substantial capital to grow. It is particularly relevant when
                the business needs significant upfront investment and aims to
                expand faster than its existing cash flow would allow.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="mb-3 flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={21} />
                    <h3 className="font-bold text-slate-900">VC May Make Sense</h3>
                  </div>
                  <ul className="space-y-3 text-sm leading-6 text-slate-700">
                    <li>• The market has significant growth potential.</li>
                    <li>• The product can serve many more customers.</li>
                    <li>• Additional capital can accelerate proven demand.</li>
                    <li>• Founders are comfortable sharing ownership.</li>
                    <li>• The business can pursue a credible path to investor returns.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <div className="mb-3 flex items-center gap-2 text-amber-700">
                    <ShieldAlert size={21} />
                    <h3 className="font-bold text-slate-900">VC May Not Be Suitable</h3>
                  </div>
                  <ul className="space-y-3 text-sm leading-6 text-slate-700">
                    <li>• The business can grow steadily through its own cash flow.</li>
                    <li>• The market is too small for the expected fund returns.</li>
                    <li>• Customer demand is still highly uncertain.</li>
                    <li>• Founders want to retain full ownership and control.</li>
                    <li>• The expected growth does not justify dilution and investor expectations.</li>
                  </ul>
                </div>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Consider a Simple Business Situation
              </h3>
              <p className="mt-3 text-base leading-8 text-slate-700">
                A local bakery has loyal customers, stable sales and enough
                cash flow to open another outlet gradually. It may not need
                venture capital. A technology company building a logistics
                platform for thousands of businesses, however, may need
                substantial funding to develop infrastructure and expand
                quickly. Its growth model could make venture investment more
                relevant.
              </p>

              <RealityBox type="success" title="Choose Funding Based on the Business Model">
                A good funding decision supports the company's actual needs.
                It should not be made only to gain attention, announce a large
                valuation or compete with other startups.
              </RealityBox>
            </section>
<AdSlot />
            {/* 11. Final visualization */}
            <section id="venture-capital-visualization" className="scroll-mt-8">
              <SectionHeading
                number="11"
                title="Practical Visualization: Should You Accept a VC Offer?"
                subtitle="Imagine you are a founder deciding whether to exchange part of your company for investment."
              />

              <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white shadow-lg sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-blue-400/20 px-3 py-1.5 text-xs font-bold text-blue-200">
                      Founder Decision Scenario
                    </span>
                    <h3 className="mt-4 text-2xl font-bold">
                      Your Startup Has an Opportunity
                    </h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-200">
                    <Rocket size={30} />
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
                  Your software startup has paying customers and wants to
                  expand into new cities. An investor offers ₹1 crore in
                  exchange for 20% ownership.
                </p>

                <div className="my-7 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <Wallet className="mb-3 text-cyan-300" size={23} />
                    <p className="text-xs text-blue-200">Investment Offer</p>
                    <p className="mt-1 text-2xl font-bold">₹1 Crore</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <PieChart className="mb-3 text-violet-300" size={23} />
                    <p className="text-xs text-blue-200">Ownership Offered</p>
                    <p className="mt-1 text-2xl font-bold">20%</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <TrendingUp className="mb-3 text-emerald-300" size={23} />
                    <p className="text-xs text-blue-200">Implied Post-Money Value</p>
                    <p className="mt-1 text-2xl font-bold">₹5 Crore</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-bold text-white">
                    Before Accepting, What Should You Examine?
                  </h4>
                  <div className="mt-4 space-y-4">
                    {[
                      {
                        title: "The Use of Money",
                        text: "Will the ₹1 crore fund hiring, product development and customer acquisition with a clear purpose?",
                      },
                      {
                        title: "The Actual Terms",
                        text: "What rights, preferences, board arrangements and future conditions are included in the agreement?",
                      },
                      {
                        title: "The Business Opportunity",
                        text: "Is there enough customer demand and a credible plan to expand into new cities?",
                      },
                      {
                        title: "The Investor Relationship",
                        text: "Can this investor contribute useful experience, connections and support when the business faces difficulty?",
                      },
                    ].map((item, index) => (
                      <div key={item.title} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-400/20 text-sm font-bold text-blue-200">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-bold text-white">{item.title}</p>
                          <p className="mt-1 text-sm leading-6 text-blue-100">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={22} />
                    <div>
                      <h4 className="font-bold text-white">The Better Decision</h4>
                      <p className="mt-2 text-sm leading-7 text-blue-100">
                        Do not accept or reject the offer simply because
                        ₹1 crore sounds attractive. First establish whether
                        the investment can create more long-term value than the
                        ownership and rights you are giving up. Compare the
                        complete agreement with other available funding
                        options.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-8 text-slate-700">
                The lesson is simple: venture capital is a strategic exchange,
                not free money. A founder must evaluate the capital, the
                ownership offered, the investor's contribution and the
                long-term direction of the company together.
              </p>
            </section>

            {/* Conclusion */}
            <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Lightbulb size={23} />
                </div>
                <h2 className="text-2xl font-bold text-slate-950">
                  Understanding the Bigger Picture
                </h2>
              </div>

              <p className="mt-5 text-base leading-8 text-slate-700">
                Venture capital connects investors who are willing to take
                significant risks with startups that have the potential to
                grow. It can provide the capital and support needed to build
                ambitious businesses, but it also involves shared ownership,
                financial expectations and uncertainty.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                For founders, the important decision is not simply how much
                money they can raise. It is whether the investment, investor
                relationship and agreed terms will genuinely help build a
                stronger business over time.
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-blue-200 pt-5 text-sm font-bold text-blue-800">
                <ArrowRight size={17} />
                Capital can accelerate growth, but sound business decisions
                determine what that growth becomes.
              </div>
            </section>

          </article>
        </div>

       
      </div>
    </main>
  );
}
