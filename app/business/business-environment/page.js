import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Users,
  Lightbulb,
  Factory,
  Globe,
  Store,
  Handshake,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Target,
  Settings,
  Scale,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Banknote,
  Network,
  Truck,
  Landmark,
  Leaf,
  Cpu,
  Gavel,
  BarChart3,
  Search,
  ShoppingCart,
  Package,
  ChartNoAxesCombined,
  UsersRound,
  Megaphone,
  MapPin,
  HeartHandshake,
  Cloud,
  Building,
  CalendarDays,
  CircleDollarSign,
  Activity,
  Compass,
  Factory as FactoryIcon,
  FileText,
  Calculator,
  Lightbulb as IdeaIcon,
  Clock,
  ShieldAlert,
  Zap,
  Globe2,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Business Environment | Meaning, Types, Factors & Real-World Examples | PriceTag HUB",
  description:
    "Understand the business environment, internal and external factors, PESTLE and SWOT analysis, real-world examples, business risks and how to make better decisions when conditions change.",
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  description,
  example,
  color = "blue",
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={21} />
      </div>

      <h3 className="text-lg font-bold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>

      {example && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Practical Example
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-700">{example}</p>
        </div>
      )}
    </div>
  );
}

function FactorCard({ icon: Icon, title, description, impact, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    emerald: "bg-emerald-100 text-emerald-700",
    orange: "bg-orange-100 text-orange-700",
    rose: "bg-rose-100 text-rose-700",
    cyan: "bg-cyan-100 text-cyan-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${colors[color]}`}
      >
        <Icon size={20} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {impact && (
        <div className="mt-3 border-t border-slate-100 pt-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Business Impact
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-700">{impact}</p>
        </div>
      )}
    </div>
  );
}

const learningTopics = [
  {
    title: "Meaning Of Business Environment",
    description: "Understand the conditions surrounding a business.",
    href: "#meaning-of-business-environment",
    icon: Lightbulb,
  },
  {
    title: "Internal And External Environment",
    description: "Identify factors inside and outside an organisation.",
    href: "#internal-and-external-environment",
    icon: Building2,
  },
  {
    title: "External Business Environment Factors",
    description: "Explore economic, social, political and other influences.",
    href: "#external-environment-factors",
    icon: Globe,
  },
  {
    title: "PESTLE Analysis",
    description: "Study six major forces that can influence business decisions.",
    href: "#pestle-analysis",
    icon: ChartNoAxesCombined,
  },
  {
    title: "SWOT Analysis",
    description: "Connect internal strengths and weaknesses with external opportunities and threats.",
    href: "#swot-analysis",
    icon: Target,
  },
  {
    title: "Real-World Business Examples",
    description: "See how changing conditions affect actual business operations.",
    href: "#real-world-examples",
    icon: Store,
  },
  {
    title: "Impact, Opportunities And Risks",
    description: "Understand how businesses respond to environmental changes.",
    href: "#business-impact-and-risks",
    icon: ShieldCheck,
  },
  {
    title: "Practical Decision Visualization",
    description: "Apply environmental analysis to a business situation.",
    href: "#business-environment-visualization",
    icon: Compass,
  },
];

