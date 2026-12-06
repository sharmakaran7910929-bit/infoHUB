
import Link from "next/link";
import {
  Lightbulb,
  BriefcaseBusiness,
  Store,
  TrendingUp,
  Target,
  Users,
  Wallet,
  ShieldCheck,
  Scale,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Rocket,
  RefreshCw,
  ShoppingBag,
  ClipboardList,
  GitBranch,
  Compass,
  ChartNoAxesCombined,
  Handshake,
  Factory,
  CircleDollarSign,
  Sparkles,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Entrepreneur vs Businessperson | Differences, Roles & Reality | PriceTag HUB",
  description:
    "Understand the difference between an entrepreneur and a businessperson, how their roles overlap, how they approach risk and growth, and which mindset fits your goals.",
};

const learningTopics = [
  { id: "core-difference", label: "The Core Difference" },
  { id: "entrepreneur", label: "Who Is an Entrepreneur?" },
  { id: "businessperson", label: "Who Is a Businessperson?" },
  { id: "comparison", label: "Key Differences" },
  { id: "overlap", label: "Where They Overlap" },
  { id: "real-world", label: "Real-World Examples" },
  { id: "reality", label: "The Reality Behind Both Roles" },
  { id: "which-path", label: "Which Path Fits You?" },
];

const comparisonRows = [
  {
    factor: "Main focus",
    entrepreneur: "Creating or developing an opportunity",
    businessperson: "Operating and managing a business",
  },
  {
    factor: "Starting point",
    entrepreneur: "Often begins with an unmet need or new idea",
    businessperson: "May begin with an existing business model",
  },
  {
    factor: "Innovation",
    entrepreneur: "Often searches for new approaches",
    businessperson: "May improve an existing way of working",
  },
  {
    factor: "Risk",
    entrepreneur: "May accept uncertainty while testing an idea",
    businessperson: "May focus on controlling operational and financial risk",
  },
  {
    factor: "Growth",
    entrepreneur: "May aim to create a new market or scale an idea",
    businessperson: "May aim to expand, stabilize, or strengthen operations",
  },
  {
    factor: "Success measures",
    entrepreneur: "Can include validation, adoption, impact, and profitability",
    businessperson: "Can include profit, customer retention, efficiency, and stability",
  },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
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
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

export default function EntrepreneurVsBusinesspersonPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-9 sm:px-9 sm:py-12 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-800">
                <CircleHelp size={15} />
                Business Concepts
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                Entrepreneur
                 vs 
               {" "}<span className="text-blue-700">Business</span> Person
                <span className="mt-2 block text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
                  Creating an opportunity or running a business?
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
                Both may own businesses, earn profits, manage people, and serve
                customers. But their starting points and priorities can be
                different. Understanding this difference helps you decide
                whether you want to build something new, operate an established
                business, or combine both roles.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <Lightbulb size={16} className="text-amber-600" />
                  Opportunity
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <BriefcaseBusiness size={16} className="text-blue-700" />
                  Operations
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <TrendingUp size={16} className="text-emerald-700" />
                  Growth
                </span>
              </div>
            </div>

            {/* HERO CONCEPT DIAGRAM */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-lg shadow-blue-900/5 backdrop-blur-sm sm:p-6">
                <div className="mb-5 text-center">
                  <p className="text-sm font-bold text-slate-900">
                    Two Ways To Approach Business
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Different starting points, connected outcomes
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                      <Lightbulb size={30} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Entrepreneur
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Finds and develops an opportunity
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <BriefcaseBusiness size={30} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Businessperson
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Runs and develops business operations
                    </p>
                  </div>
                </div>

                <div className="flex justify-center py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
                    <ArrowRight size={17} className="rotate-90" />
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Store size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    A Business That Serves Customers
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Value, customers, revenue, and long-term sustainability
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  These are different approaches, not two completely separate
                  types of people.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ON-PAGE LEARNING GUIDE - HIDDEN ON MOBILE */}
        <nav
          aria-label="What you will understand"
          className="mt-7 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block"
        >
          <div className="mb-4 flex items-center gap-2">
            <Compass size={19} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-950">
              What You Will Understand
            </h2>
          </div>
          <p className="mb-5 text-sm leading-6 text-slate-600">
            Follow these topics to understand the distinction, see how the
            roles work in real life, and decide what kind of work suits your
            goals.
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-4">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-center gap-2 text-sm text-slate-700 transition hover:text-blue-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700 group-hover:bg-blue-100">
                  {index + 1}
                </span>
                <span className="border-b border-transparent group-hover:border-blue-300">
                  {topic.label}
                </span>
              </a>
            ))}
          </div>
        </nav>

        {/* CORE DIFFERENCE */}
        <section className="mt-14">
          <SectionHeading
            id="core-difference"
            eyebrow="Start With The Difference"
            title="The Core Difference Between an Entrepreneur and a Businessperson"
            description="The easiest way to understand the difference is to look at what each person is trying to accomplish. One may begin by developing an opportunity; the other may begin by operating a business. In practice, their responsibilities can overlap."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Lightbulb size={25} />
                </div>
                <h3 className="text-xl font-bold text-slate-950">
                  Entrepreneur
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                An entrepreneur identifies a problem, need, or opportunity and
                tries to create a solution that people may find valuable. This
                can involve developing a new product, introducing a different
                service, or changing how an industry works.
              </p>
              <p className="mt-4 rounded-xl bg-white/80 p-3 text-sm font-bold text-amber-900">
                Typical question: "What could be created that does not exist
                yet, or what could be done differently?"
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <BriefcaseBusiness size={25} />
                </div>
                <h3 className="text-xl font-bold text-slate-950">
                  Businessperson
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                A businessperson engages in commercial activity by owning,
                managing, operating, or developing a business. The person may
                use an established business model and concentrate on customers,
                employees, costs, sales, and reliable delivery.
              </p>
              <p className="mt-4 rounded-xl bg-white/80 p-3 text-sm font-bold text-blue-900">
                Typical question: "How can this business operate well, serve
                customers, and remain profitable?"
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
              <CircleHelp className="mt-1 shrink-0 text-blue-700" size={21} />
              <p className="text-sm leading-7 text-slate-700">
                <strong className="text-slate-900">Important:</strong> A
                businessperson can be innovative, and an entrepreneur must
                eventually learn business management. The distinction is about
                the primary approach, not about who is more intelligent,
                hardworking, or successful.
              </p>
            </div>
          </div>
        </section>