export default function BusinessEnvironmentPage() {
  return (
    <main className="bg-white text-left">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Hero Section */}
        <section className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
                <BriefcaseBusiness size={16} />
                Business Concepts
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Understanding The{" "}
                <span className="text-blue-700">Business Environment</span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-bold leading-8 text-slate-700">
                Why do some businesses grow while others struggle when
                conditions change?
              </p>

              <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                Every business operates within a changing environment. Customer
                preferences, technology, competition, government policies,
                economic conditions and even weather can influence how a
                business performs.
              </p>

              <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                Understanding the business environment helps organisations
                recognise opportunities, prepare for risks and make decisions
                before external changes create serious problems.
              </p>

              <a
                href="#meaning-of-business-environment"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                Explore Business Environment
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-md sm:p-6">
                <div className="mb-5 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    The Business Environment
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Multiple forces influence one business
                  </p>
                </div>

                <div className="relative flex items-center justify-center py-3">
                  <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-blue-200" />
                  <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-200" />

                  <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-800 shadow-sm">
                    <Building2 size={28} />
                    <span className="mt-1 text-xs font-bold">BUSINESS</span>
                  </div>

                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-700 shadow-sm">
                    <Landmark size={21} />
                  </div>
                  <div className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700 shadow-sm">
                    <Users size={21} />
                  </div>
                  <div className="absolute bottom-0 left-0 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-orange-700 shadow-sm">
                    <Wallet size={21} />
                  </div>
                  <div className="absolute bottom-0 right-0 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-700 shadow-sm">
                    <Cpu size={21} />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-violet-50 px-3 py-2 text-center text-xs font-bold text-violet-700">
                    Government
                  </div>
                  <div className="rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs font-bold text-emerald-700">
                    Customers
                  </div>
                  <div className="rounded-lg bg-orange-50 px-3 py-2 text-center text-xs font-bold text-orange-700">
                    Economy
                  </div>
                  <div className="rounded-lg bg-cyan-50 px-3 py-2 text-center text-xs font-bold text-cyan-700">
                    Technology
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-2 -z-10 h-24 w-24 rounded-full bg-blue-200/60 blur-2xl" />
              <div className="absolute -left-4 -top-3 -z-10 h-24 w-24 rounded-full bg-indigo-200/60 blur-2xl" />
            </div>
          </div>
        </section>

        {/* What You Will Understand - On Page Guide */}
        <section className="mt-8 hidden md:block">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Learning Guide
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore the important parts of the topic and jump directly to
                the explanation you need.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {learningTopics.map((topic) => {
                const Icon = topic.icon;

                return (
                  <a
                    key={topic.href}
                    href={topic.href}
                    className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm transition group-hover:bg-blue-100">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {topic.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                      Explore <ArrowUpRight size={13} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Meaning */}
        <section className="mt-12" id="meaning-of-business-environment">
          <SectionHeading
            eyebrow="Start With The Meaning"
            title="What Is A Business Environment?"
            description="The business environment refers to the internal and external conditions, forces and influences that affect how a business operates and makes decisions."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4 leading-7 text-slate-700">
              <p>
                A business does not operate in isolation. It depends on
                customers, employees, suppliers, financial institutions,
                government rules, technology and many other factors.
              </p>

              <p>
                Some of these factors exist inside the organisation and can
                often be managed directly. Others come from outside and may be
                difficult or impossible for a business to control.
              </p>

              <p>
                For example, a restaurant can control its menu, staff training
                and customer service. However, it cannot directly control food
                inflation, new government regulations, a nearby competitor or
                a sudden change in customer preferences.
              </p>

              <p>
                These surrounding conditions collectively form the business
                environment. Understanding them helps managers decide what to
                change, what to protect and where new opportunities may exist.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <Compass size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  A Simple Way To Think About It
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ["Inside The Business", "People, money, management and resources."],
                  ["Around The Business", "Customers, competitors, suppliers and markets."],
                  ["Beyond The Business", "Economy, laws, society, technology and nature."],
                  ["Business Response", "Decisions, changes, planning and adaptation."],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{title}</p>
                      <p className="text-sm leading-5 text-slate-600">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border-l-4 border-blue-500 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">Think About This</p>
            <p className="mt-1 leading-7 text-slate-700">
              If electricity prices increase, a factory may face higher
              production costs. If customers start preferring online shopping,
              a traditional retailer may need to develop an online sales
              channel. The environment changes, and the business must decide
              how to respond.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Internal and external environment */}
        <section className="mt-12" id="internal-and-external-environment">
          <SectionHeading
            eyebrow="Two Important Dimensions"
            title="Internal Vs External Business Environment"
            description="The first step in understanding business conditions is identifying whether a factor comes from within the organisation or outside it."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-blue-100">
              <div className="bg-blue-50 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <Building2 size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Internal Environment
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Conditions and resources within the organisation that
                  influence its performance.
                </p>
              </div>

              <div className="space-y-4 p-5">
                <FactorCard
                  icon={Users}
                  title="Employees And Skills"
                  description="The experience, knowledge, motivation and productivity of the workforce."
                  impact="Skilled employees can improve quality, customer experience and efficiency."
                  color="blue"
                />
                <FactorCard
                  icon={Wallet}
                  title="Financial Resources"
                  description="Available capital, cash flow, savings, debt and ability to fund operations."
                  impact="Limited cash may restrict expansion, inventory purchases or timely payments."
                  color="emerald"
                />
                <FactorCard
                  icon={Settings}
                  title="Management And Culture"
                  description="Leadership style, decision-making, communication and workplace behaviour."
                  impact="Poor management can create delays, conflict and inconsistent service."
                  color="violet"
                />
                <FactorCard
                  icon={Factory}
                  title="Technology And Operations"
                  description="Equipment, systems, production methods and internal processes."
                  impact="Efficient processes can reduce waste and improve delivery speed."
                  color="orange"
                />
                <FactorCard
                  icon={Target}
                  title="Brand And Business Strategy"
                  description="The organisation's reputation, goals, positioning and competitive approach."
                  impact="A trusted brand may attract customers more easily than an unknown competitor."
                  color="cyan"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-violet-100">
              <div className="bg-violet-50 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm">
                  <Globe size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  External Environment
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Conditions outside the organisation that can influence its
                  activities, even when the business cannot control them.
                </p>
              </div>

              <div className="space-y-4 p-5">
                <FactorCard
                  icon={UsersRound}
                  title="Customers"
                  description="Customer needs, purchasing power, preferences and expectations."
                  impact="A change in customer preferences can reduce demand for an existing product."
                  color="blue"
                />
                <FactorCard
                  icon={Handshake}
                  title="Competitors"
                  description="Other businesses offering similar products or alternative solutions."
                  impact="A competitor's lower price or better service may affect sales."
                  color="rose"
                />
                <FactorCard
                  icon={Truck}
                  title="Suppliers"
                  description="Availability, pricing, reliability and quality of materials or services."
                  impact="A supply shortage can delay production and increase costs."
                  color="orange"
                />
                <FactorCard
                  icon={Landmark}
                  title="Government And Laws"
                  description="Policies, taxation, regulations, licences and legal requirements."
                  impact="A new rule may require changes in packaging, reporting or operations."
                  color="violet"
                />
                <FactorCard
                  icon={Activity}
                  title="Economic And Social Conditions"
                  description="Inflation, interest rates, employment, population trends and social behaviour."
                  impact="Lower household purchasing power may reduce demand for non-essential products."
                  color="emerald"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold text-slate-900">
              Can A Business Control Its Environment?
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              A business can directly manage many internal factors, but it
              usually has limited control over external forces. It can,
              however, monitor those forces, prepare alternatives and adapt its
              strategy. For example, a retailer cannot control inflation, but
              it can review suppliers, reduce avoidable waste and reconsider
              its product range.
            </p>
          </div>
        </section>

        {/* External factors */}
        <section className="mt-12" id="external-environment-factors">
          <SectionHeading
            eyebrow="Forces Outside The Organisation"
            title="Major External Factors Affecting Business"
            description="External influences come from different directions. A business needs to understand how they affect customers, costs, operations and future opportunities."
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={TrendingUp}
              title="Economic Factors"
              description="Inflation, interest rates, income levels, employment, currency movements and economic growth influence spending and business costs."
              example="When inflation increases, a restaurant may face higher ingredient costs while customers become more price-sensitive."
              color="blue"
            />
            <InfoCard
              icon={Users}
              title="Social And Cultural Factors"
              description="Lifestyle, education, demographics, traditions, health awareness and changing consumer expectations influence demand."
              example="Growing interest in healthier food may create opportunities for businesses offering nutritious meals."
              color="violet"
            />
            <InfoCard
              icon={Cpu}
              title="Technological Factors"
              description="Automation, artificial intelligence, digital payments, internet access and new production methods can change how businesses operate."
              example="Digital ordering can help a small restaurant receive orders without relying only on walk-in customers."
              color="cyan"
            />
            <InfoCard
              icon={Landmark}
              title="Political Factors"
              description="Government stability, public policy, trade policy, taxation priorities and political decisions can influence business conditions."
              example="A change in import policy may affect businesses that depend on imported components."
              color="indigo"
            />
            <InfoCard
              icon={Gavel}
              title="Legal Factors"
              description="Employment rules, consumer protection, licensing, competition laws, tax requirements and data protection obligations affect operations."
              example="A business collecting customer information may need to follow applicable data protection requirements."
              color="orange"
            />
            <InfoCard
              icon={Leaf}
              title="Environmental Factors"
              description="Climate, natural resources, pollution, energy availability, waste management and sustainability expectations can influence business decisions."
              example="A business facing water shortages may need to change its production or cleaning processes."
              color="emerald"
            />
            <InfoCard
              icon={Globe2}
              title="Global Factors"
              description="International competition, global supply chains, foreign markets, exchange rates and international events can affect local businesses."
              example="A rise in global shipping costs may increase the cost of imported products."
              color="rose"
            />
            <InfoCard
              icon={MapPin}
              title="Geographical Factors"
              description="Location, climate, transport links, infrastructure and access to markets influence the practical operation of a business."
              example="A shop near a busy transport hub may attract a different customer base from one in a residential area."
              color="amber"
            />
            <InfoCard
              icon={Handshake}
              title="Competitive Factors"
              description="New entrants, substitute products, market concentration, pricing pressure and competitors' strategies influence business performance."
              example="A local shop may need to improve service when a large retailer opens nearby."
              color="blue"
            />
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">
              Why These Factors Are Connected
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              External factors rarely work alone. For example, a new technology
              may change customer expectations, encourage competitors to
              improve their services and force existing businesses to invest
              in new systems. A single change can create several effects across
              the market.
            </p>
          </div>
        </section>
<AdSlot />
        {/* PESTLE */}
        <section className="mt-12" id="pestle-analysis">
          <SectionHeading
            eyebrow="A Practical Analysis Tool"
            title="What Is PESTLE Analysis?"
            description="PESTLE is a framework businesses use to examine six major external forces that may influence their decisions and future performance."
          />

          <p className="mb-6 max-w-3xl leading-7 text-slate-700">
            Instead of reacting to every market change without a plan, a
            business can use PESTLE to organise its research. It helps managers
            ask better questions about the wider environment before making
            important decisions.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={Landmark}
              title="P — Political"
              description="Government priorities, public policy, political stability and trade decisions."
              example="Could a change in import policy affect the availability of raw materials?"
              color="blue"
            />
            <InfoCard
              icon={Banknote}
              title="E — Economic"
              description="Inflation, interest rates, income, employment, exchange rates and economic growth."
              example="Will rising costs reduce the amount customers are willing to spend?"
              color="emerald"
            />
            <InfoCard
              icon={Users}
              title="S — Social"
              description="Population, lifestyle, education, culture, demographics and consumer preferences."
              example="Are customers becoming more interested in convenience or healthier products?"
              color="violet"
            />
            <InfoCard
              icon={Cpu}
              title="T — Technological"
              description="Innovation, automation, digital systems, research and new ways of delivering products."
              example="Can online ordering or automation improve business efficiency?"
              color="cyan"
            />
            <InfoCard
              icon={Gavel}
              title="L — Legal"
              description="Business regulations, employment laws, licences, consumer rights and compliance obligations."
              example="Does a new regulation require changes to the business process?"
              color="orange"
            />
            <InfoCard
              icon={Leaf}
              title="E — Environmental"
              description="Climate conditions, resource availability, energy, waste and sustainability pressures."
              example="Could water shortages or extreme weather disrupt production?"
              color="emerald"
            />
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Visualising The PESTLE Framework
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Think of the business in the centre, surrounded by six external
              forces that need to be monitored.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
                <Landmark className="mx-auto text-blue-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Political</p>
                <p className="mt-1 text-xs text-slate-600">Policies And Government</p>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                <Banknote className="mx-auto text-emerald-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Economic</p>
                <p className="mt-1 text-xs text-slate-600">Money And Markets</p>
              </div>
              <div className="rounded-xl border border-violet-100 bg-violet-50 p-4 text-center">
                <Users className="mx-auto text-violet-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Social</p>
                <p className="mt-1 text-xs text-slate-600">People And Behaviour</p>
              </div>
              <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-4 text-center">
                <Cpu className="mx-auto text-cyan-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Technological</p>
                <p className="mt-1 text-xs text-slate-600">Innovation And Systems</p>
              </div>
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4 text-center">
                <Gavel className="mx-auto text-orange-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Legal</p>
                <p className="mt-1 text-xs text-slate-600">Rules And Compliance</p>
              </div>
              <div className="rounded-xl border border-rose-100 bg-rose-50 p-4 text-center">
                <Leaf className="mx-auto text-rose-700" size={25} />
                <p className="mt-2 font-bold text-slate-900">Environmental</p>
                <p className="mt-1 text-xs text-slate-600">Climate And Resources</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-900 p-4 text-center text-white">
              <Building2 className="mx-auto text-blue-300" size={25} />
              <p className="mt-2 font-bold">Business Decisions</p>
              <p className="mt-1 text-xs text-slate-300">
                Monitor changes, assess impact and adapt the strategy
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">
              When Should A Business Use PESTLE?
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              PESTLE is useful when entering a new market, launching a product,
              planning expansion, reviewing business risks or evaluating
              changes in the external environment. It is a structured way to
              think, not a guarantee that future events can be predicted.
            </p>
          </div>
        </section>

        {/* SWOT */}
        <section className="mt-12" id="swot-analysis">
          <SectionHeading
            eyebrow="Connect Internal And External Factors"
            title="What Is SWOT Analysis?"
            description="SWOT analysis helps a business examine its strengths, weaknesses, opportunities and threats before deciding what action to take."
          />

          <p className="mb-6 max-w-3xl leading-7 text-slate-700">
            SWOT is especially useful because it separates factors within the
            organisation from conditions outside it. Strengths and weaknesses
            are internal. Opportunities and threats are external.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700">
                  <CheckCircle2 size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Strengths</h3>
                  <p className="text-xs font-bold uppercase text-emerald-700">
                    Internal — Positive
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Advantages or capabilities that help the business perform
                better than its competitors.
              </p>
              <p className="mt-3 rounded-lg bg-white p-3 text-sm text-slate-700">
                Example: A restaurant has experienced chefs, a trusted local
                reputation and loyal customers.
              </p>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-rose-700">
                  <AlertCircle size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Weaknesses</h3>
                  <p className="text-xs font-bold uppercase text-rose-700">
                    Internal — Negative
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Limitations within the business that may reduce its
                effectiveness or competitiveness.
              </p>
              <p className="mt-3 rounded-lg bg-white p-3 text-sm text-slate-700">
                Example: The restaurant has limited seating, poor inventory
                management or insufficient working capital.
              </p>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-700">
                  <TrendingUp size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Opportunities</h3>
                  <p className="text-xs font-bold uppercase text-blue-700">
                    External — Positive
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Conditions outside the business that may create new ways to
                grow or improve performance.
              </p>
              <p className="mt-3 rounded-lg bg-white p-3 text-sm text-slate-700">
                Example: More offices open nearby, creating demand for
                convenient lunch delivery.
              </p>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orange-700">
                  <ShieldAlert size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Threats</h3>
                  <p className="text-xs font-bold uppercase text-orange-700">
                    External — Negative
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Outside conditions that may create problems, increase costs or
                reduce the business's ability to compete.
              </p>
              <p className="mt-3 rounded-lg bg-white p-3 text-sm text-slate-700">
                Example: A new restaurant enters the area, food prices rise or
                customer demand declines.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <div className="bg-slate-900 p-4 text-white">
              <h3 className="font-bold">SWOT At A Glance</h3>
              <p className="mt-1 text-sm text-slate-300">
                Four perspectives for understanding business position
              </p>
            </div>
            <div className="grid grid-cols-2">
              <div className="border-b border-r border-slate-200 bg-emerald-50 p-4">
                <p className="text-sm font-bold text-emerald-800">Strengths</p>
                <p className="mt-1 text-xs text-slate-600">Internal advantage</p>
              </div>
              <div className="border-b border-slate-200 bg-rose-50 p-4">
                <p className="text-sm font-bold text-rose-800">Weaknesses</p>
                <p className="mt-1 text-xs text-slate-600">Internal limitation</p>
              </div>
              <div className="border-r border-slate-200 bg-blue-50 p-4">
                <p className="text-sm font-bold text-blue-800">Opportunities</p>
                <p className="mt-1 text-xs text-slate-600">External possibility</p>
              </div>
              <div className="bg-orange-50 p-4">
                <p className="text-sm font-bold text-orange-800">Threats</p>
                <p className="mt-1 text-xs text-slate-600">External risk</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold text-slate-900">
              PESTLE Vs SWOT: What Is The Difference?
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              PESTLE focuses on understanding the wider external environment.
              SWOT combines internal strengths and weaknesses with external
              opportunities and threats. A business may use PESTLE research to
              identify external changes and then include the most relevant
              findings in its SWOT analysis.
            </p>
          </div>
        </section>

        {/* Real-world examples */}
        <section className="mt-12" id="real-world-examples">
          <SectionHeading
            eyebrow="Understand Through Everyday Situations"
            title="Real-World Examples Of Business Environment"
            description="Environmental changes affect different businesses in different ways. The same event can create an opportunity for one business and a challenge for another."
          />

          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-blue-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                    <Store size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Local Grocery Store
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A small retailer dealing with changing prices and customer
                    preferences.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Environmental Change
                  </p>
                  <p className="mt-1 leading-6 text-slate-700">
                    Wholesale prices increase, while customers become more
                    careful about their spending.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-rose-50 p-3">
                      <p className="text-sm font-bold text-rose-800">Challenge</p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Higher purchase costs and pressure on profit margins.
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-sm font-bold text-emerald-800">
                        Possible Response
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Review suppliers, reduce waste and offer products at
                        different price points.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-violet-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm">
                    <Cpu size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Traditional Retailer
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A physical shop facing changes in customer shopping habits.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Environmental Change
                  </p>
                  <p className="mt-1 leading-6 text-slate-700">
                    More customers begin searching for products online and
                    expect convenient digital payment and delivery options.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-rose-50 p-3">
                      <p className="text-sm font-bold text-rose-800">Challenge</p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        The shop may lose customers who prefer online ordering.
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-sm font-bold text-emerald-800">
                        Possible Response
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Introduce online product listings, digital payments
                        and local delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-emerald-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <Factory size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    A Manufacturing Company
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A factory depending on materials, energy and transport.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Environmental Change
                  </p>
                  <p className="mt-1 leading-6 text-slate-700">
                    Energy prices rise and a supplier experiences a delay in
                    delivering important raw materials.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-rose-50 p-3">
                      <p className="text-sm font-bold text-rose-800">Challenge</p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Production becomes more expensive and delivery
                        schedules may be affected.
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-sm font-bold text-emerald-800">
                        Possible Response
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Review energy use, identify alternative suppliers and
                        improve inventory planning.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-orange-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-700 shadow-sm">
                    <ShoppingCart size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    An Online Seller
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    An e-commerce business responding to new market
                    opportunities.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Environmental Change
                  </p>
                  <p className="mt-1 leading-6 text-slate-700">
                    More customers become comfortable purchasing through
                    websites and digital payment systems.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-sm font-bold text-emerald-800">
                        Opportunity
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Reach customers beyond the immediate local area.
                      </p>
                    </div>
                    <div className="rounded-lg bg-blue-50 p-3">
                      <p className="text-sm font-bold text-blue-800">
                        Possible Response
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Improve the website, product information, delivery
                        arrangements and customer support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-cyan-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-cyan-700 shadow-sm">
                    <Leaf size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    An Agricultural Business
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A business affected by climate and natural resources.
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Environmental Change
                  </p>
                  <p className="mt-1 leading-6 text-slate-700">
                    Unusual rainfall or water shortages affect crop production
                    and the availability of agricultural inputs.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-rose-50 p-3">
                      <p className="text-sm font-bold text-rose-800">Challenge</p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Production uncertainty, changing costs and possible
                        supply interruptions.
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-sm font-bold text-emerald-800">
                        Possible Response
                      </p>
                      <p className="mt-1 text-sm leading-5 text-slate-700">
                        Consider water management, crop planning, storage and
                        suitable risk protection.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Impact */}
        <section className="mt-12" id="business-impact-and-risks">
          <SectionHeading
            eyebrow="Why Environmental Awareness Matters"
            title="How Does The Business Environment Affect Organisations?"
            description="Changes in the environment can influence nearly every important business decision, from pricing and hiring to investment, product development and expansion."
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={CircleDollarSign}
              title="Pricing And Profitability"
              description="Changes in raw material costs, wages, taxes and customer purchasing power may require businesses to reconsider their prices."
              example="A restaurant may need to adjust its menu prices when ingredient costs increase."
              color="orange"
            />
            <InfoCard
              icon={Users}
              title="Customer Demand"
              description="Lifestyle, income, demographics and preferences influence what customers buy and how often they buy it."
              example="Demand for a product may decline when customers shift towards a more convenient alternative."
              color="blue"
            />
            <InfoCard
              icon={Factory}
              title="Production And Operations"
              description="Technology, supplier availability, infrastructure and environmental conditions influence how products and services are delivered."
              example="A factory may change its production schedule when a key component is unavailable."
              color="emerald"
            />
            <InfoCard
              icon={TrendingUp}
              title="Growth And Expansion"
              description="Market demand, competition, infrastructure and government policies can affect whether expansion is practical."
              example="A business may delay opening another branch if local demand is uncertain."
              color="violet"
            />
            <InfoCard
              icon={ShieldCheck}
              title="Business Risk"
              description="Legal changes, economic instability, cyber threats and supply disruptions can create operational and financial risks."
              example="A company may need stronger data security when it begins collecting more customer information."
              color="rose"
            />
            <InfoCard
              icon={Lightbulb}
              title="Innovation And New Opportunities"
              description="New technologies, changing needs and market gaps can create opportunities for new products and services."
              example="A business may introduce digital ordering when customers increasingly prefer online convenience."
              color="cyan"
            />
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">
              Opportunity For One Business, Threat For Another
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              The growth of online shopping may create an opportunity for an
              online seller but a competitive challenge for a traditional shop
              that has no digital presence. The environmental change is similar;
              its effect depends on the business model, resources and ability
              to respond.
            </p>
          </div>
        </section>

        {/* Environmental scanning */}
        <section className="mt-12" id="environmental-scanning">
          <SectionHeading
            eyebrow="Stay Aware Before Problems Grow"
            title="What Is Environmental Scanning?"
            description="Environmental scanning is the ongoing process of observing, collecting and analysing information about factors that may affect a business."
          />

          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                <Search size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                What Should A Business Monitor?
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Customer feedback and changing preferences",
                  "Competitor prices, products and activities",
                  "Supplier reliability and input costs",
                  "Government announcements and applicable rules",
                  "Economic indicators and market conditions",
                  "Technology developments and new alternatives",
                  "Environmental conditions and resource availability",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-5 text-slate-700">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="space-y-4">
                {[
                  {
                    icon: Search,
                    title: "1. Collect Information",
                    description:
                      "Observe customer behaviour, industry news, competitors, suppliers and relevant official announcements.",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: BarChart3,
                    title: "2. Identify Important Changes",
                    description:
                      "Separate major developments from minor events and identify patterns that could affect the business.",
                    color: "bg-violet-100 text-violet-700",
                  },
                  {
                    icon: Target,
                    title: "3. Assess Business Impact",
                    description:
                      "Estimate how each change may affect sales, costs, customers, operations and business risks.",
                    color: "bg-orange-100 text-orange-700",
                  },
                  {
                    icon: Settings,
                    title: "4. Decide And Respond",
                    description:
                      "Choose an appropriate action, assign responsibility and review whether the response is working.",
                    color: "bg-emerald-100 text-emerald-700",
                  },
                ].map((step) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${step.color}`}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{step.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-5">
            <h3 className="font-bold text-slate-900">
              Important Reality Check
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              Environmental scanning does not mean predicting every future
              event. It means staying informed, recognising warning signs and
              preparing sensible responses. Even a small business can do this
              through customer conversations, supplier updates, market
              observation and regular financial reviews.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Decision visualization */}
        <section className="mt-14" id="business-environment-visualization">
          <SectionHeading
            eyebrow="Apply What You Have Learned"
            title="A Practical Business Environment Decision"
            description="Imagine you own a small clothing store. A large competitor has opened nearby, online shopping is becoming more popular and your suppliers have increased prices. What should you do?"
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Store size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-100">
                    Your Business Situation
                  </p>
                  <h3 className="text-xl font-bold">
                    A Clothing Store Facing Market Changes
                  </h3>
                </div>
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-50">
                You have a local clothing shop with regular customers. Recently,
                a large competitor opened nearby. Customers are comparing
                prices online, and your suppliers have increased wholesale
                prices. You need to decide how to protect your business.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-bold text-slate-900">
                Step 1 — Identify What Is Changing
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
                  <div className="flex items-center gap-2 text-rose-700">
                    <Users size={19} />
                    <p className="font-bold">Competition</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    A large competitor opens nearby and attracts some of the
                    same customers.
                  </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                  <div className="flex items-center gap-2 text-orange-700">
                    <Banknote size={19} />
                    <p className="font-bold">Economic Pressure</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Supplier prices increase, putting pressure on your
                    purchase costs and margins.
                  </p>
                </div>

                <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                  <div className="flex items-center gap-2 text-violet-700">
                    <ShoppingCart size={19} />
                    <p className="font-bold">Customer Behaviour</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Customers compare products and prices online before
                    deciding where to purchase.
                  </p>
                </div>

                <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-4">
                  <div className="flex items-center gap-2 text-cyan-700">
                    <Cpu size={19} />
                    <p className="font-bold">Technology</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Digital channels give customers more ways to discover and
                    compare clothing products.
                  </p>
                </div>
              </div>

              <div className="my-6 flex justify-center">
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">
                  <ArrowRight className="mr-1 inline" size={15} />
                  Analyse Before Acting
                </div>
              </div>

              <h3 className="font-bold text-slate-900">
                Step 2 — Use SWOT To Understand Your Position
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <p className="font-bold text-emerald-800">Strength</p>
                  <p className="mt-1 text-sm leading-5 text-slate-700">
                    Existing customer relationships and knowledge of local
                    preferences.
                  </p>
                </div>

                <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
                  <p className="font-bold text-rose-800">Weakness</p>
                  <p className="mt-1 text-sm leading-5 text-slate-700">
                    Limited marketing reach and no online product catalogue.
                  </p>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <p className="font-bold text-blue-800">Opportunity</p>
                  <p className="mt-1 text-sm leading-5 text-slate-700">
                    Reach customers through digital listings and personalised
                    local service.
                  </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                  <p className="font-bold text-orange-800">Threat</p>
                  <p className="mt-1 text-sm leading-5 text-slate-700">
                    Price competition and rising supplier costs may reduce
                    profitability.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <h3 className="font-bold text-slate-900">
                  Step 3 — Choose A Sensible Response
                </h3>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      title: "Review Your Suppliers",
                      description:
                        "Compare supplier prices and reliability before making purchasing decisions.",
                      icon: Truck,
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      title: "Understand Your Customers",
                      description:
                        "Find out which products, prices and services your regular customers value most.",
                      icon: Users,
                      color: "bg-violet-100 text-violet-700",
                    },
                    {
                      title: "Improve Your Digital Presence",
                      description:
                        "Start with a simple online catalogue or product updates so customers can discover your products.",
                      icon: Globe,
                      color: "bg-cyan-100 text-cyan-700",
                    },
                    {
                      title: "Compete Through Value",
                      description:
                        "Focus on product selection, helpful service, trust and convenience rather than copying every competitor discount.",
                      icon: HeartHandshake,
                      color: "bg-emerald-100 text-emerald-700",
                    },
                    {
                      title: "Monitor Results",
                      description:
                        "Track sales, customer responses, costs and repeat purchases before making larger investments.",
                      icon: BarChart3,
                      color: "bg-orange-100 text-orange-700",
                    },
                  ].map((action, index) => {
                    const Icon = action.icon;

                    return (
                      <div
                        key={action.title}
                        className="flex gap-3 rounded-lg bg-white p-3"
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${action.color}`}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {index + 1}. {action.title}
                          </p>
                          <p className="mt-1 text-sm leading-5 text-slate-600">
                            {action.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-blue-700" />
                  <h3 className="font-bold text-slate-900">
                    The Decision: Adapt Instead Of Reacting Blindly
                  </h3>
                </div>

                <p className="mt-2 leading-7 text-slate-700">
                  You do not necessarily need to close the shop, reduce every
                  price or invest heavily in a new website. First understand
                  which customers you serve best, where your costs are rising
                  and what improvements are affordable. Test a few practical
                  changes, measure the results and expand only when the
                  evidence supports it.
                </p>

                <p className="mt-3 font-bold text-blue-800">
                  This is how business environment analysis supports better
                  decisions: observe the change, understand its impact and
                  choose a response based on your actual business situation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key takeaways */}
        <section className="mt-12" id="key-takeaways">
          <SectionHeading
            eyebrow="Remember The Essentials"
            title="Key Takeaways About Business Environment"
            description="Understanding the business environment is an ongoing activity. It helps businesses remain aware, prepared and responsive."
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "The business environment includes internal and external conditions that influence an organisation.",
                "Internal factors include employees, management, resources, finances and business capabilities.",
                "External factors include customers, competitors, government, the economy, society and technology.",
                "PESTLE helps analyse political, economic, social, technological, legal and environmental forces.",
                "SWOT connects internal strengths and weaknesses with external opportunities and threats.",
                "Environmental changes can create opportunities for some businesses and risks for others.",
                "Environmental scanning helps organisations monitor changes and prepare responses.",
                "Businesses should adapt decisions based on evidence, resources and actual customer needs.",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-white p-4">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}