<AdSlot/>
        {/* ENTREPRENEUR */}
        <section className="mt-16">
          <SectionHeading
            id="entrepreneur"
            eyebrow="The Opportunity Builder"
            title="Who Is an Entrepreneur?"
            description="An entrepreneur is someone who takes initiative to develop an opportunity into a product, service, or business activity. The idea alone is not enough: it must be tested, developed, and delivered to people who need it."
          />

          <div className="grid items-start gap-7 lg:grid-cols-[1fr_0.85fr]">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Imagine a town where small farmers struggle to transport fresh
                vegetables to nearby markets. An individual notices this
                problem and develops a collection and delivery service that
                connects farmers with local retailers.
              </p>
              <p>
                The person must understand the demand, arrange transport,
                calculate costs, find customers, and test whether the service
                can work financially. This is an entrepreneurial approach
                because the person is developing a business opportunity around
                a problem.
              </p>
              <p>
                Entrepreneurs often work with incomplete information. They
                cannot always know whether customers will accept an idea or
                whether the economics will work. They learn by testing and
                adjusting their approach.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5">
              <h3 className="mb-4 text-base font-bold text-slate-900">
                How an Opportunity Develops
              </h3>
              <div className="space-y-3">
                {[
                  {
                    icon: CircleHelp,
                    title: "Notice a problem",
                    detail: "Farmers cannot reach buyers efficiently.",
                    color: "bg-amber-100 text-amber-700",
                  },
                  {
                    icon: Lightbulb,
                    title: "Develop an idea",
                    detail: "Create a shared collection and delivery service.",
                    color: "bg-orange-100 text-orange-700",
                  },
                  {
                    icon: Target,
                    title: "Test the demand",
                    detail: "Ask farmers and retailers to try a small service.",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: Rocket,
                    title: "Build and improve",
                    detail: "Adjust routes, pricing, and delivery capacity.",
                    color: "bg-emerald-100 text-emerald-700",
                  },
                ].map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step.color}`}>
                        <Icon size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {index + 1}. {step.title}
                        </p>
                        <p className="text-xs leading-5 text-slate-600">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Lightbulb} title="Opportunity Thinking" color="amber">
              Looks for unmet needs, gaps in the market, or ways to improve
              existing solutions.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Experimentation" color="violet">
              Tests assumptions, learns from customer feedback, and changes
              direction when necessary.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Potential Growth" color="green">
              May aim to develop a model that can reach more customers or serve
              a wider market.
            </InfoCard>
          </div>
        </section>

        {/* BUSINESSPERSON */}
        <section className="mt-16">
          <SectionHeading
            id="businessperson"
            eyebrow="The Business Operator"
            title="Who Is a BusinessPerson ?"
            description="A businessperson participates in commercial activity by establishing, owning, managing, or operating a business. The person may build a new business or take responsibility for an already established model."
          />

          <div className="grid items-start gap-7 lg:grid-cols-[0.85fr_1fr]">
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
              <h3 className="mb-4 text-base font-bold text-slate-900">
                What Keeps a Business Running?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: ShoppingBag, title: "Sales", color: "bg-blue-100 text-blue-700" },
                  { icon: Users, title: "Customers", color: "bg-violet-100 text-violet-700" },
                  { icon: Wallet, title: "Costs", color: "bg-amber-100 text-amber-700" },
                  { icon: ClipboardList, title: "Operations", color: "bg-emerald-100 text-emerald-700" },
                  { icon: Handshake, title: "Suppliers", color: "bg-rose-100 text-rose-700" },
                  { icon: ChartNoAxesCombined, title: "Performance", color: "bg-cyan-100 text-cyan-700" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-xl border border-white bg-white/85 p-4 text-center">
                      <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                        <Icon size={20} />
                      </div>
                      <p className="mt-2 text-sm font-bold text-slate-800">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Consider a person who purchases an existing grocery shop from
                its previous owner. The shop already has a location, suppliers,
                customers, and a familiar way of operating.
              </p>
              <p>
                The new owner concentrates on keeping products available,
                managing staff, negotiating with suppliers, maintaining
                accounts, setting prices, and making sure customers return.
              </p>
              <p>
                This is a businessperson's role. The person does not need to
                invent a new business model to create value. Running an
                established business efficiently and responsibly can be a
                meaningful achievement.
              </p>
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p className="font-bold text-blue-950">
                  The central concern is business performance.
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Are customers satisfied? Are expenses controlled? Is stock
                  managed properly? Can the business meet its obligations and
                  remain sustainable?
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="mt-16">
          <SectionHeading
            id="comparison"
            eyebrow="Side-By-Side Understanding"
            title="Entrepreneur vs Businessperson: Key Differences"
            description="The comparison below describes common tendencies. It is not a strict rule: real people may show characteristics of both roles."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-2">
              <div className="bg-amber-50 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <Lightbulb className="text-amber-700" size={20} />
                  <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                    Entrepreneur
                  </h3>
                </div>
              </div>
              <div className="bg-blue-50 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <BriefcaseBusiness className="text-blue-700" size={20} />
                  <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                    Businessperson
                  </h3>
                </div>
              </div>
            </div>

            {comparisonRows.map((row, index) => (
              <div key={row.factor} className="border-t border-slate-200">
                <div className="bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-500 sm:px-5">
                  {row.factor}
                </div>
                <div className="grid grid-cols-2">
                  <div className="border-r border-slate-200 p-4 text-sm leading-6 text-slate-700 sm:p-5">
                    {row.entrepreneur}
                  </div>
                  <div className="p-4 text-sm leading-6 text-slate-700 sm:p-5">
                    {row.businessperson}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            These are general patterns, not universal differences. For example,
            a businessperson may introduce major innovations, while an
            entrepreneur may spend much of the day managing routine operations.
          </p>
        </section>
<AdSlot />
        {/* OVERLAP */}
        <section className="mt-16">
          <SectionHeading
            id="overlap"
            eyebrow="The Important Connection"
            title="Can One Person Be Both an Entrepreneur and a Businessperson?"
            description="Yes. In fact, many business owners move between both roles as their business develops."
          />

          <div className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-blue-50 p-5 sm:p-7">
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div className="rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <Lightbulb size={28} />
                </div>
                <h3 className="mt-3 font-bold text-slate-950">
                  Entrepreneurial Role
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Finds a customer need and develops a new business opportunity.
                </p>
              </div>

              <div className="flex justify-center text-violet-600">
                <RefreshCw size={30} className="rotate-90 md:rotate-0" />
              </div>

              <div className="rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <BriefcaseBusiness size={28} />
                </div>
                <h3 className="mt-3 font-bold text-slate-950">
                  Businessperson Role
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Manages people, finances, customers, and everyday operations.
                </p>
              </div>
            </div>

            <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <GitBranch size={25} />
              </div>
              <p className="mt-3 font-bold text-slate-950">
                One Person, Two Sets of Responsibilities
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                The same owner can develop new opportunities while also
                maintaining a stable, well-managed business.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            <p>
              Imagine someone who starts a small bakery after noticing demand
              for healthier bread. At first, the person experiments with
              recipes, tests customer interest, and creates a new offering.
              That is the entrepreneurial side.
            </p>
            <p>
              Once the bakery is operating, the owner must also manage
              ingredients, staff, customer orders, cash flow, hygiene, and
              daily sales. That is the businessperson side.
            </p>
            <p>
              The roles do not disappear when the business grows. The owner
              may continue developing new products while managing an expanding
              operation.
            </p>
          </div>
        </section>

        {/* REAL WORLD */}
        <section className="mt-16">
          <SectionHeading
            id="real-world"
            eyebrow="Beyond Definitions"
            title="Real-World Examples: How the Difference Appears"
            description="Look at the decisions people make in ordinary business situations. Their actions reveal whether they are primarily developing an opportunity, operating a business, or doing both."
          />

          <div className="space-y-5">
            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.36fr_0.64fr]">
              <div className="flex flex-col justify-center bg-amber-50 p-5 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Factory size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  A New Food Product
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Developing a new market opportunity
                </p>
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-sm leading-7 text-slate-700">
                  A person notices that people in a nearby area have limited
                  access to affordable, ready-to-cook traditional food. They
                  research demand, develop a product, test packaging, and
                  approach local shops.
                </p>
                <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-950">
                  <strong>Entrepreneurial focus:</strong> Identifying demand
                  and creating a product that may solve the problem.
                </div>
              </div>
            </div>

            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.36fr_0.64fr]">
              <div className="flex flex-col justify-center bg-blue-50 p-5 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Store size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  An Established Retail Shop
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Managing an existing operation
                </p>
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-sm leading-7 text-slate-700">
                  A person takes over a running retail shop. They review
                  inventory, improve supplier arrangements, monitor sales,
                  train staff, and maintain customer relationships.
                </p>
                <div className="mt-4 rounded-xl bg-blue-50 p-3 text-sm leading-6 text-blue-950">
                  <strong>Businessperson focus:</strong> Making an established
                  business operate efficiently and serve customers consistently.
                </div>
              </div>
            </div>

            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.36fr_0.64fr]">
              <div className="flex flex-col justify-center bg-emerald-50 p-5 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <TrendingUp size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  Expanding a Local Business
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Combining both approaches
                </p>
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-sm leading-7 text-slate-700">
                  A successful repair-shop owner notices demand for a service
                  that nearby customers cannot easily access. They introduce a
                  mobile repair service while continuing to manage the original
                  shop.
                </p>
                <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">
                  <strong>Both roles:</strong> The owner develops a new
                  opportunity and manages the existing business.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REALITY */}
        <section className="mt-16">
          <SectionHeading
            id="reality"
            eyebrow="What People Often Miss"
            title="The Reality: Neither Role Guarantees Success"
            description="Business success is not determined by the label someone uses. It depends on whether customers receive value, the business can manage its costs, and the people responsible can make sound decisions."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={ShieldCheck} title="An Idea Is Not a Business" color="amber">
              A promising idea still needs customer demand, reliable delivery,
              workable costs, and a way to earn revenue. People may like an
              idea without being willing to pay for it.
            </InfoCard>
            <InfoCard icon={Wallet} title="Revenue Is Not Profit" color="blue">
              A shop may generate high sales but still struggle because of
              rent, salaries, inventory costs, loan payments, or poor pricing.
            </InfoCard>
            <InfoCard icon={Scale} title="Risk Must Be Managed" color="violet">
              Taking risks does not mean ignoring financial limits. Testing
              demand and understanding potential losses are important parts of
              responsible business decisions.
            </InfoCard>
            <InfoCard icon={Users} title="Customers Decide Whether Value Exists" color="green">
              A product may seem excellent to its creator, but the market
              decides whether it solves a real problem well enough to be
              purchased and used.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <CircleHelp size={23} className="mt-1 shrink-0 text-rose-700" />
              <div>
                <h3 className="font-bold text-slate-950">
                  A Common Misunderstanding
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  It is incorrect to assume that every entrepreneur is a
                  visionary and every businessperson simply follows old methods.
                  Some entrepreneurs struggle with daily management. Some
                  businesspeople introduce major improvements and build
                  successful new markets. Real business ability is not limited
                  to one label.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* WHICH PATH */}
        <section className="mt-16">
          <SectionHeading
            id="which-path"
            eyebrow="Apply The Understanding"
            title="Which Path May Be Right for You?"
            description="Your preferred way of working can help you understand which role you may enjoy. You do not need to choose a permanent identity; your responsibilities may change over time."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Lightbulb size={25} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950">
                You May Prefer the Entrepreneurial Path If...
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "You frequently notice problems that could be solved differently.",
                  "You enjoy developing and testing new ideas.",
                  "You can work through uncertainty and learn from setbacks.",
                  "You want to create a new product, service, or business model.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-amber-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <BriefcaseBusiness size={25} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950">
                You May Prefer the Businessperson Path If...
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "You enjoy managing people, resources, and daily activities.",
                  "You like improving systems and controlling operating costs.",
                  "You value customer service and consistent delivery.",
                  "You want to develop or manage an established business.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm leading-7 text-slate-700">
              <strong className="text-slate-950">A practical suggestion:</strong>{" "}
              Before investing heavily, understand the customers, costs,
              competition, legal requirements, and your own ability to manage
              the work. Starting small and learning from actual demand can be
              more useful than choosing a title first.
            </p>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Put It Into Practice"
            title="A Situation to Help You See the Difference"
            description="Imagine you have noticed that people in your town struggle to find fresh vegetables after work. What happens next can show how the two roles connect."
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-900 to-blue-950 px-5 py-6 text-white sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-200">
                    Your Business Situation
                  </p>
                  <h3 className="text-xl font-bold">
                    An Everyday Customer Problem
                  </h3>
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
                Customers want fresh vegetables in the evening, but most local
                sellers close before they return from work.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              <div className="border-b border-slate-200 p-5 sm:p-6 md:border-b-0 md:border-r">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                    <Lightbulb size={20} />
                  </div>
                  <h4 className="font-bold text-slate-950">
                    First: Think Like an Entrepreneur
                  </h4>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">1</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Talk to customers and check whether this is a genuine
                      problem.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">2</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Develop an evening delivery or collection service.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">3</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Test the idea with a small group before expanding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <BriefcaseBusiness size={20} />
                  </div>
                  <h4 className="font-bold text-slate-950">
                    Then: Think Like a Businessperson
                  </h4>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">1</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Arrange suppliers, delivery staff, and customer orders.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">2</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Calculate prices, transport costs, and operating expenses.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">3</span>
                    <p className="text-sm leading-6 text-slate-700">
                      Maintain quality, solve customer issues, and monitor
                      profitability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 text-center sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Sparkles size={25} />
              </div>
              <h4 className="mt-3 text-lg font-bold text-slate-950">
                The Real Outcome: Both Mindsets Work Together
              </h4>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-700">
                You identify an opportunity, test it, and then manage the
                service responsibly. The entrepreneurial approach helps you
                create something valuable; business management helps you keep
                delivering that value.
              </p>
            </div>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="mt-14 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">
            Final Understanding
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            An entrepreneur is commonly associated with identifying and
            developing opportunities, while a businessperson is associated
            with owning, managing, or operating commercial activities. However,
            these roles are not mutually exclusive. A person who creates a new
            business must also learn how to manage it, and an experienced
            businessperson can become an entrepreneur by developing new
            products, services, or markets.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            The useful question is not which title sounds better. It is
            whether you can recognize a real customer need, create something
            valuable, manage resources responsibly, and build an activity that
            can sustain itself.
          </p>
        </section>

      </div>
    </main>
  );
}
