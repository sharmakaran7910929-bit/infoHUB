
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Target,
  Tags,
  Calculator,
  Store,
  ShoppingCart,
  Users,
  TrendingUp,
  TrendingDown,
  ChartNoAxesCombined,
  BadgePercent,
  Gem,
  Crown,
  Package,
  Boxes,
  Smartphone,
  Globe,
  Building2,
  Factory,
  Wallet,
  CircleDollarSign,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Clock,
  Zap,
  ShieldCheck,
  Scale,
  Handshake,
  Search,
  ShoppingBag,
  Banknote,
  Truck,
  RefreshCw,
  Percent,
  Receipt,
  Award,
  Monitor,
  Coffee,
  Gift,
  Calculator as CalculatorIcon,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Pricing Strategies | How Businesses Set Product Prices",
  description:
    "Learn how businesses set prices using cost-based, competition-based, value-based, penetration, skimming, psychological, and dynamic pricing strategies, with practical examples.",
};

const understandItems = [
  { label: "How Pricing Strategies Work", id: "how-pricing-works" },
  { label: "Factors That Affect Pricing", id: "pricing-factors" },
  { label: "Cost-Based Pricing", id: "cost-based" },
  { label: "Competition-Based Pricing", id: "competition-based" },
  { label: "Value-Based Pricing", id: "value-based" },
  { label: "Penetration Pricing", id: "penetration" },
  { label: "Price Skimming", id: "price-skimming" },
  { label: "Other Pricing Strategies", id: "other-strategies" },
  { label: "Real-World Business Examples", id: "examples" },
  { label: "Choosing The Right Strategy", id: "choosing" },
  { label: "Common Pricing Mistakes", id: "mistakes" },
  { label: "Key Takeaways", id: "takeaways" },
];

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

const sectionClass = "space-y-6 scroll-mt-24";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-2">
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    cyan: "bg-cyan-50 text-cyan-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className={cardClass}>
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function FlowNode({ icon: Icon, title, subtitle, color = "blue" }) {
  const colors = {
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
    violet: "border-violet-200 bg-violet-50 text-violet-700",
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border p-3 ${colors[color]}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-xs opacity-75">{subtitle}</p>
      </div>
    </div>
  );
}

function ExampleCard({ title, icon: Icon, tag, children }) {
  return (
    <div className={cardClass}>
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={22} />
        </div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      </div>

      {tag && (
        <span className="mb-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          {tag}
        </span>
      )}

      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function StrategyBlock({
  number,
  title,
  description,
  example,
  icon: Icon,
  color = "blue",
  bestFor,
  limitation,
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    cyan: "bg-cyan-50 text-cyan-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className={cardClass}>
      <div className="mb-4 flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Strategy {number}
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">{title}</h3>
        </div>
      </div>

      <p className="text-sm leading-7 text-slate-600">{description}</p>

      <div className="mt-4 rounded-xl bg-slate-50 p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
          Practical Example
        </p>
        <p className="text-sm leading-7 text-slate-700">{example}</p>
      </div>

      {bestFor && (
        <div className="mt-4 flex gap-2 text-sm leading-6 text-slate-600">
          <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={17} />
          <p>
            <strong className="text-slate-900">Best suited for:</strong>{" "}
            {bestFor}
          </p>
        </div>
      )}

      {limitation && (
        <div className="mt-3 flex gap-2 text-sm leading-6 text-slate-600">
          <AlertTriangle className="mt-1 shrink-0 text-amber-600" size={17} />
          <p>
            <strong className="text-slate-900">Limitation:</strong>{" "}
            {limitation}
          </p>
        </div>
      )}
    </div>
  );
}

export default function PricingStrategiesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-20 pt-8 text-left sm:px-6 lg:px-8">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
              <BadgePercent size={16} />
              BUSINESS FUNDAMENTALS
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Pricing Strategies
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-slate-700">
                Why does one company sell a product for ₹499 while another
                charges ₹999 for something similar? Learn how businesses
                decide what to charge, attract customers, compete in the
                market, and make a profit.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#how-pricing-works"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Understand Pricing <ArrowRight size={17} />
              </a>

              <a
                href="#examples"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                See Real-World Examples
              </a>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="relative mx-auto w-full max-w-xs">
            <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-xl shadow-blue-900/5 backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Pricing Decision
                </span>
                <Target size={20} className="text-blue-600" />
              </div>

              <div className="space-y-3">
                <FlowNode
                  icon={Calculator}
                  title="Business Costs"
                  subtitle="Production and operations"
                  color="indigo"
                />

                <div className="flex justify-center text-blue-400">
                  <ArrowDown size={19} />
                </div>

                <FlowNode
                  icon={Users}
                  title="Customer Value"
                  subtitle="What buyers are willing to pay"
                  color="cyan"
                />

                <div className="flex justify-center text-blue-400">
                  <ArrowDown size={19} />
                </div>

                <FlowNode
                  icon={Scale}
                  title="Market Competition"
                  subtitle="Other available choices"
                  color="violet"
                />

                <div className="flex justify-center text-blue-400">
                  <ArrowDown size={19} />
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <div className="mb-2 flex justify-center">
                    <CircleDollarSign className="text-emerald-600" size={27} />
                  </div>
                  <p className="text-sm font-bold text-emerald-800">
                    Selling Price
                  </p>
                  <p className="text-xs text-emerald-700">
                    A strategic business decision
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND */}
      <section className="hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Layers3Icon />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="text-sm text-slate-500">
              Jump directly to the topic you want to explore.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {understandItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-blue-200 hover:bg-blue-50"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-600 shadow-sm">
                {index + 1}
              </span>
              <span className="text-sm font-bold text-slate-700 group-hover:text-blue-700">
                {item.label}
              </span>
              <ArrowUpRight
                size={15}
                className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-600"
              />
            </a>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Start With A Real Situation"
          title="Why Does The Same Product Have Different Prices?"
          description="Imagine visiting two mobile shops and finding the same smartphone at two different prices. Both shops sell the same model, but their prices are different. Why?"
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center gap-3">
              <Store className="text-blue-600" size={23} />
              <h3 className="text-lg font-bold text-slate-900">
                Shop A
              </h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">₹24,999</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Offers the smartphone at a competitive price to attract
              more customers.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <Store className="text-blue-600" size={23} />
              <h3 className="text-lg font-bold text-slate-900">
                Shop B
              </h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">₹25,499</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Charges more but may offer additional accessories, service,
              or a different shopping experience.
            </p>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          The difference may come from operating costs, supplier agreements,
          discounts, inventory, customer demand, or the services offered.
          Businesses do not necessarily use the same method to decide prices.
        </p>

        <div className="rounded-2xl border-l-4 border-blue-500 bg-slate-50 p-5">
          <p className="text-base leading-8 text-slate-700">
            <strong className="text-slate-950">
              A pricing strategy
            </strong>{" "}
            is the approach a business uses to determine the selling price
            of its products or services. It considers costs, customer
            willingness to pay, competitors, market conditions, and
            business objectives.
          </p>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          Pricing is not simply about adding a profit amount to production
          costs. A price must also make sense to customers and allow the
          business to operate sustainably.
        </p>
      </section>
<AdSlot />
      {/* HOW PRICING WORKS */}
      <section id="how-pricing-works" className={sectionClass}>
        <SectionHeading
          eyebrow="The Basic Concept"
          title="How Do Pricing Strategies Work?"
          description="Businesses evaluate several factors before deciding how much customers should pay."
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Calculator} title="Cost Of The Product">
              What does it cost to manufacture, purchase, deliver, and
              support the product?
            </InfoCard>

            <InfoCard icon={Users} title="Customer Value" color="cyan">
              How useful is the product, and how much are customers
              willing to pay for it?
            </InfoCard>

            <InfoCard icon={Scale} title="Market Competition" color="violet">
              What are competing businesses charging for similar products?
            </InfoCard>
          </div>

          <div className="my-5 flex justify-center text-blue-500">
            <ArrowDown size={25} />
          </div>

          <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 text-center">
            <BadgePercent className="mx-auto mb-2 text-blue-600" size={28} />
            <h3 className="text-lg font-bold text-slate-900">
              Pricing Strategy
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              The business selects an approach that supports its goals.
            </p>
          </div>

          <div className="my-5 flex justify-center text-blue-500">
            <ArrowDown size={25} />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <ShoppingCart className="mx-auto mb-2 text-blue-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Sales</p>
              <p className="text-xs text-slate-500">Customer purchases</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <TrendingUp className="mx-auto mb-2 text-emerald-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Revenue</p>
              <p className="text-xs text-slate-500">Money generated</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <CircleDollarSign className="mx-auto mb-2 text-indigo-600" size={23} />
              <p className="text-sm font-bold text-slate-900">Profit</p>
              <p className="text-xs text-slate-500">After business costs</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            One Important Point
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            The highest selling price does not always generate the highest
            profit. A lower price may attract enough additional customers
            to generate greater overall profit, provided the extra sales
            cover the additional costs.
          </p>
        </div>
      </section>

      {/* PRICING FACTORS */}
      <section id="pricing-factors" className={sectionClass}>
        <SectionHeading
          eyebrow="Before Setting A Price"
          title="Factors That Affect Pricing Decisions"
          description="A business should understand its market and operating conditions before selecting a pricing strategy."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Calculator} title="Production And Operating Costs">
            Raw materials, employee salaries, rent, electricity, packaging,
            transportation, and marketing expenses all influence the
            minimum price a business can sustain.
          </InfoCard>

          <InfoCard icon={Users} title="Customer Demand" color="cyan">
            Demand affects how much customers are willing to pay. A product
            with strong demand and limited availability may support a
            different price from a product with many alternatives.
          </InfoCard>

          <InfoCard icon={Scale} title="Competition" color="violet">
            Competitor prices influence customer expectations. Businesses
            must understand whether they offer a cheaper, similar, or more
            valuable alternative.
          </InfoCard>

          <InfoCard icon={Gem} title="Perceived Value" color="emerald">
            Customers may pay more for trusted brands, better quality,
            convenience, design, reliability, and specialized features.
          </InfoCard>

          <InfoCard icon={Target} title="Business Objectives" color="amber">
            A company may want to maximize profit, enter a new market,
            increase market share, clear old inventory, or build a
            premium brand.
          </InfoCard>

          <InfoCard icon={Globe} title="Market And Economic Conditions">
            Inflation, purchasing power, taxes, exchange rates, supply
            shortages, and economic uncertainty can influence pricing.
          </InfoCard>
        </div>
      </section>

      {/* COST BASED */}
      <section id="cost-based" className={sectionClass}>
        <SectionHeading
          eyebrow="Strategy 01"
          title="Cost-Based Pricing"
          description="The business calculates how much it costs to provide a product or service and adds a desired markup to determine its selling price."
        />

        <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:p-7">
          <h3 className="mb-3 text-lg font-bold text-slate-900">
            How The Calculation Works
          </h3>

          <div className="rounded-xl bg-white p-5 text-center">
            <p className="text-sm font-bold text-slate-500">
              Selling Price
            </p>
            <p className="mt-2 text-xl font-bold text-blue-700 sm:text-2xl">
              Total Cost + Markup
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4">
              <p className="text-sm text-slate-500">Total Cost</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">₹500</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <p className="text-sm text-slate-500">Desired Markup (20%)</p>
              <p className="mt-1 text-2xl font-bold text-blue-700">₹100</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <p className="text-sm font-bold text-emerald-700">
              Final Selling Price
            </p>
            <p className="mt-1 text-3xl font-bold text-emerald-800">₹600</p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">
            A Realistic Business Example
          </h3>

          <p className="text-sm leading-7 text-slate-600">
            Suppose a small furniture manufacturer produces a chair. The
            material, labour, electricity, packaging, and allocated
            operating costs total ₹2,000 per chair.
          </p>

          <p className="text-sm leading-7 text-slate-600">
            The manufacturer adds a 25% markup on cost:
          </p>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-600">Total Cost</span>
              <strong className="text-slate-900">₹2,000</strong>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 py-2 text-sm">
              <span className="text-slate-600">Markup (25%)</span>
              <strong className="text-slate-900">₹500</strong>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 py-3 text-base">
              <span className="font-bold text-slate-900">Selling Price</span>
              <strong className="text-xl text-blue-700">₹2,500</strong>
            </div>
          </div>

          <p className="text-sm leading-7 text-slate-600">
            The manufacturer uses the production cost as the starting point
            instead of first determining what customers are willing to pay.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={CheckCircle2} title="Advantages">
            Easy to calculate, helps cover identified costs, and provides
            a straightforward starting point for setting prices.
            <p className="mt-2">
              Particularly useful for businesses with relatively predictable
              production costs.
            </p>
          </InfoCard>

          <InfoCard icon={AlertTriangle} title="Limitations" color="amber">
            It may ignore customer willingness to pay, competitors, and
            market demand. A product can be priced above what customers
            consider reasonable.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-2 font-bold text-amber-900">
            Markup Is Not The Same As Profit Margin
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            A 25% markup on ₹2,000 produces a ₹2,500 selling price.
            The ₹500 difference represents a 25% markup on cost, but
            the gross profit margin is 20% of the selling price.
            Actual net profit will be lower after other applicable
            business expenses.
          </p>
        </div>
      </section>
<AdSlot />
      {/* COMPETITION BASED */}
      <section id="competition-based" className={sectionClass}>
        <SectionHeading
          eyebrow="Strategy 02"
          title="Competition-Based Pricing"
          description="The business sets its prices by studying what competitors charge for similar products or services."
        />

        <p className="text-sm leading-7 text-slate-600">
          Instead of calculating prices only from its own costs, a business
          considers the prices customers can find elsewhere.
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
            <p className="text-xs font-bold text-slate-500">Competitor A</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">₹1,000</p>
            <p className="mt-1 text-xs text-slate-500">Similar product</p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center">
            <p className="text-xs font-bold text-blue-700">Your Business</p>
            <p className="mt-2 text-2xl font-bold text-blue-800">₹950</p>
            <p className="mt-1 text-xs text-blue-700">Slightly lower price</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
            <p className="text-xs font-bold text-slate-500">Competitor B</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">₹1,050</p>
            <p className="mt-1 text-xs text-slate-500">Similar product</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-3 font-bold text-slate-900">
            Three Possible Approaches
          </h3>

          <div className="space-y-4">
            <div className="flex gap-3">
              <TrendingDown className="mt-1 shrink-0 text-emerald-600" size={21} />
              <div>
                <p className="font-bold text-slate-900">
                  Price Below Competitors
                </p>
                <p className="text-sm leading-7 text-slate-600">
                  A business charges less to attract price-sensitive
                  customers or compete for market share.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Scale className="mt-1 shrink-0 text-blue-600" size={21} />
              <div>
                <p className="font-bold text-slate-900">
                  Price At The Market Level
                </p>
                <p className="text-sm leading-7 text-slate-600">
                  A business keeps prices broadly aligned with competing
                  products.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <TrendingUp className="mt-1 shrink-0 text-violet-600" size={21} />
              <div>
                <p className="font-bold text-slate-900">
                  Price Above Competitors
                </p>
                <p className="text-sm leading-7 text-slate-600">
                  A business charges more when it can justify the price
                  through quality, service, brand reputation, or additional
                  value.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            Practical Example
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            A local internet service provider studies the plans offered
            by competing providers in its area. If competitors offer
            100 Mbps plans at similar prices, the business may introduce
            a comparable plan or offer extra benefits at a competitive
            price.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            <strong className="text-amber-900">Business reality:</strong>{" "}
            Copying a competitor's price without understanding your own
            costs can lead to losses. A competitor may have lower
            manufacturing costs, better supplier agreements, or a different
            business model.
          </p>
        </div>
      </section>

      {/* VALUE BASED */}
      <section id="value-based" className={sectionClass}>
        <SectionHeading
          eyebrow="Strategy 03"
          title="Value-Based Pricing"
          description="The business sets prices according to the value customers believe they receive from a product or service, rather than relying only on production costs."
        />

        <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-5 sm:p-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <FlowNode
              icon={Gem}
              title="Product Benefits"
              subtitle="Features and quality"
              color="violet"
            />
            <FlowNode
              icon={Users}
              title="Customer Perception"
              subtitle="Value and usefulness"
              color="blue"
            />
            <FlowNode
              icon={CircleDollarSign}
              title="Willingness To Pay"
              subtitle="Acceptable price"
              color="emerald"
            />
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          A Simple Example
        </h3>

        <p className="text-sm leading-7 text-slate-600">
          Consider two watches. One is a basic watch that tells the time.
          Another is a premium watch associated with craftsmanship,
          design, brand reputation, and status.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Clock size={23} />
            </div>
            <h3 className="font-bold text-slate-900">Basic Watch</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Customers primarily want accurate timekeeping and basic
              functionality. The price may be influenced heavily by
              affordability and competing products.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-600">
              <Crown size={23} />
            </div>
            <h3 className="font-bold text-slate-900">Premium Watch</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Some customers also value craftsmanship, design, brand
              identity, exclusivity, and emotional appeal. These factors
              can support a higher price.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={CheckCircle2} title="Advantages">
            Businesses can earn higher margins when customers recognize
            and appreciate the value offered. It also encourages
            differentiation instead of competing only through discounts.
          </InfoCard>

          <InfoCard icon={AlertTriangle} title="Limitations" color="amber">
            Perceived value is not the same for every customer. Businesses
            need strong customer understanding, a convincing product
            offering, and a credible brand.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            <strong className="text-blue-900">Remember:</strong>{" "}
            Customers do not always pay more because a product costs more
            to manufacture. They may pay more because they believe the
            product provides greater benefits, convenience, reliability,
            or status.
          </p>
        </div>
      </section>

      {/* PENETRATION */}
      <section id="penetration" className={sectionClass}>
        <SectionHeading
          eyebrow="Strategy 04"
          title="Penetration Pricing"
          description="A business introduces a product at a relatively low price to attract customers quickly, encourage adoption, and gain market share."
        />

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5 sm:p-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4 text-center">
              <p className="text-xs font-bold text-slate-500">Market Entry</p>
              <p className="mt-2 text-2xl font-bold text-emerald-700">Low</p>
              <p className="text-xs text-slate-500">Introductory price</p>
            </div>

            <div className="rounded-xl bg-white p-4 text-center">
              <p className="text-xs font-bold text-slate-500">Customer Base</p>
              <TrendingUp className="mx-auto my-2 text-emerald-600" size={27} />
              <p className="text-xs text-slate-500">Aim to grow rapidly</p>
            </div>

            <div className="rounded-xl bg-white p-4 text-center">
              <p className="text-xs font-bold text-slate-500">Long-Term Goal</p>
              <p className="mt-2 text-lg font-bold text-emerald-700">
                Market Share
              </p>
              <p className="text-xs text-slate-500">Build adoption</p>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          Real-World Business Scenario
        </h3>

        <p className="text-sm leading-7 text-slate-600">
          Imagine a new streaming service entering a market where established
          platforms already have millions of users. It offers a lower
          introductory subscription price to encourage people to try its
          service.
        </p>

        <p className="text-sm leading-7 text-slate-600">
          If customers like the content and continue subscribing, the
          company may build a larger customer base and earn recurring
          revenue over time.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={TrendingUp} title="Advantages">
            Can attract customers, encourage product adoption, and help
            new businesses compete against established brands.
          </InfoCard>

          <InfoCard icon={AlertTriangle} title="Limitations" color="amber">
            Low introductory prices can reduce margins and create
            expectations that are difficult to change later. The business
            needs sufficient resources to support growth.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            <strong className="text-amber-900">Important:</strong>{" "}
            A low price alone does not guarantee market penetration.
            Customers must also find the product useful, accessible,
            and reliable.
          </p>
        </div>
      </section>

      {/* PRICE SKIMMING */}
      <section id="price-skimming" className={sectionClass}>
        <SectionHeading
          eyebrow="Strategy 05"
          title="Price Skimming"
          description="A business initially launches a product at a relatively high price and may gradually reduce it as the market develops and competition increases."
        />

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 sm:p-7">
          <h3 className="mb-4 font-bold text-slate-900">
            How The Price May Change Over Time
          </h3>

          <div className="space-y-3">
            <div className="rounded-xl border border-indigo-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-slate-900">Launch</span>
                <span className="font-bold text-indigo-700">Higher Price</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Early customers purchase at a premium.
              </p>
            </div>

            <div className="flex justify-center text-indigo-400">
              <ArrowDown size={19} />
            </div>

            <div className="rounded-xl border border-indigo-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-slate-900">Market Growth</span>
                <span className="font-bold text-blue-700">Price Adjustments</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Competition and changing demand influence pricing.
              </p>
            </div>

            <div className="flex justify-center text-indigo-400">
              <ArrowDown size={19} />
            </div>

            <div className="rounded-xl border border-indigo-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-slate-900">Later Stage</span>
                <span className="font-bold text-emerald-700">Lower Price</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                A broader group of customers may become the target.
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          Real-World Example
        </h3>

        <p className="text-sm leading-7 text-slate-600">
          New flagship smartphones often launch at premium prices.
          Customers who want the latest technology may purchase them
          immediately. Later, manufacturers or retailers may offer
          discounts, and older models may become more affordable.
        </p>

        <p className="text-sm leading-7 text-slate-600">
          This illustrates how premium launch pricing and later price
          reductions can work. However, not every price reduction is
          necessarily a planned price-skimming strategy.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Gem} title="Advantages">
            Can generate higher revenue from early customers who value
            new features, exclusivity, or early access. It may also help
            recover product development investments.
          </InfoCard>

          <InfoCard icon={AlertTriangle} title="Limitations" color="amber">
            High initial prices can discourage customers, attract
            competitors, or limit adoption. The product must offer
            enough differentiation to justify the premium.
          </InfoCard>
        </div>
      </section>

      {/* OTHER STRATEGIES */}
      <section id="other-strategies" className={sectionClass}>
        <SectionHeading
          eyebrow="More Pricing Approaches"
          title="Other Common Pricing Strategies"
          description="Businesses also use specialized pricing methods depending on customer behaviour, product combinations, demand, and market conditions."
        />

        <div className="space-y-5">
          <StrategyBlock
            number="06"
            title="Psychological Pricing"
            icon={BrainIcon}
            color="violet"
            description="Sets prices in a way that influences how customers perceive the amount they are paying. A common approach is pricing a product at ₹999 instead of ₹1,000."
            example="A clothing store displays a shirt at ₹999. Some customers may perceive it as meaningfully cheaper than ₹1,000, even though the difference is only ₹1."
            bestFor="Retail stores, consumer products, and price-sensitive markets."
            limitation="The effect is not universal. Customers may recognize the technique and focus more on actual value."
          />

          <StrategyBlock
            number="07"
            title="Premium Pricing"
            icon={Crown}
            color="indigo"
            description="A business deliberately charges a higher price to position its product as premium, exclusive, or superior. The price is supported by brand reputation, quality, design, service, or customer experience."
            example="Luxury fashion brands and premium watch manufacturers use high prices as part of their market positioning."
            bestFor="Luxury products, differentiated brands, and specialized services."
            limitation="A premium price cannot be sustained without delivering a credible customer experience and perceived value."
          />

          <StrategyBlock
            number="08"
            title="Economy Pricing"
            icon={Wallet}
            color="emerald"
            description="Offers products at relatively low prices by keeping costs, packaging, marketing, or additional services under control."
            example="A basic household cleaning product may be sold at a low price by using simple packaging and a cost-efficient distribution model."
            bestFor="Basic products, high-volume markets, and price-sensitive customers."
            limitation="Profit per unit may be small, making cost control and sufficient sales volume important."
          />

          <StrategyBlock
            number="09"
            title="Bundle Pricing"
            icon={Boxes}
            color="cyan"
            description="Combines two or more products or services into a package and sells them at one combined price, often lower than purchasing each item separately."
            example="A restaurant offers a burger, fries, and drink together for ₹199 instead of charging separately for all three."
            bestFor="Restaurants, software packages, consumer electronics, and product combinations."
            limitation="The discount may reduce margins, particularly if customers would otherwise have purchased all the products individually."
          />

          <StrategyBlock
            number="10"
            title="Dynamic Pricing"
            icon={RefreshCw}
            color="blue"
            description="Adjusts prices according to changing conditions such as demand, supply, availability, timing, customer traffic, or market conditions."
            example="Airline ticket prices can change depending on remaining seats, travel dates, demand, and booking conditions."
            bestFor="Airlines, hotels, online services, transport platforms, and businesses with changing demand."
            limitation="Frequent price changes can frustrate customers, and poor pricing decisions can damage trust."
          />

          <StrategyBlock
            number="11"
            title="Promotional Pricing"
            icon={BadgePercent}
            color="amber"
            description="Temporarily reduces prices or offers special deals to encourage purchases, increase traffic, or clear inventory."
            example="An electronics retailer offers a limited-period discount during a festive sale."
            bestFor="Retail businesses, seasonal products, product launches, and inventory clearance."
            limitation="Excessive discounting can train customers to wait for sales and reduce normal selling margins."
          />

          <StrategyBlock
            number="12"
            title="Geographical Pricing"
            icon={Globe}
            color="violet"
            description="Uses different prices in different geographical markets to account for transportation, taxes, local demand, purchasing power, and market conditions."
            example="A company may charge different prices for the same product in different countries because of shipping expenses, duties, taxes, and local market conditions."
            bestFor="Businesses operating across cities, regions, and countries."
            limitation="Price differences may create customer dissatisfaction or encourage unauthorized resale between markets."
          />

          <StrategyBlock
            number="13"
            title="Freemium Pricing"
            icon={Gift}
            color="emerald"
            description="Offers a basic version of a product or service for free while charging for advanced features, higher usage limits, or additional benefits."
            example="A software platform allows users to create a free account but charges for advanced collaboration, storage, or business features."
            bestFor="Software, digital tools, applications, and subscription-based services."
            limitation="Free users can create substantial support and infrastructure costs without generating revenue."
          />

          <StrategyBlock
            number="14"
            title="Subscription Pricing"
            icon={RefreshCw}
            color="blue"
            description="Charges customers repeatedly, usually monthly or annually, in exchange for continued access to a product or service."
            example="A video streaming service charges a monthly subscription fee for access to its content library."
            bestFor="Software, entertainment, memberships, and recurring services."
            limitation="Customers may cancel if they do not perceive sufficient ongoing value."
          />
        </div>
      </section>
<AdSlot />
      {/* EXAMPLES */}
      <section id="examples" className={sectionClass}>
        <SectionHeading
          eyebrow="Business In The Real World"
          title="Real-World Examples Of Pricing Strategies"
          description="Understanding pricing becomes easier when we look at how different types of businesses approach their customers and markets."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <ExampleCard
            title="Apple"
            icon={Smartphone}
            tag="Premium Pricing"
          >
            <p>
              <strong>Apple</strong> positions its flagship products in
              the premium smartphone and electronics market. Design,
              software integration, brand reputation, and its broader
              product ecosystem contribute to customer-perceived value.
            </p>
            <p className="mt-3">
              Its pricing is not based only on the cost of the physical
              components inside a device.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Brand positioning and perceived value
              influence what customers are willing to pay.
            </p>
          </ExampleCard>

          <ExampleCard
            title="Jio"
            icon={Globe}
            tag="Market Penetration"
          >
            <p>
              <strong>Reliance Jio</strong> entered India's telecom market
              with highly attractive introductory data and voice offerings.
              Its market entry helped accelerate the adoption of mobile
              data services.
            </p>
            <p className="mt-3">
              This is a useful example of aggressive market-entry pricing
              and the pursuit of a larger customer base.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Attractive pricing can encourage adoption
              in a competitive market.
            </p>
          </ExampleCard>

          <ExampleCard
            title="Airlines"
            icon={Globe}
            tag="Dynamic Pricing"
          >
            <p>
              Airlines commonly adjust ticket prices according to travel
              dates, demand, remaining seat inventory, route conditions,
              and booking patterns.
            </p>
            <p className="mt-3">
              Two passengers on the same flight may have paid different
              fares because they booked at different times or under
              different fare conditions.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Prices can change as market conditions
              and available inventory change.
            </p>
          </ExampleCard>

          <ExampleCard
            title="McDonald's"
            icon={ShoppingBag}
            tag="Bundle And Value Pricing"
          >
            <p>
              <strong>McDonald's</strong> offers meal combinations in
              many markets, bringing together items such as burgers,
              fries, and drinks.
            </p>
            <p className="mt-3">
              Customers can compare the package price with the cost
              of purchasing items separately.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Product combinations can increase the
              value of an individual order.
            </p>
          </ExampleCard>

          <ExampleCard
            title="Amazon"
            icon={ShoppingCart}
            tag="Promotional And Competitive Pricing"
          >
            <p>
              <strong>Amazon</strong> displays discounts, limited-time
              offers, and prices from different sellers across its
              marketplace.
            </p>
            <p className="mt-3">
              Customers can compare competing offers, while sellers
              consider their costs, inventory, competition, and
              marketplace expenses.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Online competition makes price comparison
              easier for customers.
            </p>
          </ExampleCard>

          <ExampleCard
            title="Netflix"
            icon={Monitor}
            tag="Subscription Pricing"
          >
            <p>
              <strong>Netflix</strong> uses subscription plans in which
              customers pay recurring fees for access to entertainment
              content. Plans and prices can differ across markets and
              change over time.
            </p>
            <p className="mt-3">
              The business needs to maintain a content offering that
              gives customers a reason to continue subscribing.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Business lesson: Recurring revenue depends on continuing
              customer value, not just the initial purchase.
            </p>
          </ExampleCard>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            What Do These Examples Tell Us?
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            A company may use several pricing strategies at once. An
            electronics brand may use premium pricing for its flagship
            devices, promotional pricing during a seasonal sale, and
            different geographical prices across markets. Pricing is
            therefore a continuous business decision rather than a
            one-time calculation.
          </p>
        </div>
      </section>

      {/* PRICING CALCULATION */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Understand The Numbers"
          title="How To Calculate Selling Price, Revenue, And Profit"
          description="A pricing strategy must also make financial sense. Understanding the basic calculations helps a business avoid selling products at unsustainable prices."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <CalculatorIcon className="text-blue-600" size={22} />
              <h3 className="font-bold text-slate-900">
                Selling Price
              </h3>
            </div>
            <p className="rounded-xl bg-blue-50 p-4 text-center text-lg font-bold text-blue-800">
              Cost + Markup
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The amount charged to a customer for a product or service.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <ChartNoAxesCombined className="text-emerald-600" size={22} />
              <h3 className="font-bold text-slate-900">
                Revenue
              </h3>
            </div>
            <p className="rounded-xl bg-emerald-50 p-4 text-center text-lg font-bold text-emerald-800">
              Selling Price × Units Sold
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The total sales value generated before deducting expenses.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <CircleDollarSign className="text-indigo-600" size={22} />
              <h3 className="font-bold text-slate-900">
                Profit
              </h3>
            </div>
            <p className="rounded-xl bg-indigo-50 p-4 text-center text-lg font-bold text-indigo-800">
              Revenue − Total Costs
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The amount remaining after the relevant business costs
              have been deducted.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <Percent className="text-violet-600" size={22} />
              <h3 className="font-bold text-slate-900">
                Profit Margin
              </h3>
            </div>
            <p className="rounded-xl bg-violet-50 p-4 text-center text-lg font-bold text-violet-800">
              (Profit ÷ Revenue) × 100
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The percentage of revenue retained as profit.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-7">
          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Practical Example: Selling A Water Bottle
          </h3>

          <p className="mb-4 text-sm leading-7 text-slate-600">
            Suppose a business sells a reusable water bottle for ₹300.
            Its relevant total cost per unit, including allocated expenses,
            is ₹220.
          </p>

          <div className="space-y-3 rounded-xl bg-white p-5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-600">Selling Price</span>
              <strong className="text-slate-900">₹300</strong>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-600">Total Cost Per Unit</span>
              <strong className="text-slate-900">₹220</strong>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm">
              <span className="font-bold text-slate-900">Profit Per Unit</span>
              <strong className="text-lg text-emerald-700">₹80</strong>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm">
              <span className="text-slate-600">Profit Margin</span>
              <strong className="text-slate-900">26.67%</strong>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-700">
            If the business sells 100 bottles at this price, revenue is
            ₹30,000 and the corresponding total cost is ₹22,000.
            The resulting profit is ₹8,000, assuming the stated costs
            include all relevant expenses.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-2 font-bold text-amber-900">
            Don't Confuse Revenue With Profit
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            A business generating ₹10 lakh in sales has ₹10 lakh in
            revenue, not necessarily ₹10 lakh in profit. It must still
            account for production costs, employee salaries, rent,
            transportation, taxes, marketing, and other expenses.
          </p>
        </div>
      </section>

      {/* CHOOSING */}
      <section id="choosing" className={sectionClass}>
        <SectionHeading
          eyebrow="Business Decision-Making"
          title="How Does A Business Choose The Right Pricing Strategy?"
          description="The right strategy depends on what the business sells, whom it serves, how competitors operate, and what it wants to achieve."
        />

        <div className="space-y-4">
          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Factory size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                1. Understand Your Costs
              </h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Calculate production, operating, marketing, distribution,
                and service costs. Understand the minimum revenue required
                to keep the business sustainable.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                2. Understand Your Customers
              </h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Identify the target audience, purchasing power, preferences,
                and willingness to pay. A price that works for one customer
                group may not work for another.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Search size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                3. Research Competitors
              </h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Compare similar products, features, quality, service,
                warranties, and actual selling prices rather than looking
                only at advertised prices.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Target size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                4. Define The Business Objective
              </h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Decide whether the priority is profit, customer growth,
                market entry, premium positioning, recurring revenue,
                or clearing existing stock.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BarChart3 size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                5. Test And Evaluate
              </h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Monitor sales volume, revenue, margins, customer responses,
                repeat purchases, and competitor activity. Adjust prices
                when evidence suggests a change is necessary.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            Practical Scenario: A New Clothing Brand
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            Suppose you launch a clothing brand in Ludhiana. You manufacture
            T-shirts and sell them online. You could use cost-based pricing
            to understand your minimum sustainable selling price,
            competition-based pricing to compare other brands, and
            value-based pricing to account for your fabric quality and
            design. You may also offer introductory discounts to attract
            your first customers.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            These approaches are not necessarily alternatives. A business
            can combine them to make a better pricing decision.
          </p>
        </div>
      </section>
<AdSlot />
      {/* MISTAKES */}
      <section id="mistakes" className={sectionClass}>
        <SectionHeading
          eyebrow="The Reality Of Business"
          title="Common Pricing Mistakes Businesses Should Avoid"
          description="A pricing strategy can look attractive on paper but still damage the business if important factors are ignored."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={TrendingDown} title="Competing Only Through Discounts">
            Continuously lowering prices may attract customers but can
            reduce margins and make it difficult to maintain profitability.
          </InfoCard>

          <InfoCard icon={Calculator} title="Ignoring Hidden Costs" color="cyan">
            Businesses sometimes calculate product costs without including
            packaging, delivery, returns, platform charges, rent, and
            customer support.
          </InfoCard>

          <InfoCard icon={Users} title="Ignoring Customer Expectations" color="violet">
            A price may be profitable for the seller but still be too high
            for the intended customer group.
          </InfoCard>

          <InfoCard icon={Scale} title="Blindly Copying Competitors" color="amber">
            Competitors may have different costs, suppliers, and operational
            advantages. Their prices may not be suitable for your business.
          </InfoCard>

          <InfoCard icon={Gem} title="Overpricing Without Value">
            A premium price without corresponding product quality,
            customer experience, or brand credibility can discourage buyers.
          </InfoCard>

          <InfoCard icon={AlertTriangle} title="Never Reviewing Prices" color="emerald">
            Costs, demand, competition, and customer preferences change.
            Prices should be reviewed when business conditions change.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-2 flex items-center gap-2 font-bold text-amber-900">
            <Lightbulb size={20} />
            A Common Business Reality
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            More sales do not automatically mean more profit. A business
            that sells 1,000 products at a very low margin may earn less
            than a business selling 500 products at a healthier margin.
            The correct decision depends on the complete cost structure,
            capacity, and demand.
          </p>
        </div>
      </section>

      {/* KEY TAKEAWAYS */}
      <section id="takeaways" className={sectionClass}>
        <SectionHeading
          eyebrow="Remember The Essentials"
          title="Key Takeaways About Pricing Strategies"
          description="The most important points to remember when studying or applying pricing strategies."
        />

        <div className="space-y-3">
          {[
            "A pricing strategy is the approach a business uses to determine what customers should pay.",
            "Pricing decisions are influenced by costs, demand, competition, perceived value, and business objectives.",
            "Cost-based pricing adds a markup to the cost of producing or providing a product.",
            "Competition-based pricing considers the prices charged by competing businesses.",
            "Value-based pricing focuses on the benefits and value customers perceive.",
            "Penetration pricing uses an attractive introductory price to encourage market adoption.",
            "Price skimming starts with a relatively high launch price and may reduce it over time.",
            "Psychological, premium, economy, bundle, dynamic, and promotional pricing serve different business purposes.",
            "Subscription and freemium pricing are particularly common in digital products and services.",
            "Revenue is not the same as profit. A business must account for all relevant costs.",
            "The best pricing strategy depends on the product, target customers, competition, costs, and long-term business goals.",
            "Pricing should be monitored and adjusted as market conditions change.",
          ].map((item, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-emerald-600"
              />
              <p className="text-sm leading-7 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Pricing Strategies FAQs"
          description="Answers to common questions about how businesses set and manage prices."
        />

        <div className="space-y-3">
          {[
            {
              q: "What Is A Pricing Strategy In Simple Words?",
              a: "A pricing strategy is the method a business uses to decide how much to charge customers for its products or services. It considers costs, customer demand, competition, and the value offered.",
            },
            {
              q: "What Are The Main Types Of Pricing Strategies?",
              a: "Common strategies include cost-based, competition-based, value-based, penetration, price skimming, psychological, premium, economy, bundle, dynamic, and promotional pricing.",
            },
            {
              q: "What Is Cost-Based Pricing?",
              a: "Cost-based pricing calculates the cost of producing or providing a product and adds a markup to determine the selling price.",
            },
            {
              q: "What Is The Difference Between Penetration Pricing And Price Skimming?",
              a: "Penetration pricing starts with a relatively low price to attract customers and gain market share. Price skimming starts with a relatively high price and may reduce it over time.",
            },
            {
              q: "What Is Value-Based Pricing?",
              a: "Value-based pricing sets prices according to the value customers perceive in a product or service, including its benefits, quality, convenience, and brand reputation.",
            },
            {
              q: "What Is Psychological Pricing?",
              a: "Psychological pricing uses price presentation to influence customer perception. For example, a product may be priced at ₹999 instead of ₹1,000.",
            },
            {
              q: "What Is Dynamic Pricing?",
              a: "Dynamic pricing adjusts prices according to changing conditions such as demand, availability, booking time, and market conditions. Airline fares are a common example.",
            },
            {
              q: "Which Pricing Strategy Is Best For A Small Business?",
              a: "There is no single best strategy. A small business should understand its costs, customer willingness to pay, competitors, and available resources before choosing a pricing approach.",
            },
            {
              q: "Can A Business Use Multiple Pricing Strategies?",
              a: "Yes. A business may use cost-based calculations to establish a sustainable price, competition-based analysis to compare the market, and promotional pricing during seasonal sales.",
            },
            {
              q: "Does A Lower Price Always Increase Sales?",
              a: "No. Lower prices may attract price-sensitive customers, but sales also depend on product quality, demand, availability, brand trust, and competition.",
            },
            {
              q: "What Is The Difference Between Markup And Profit Margin?",
              a: "Markup is calculated as a percentage of cost, while profit margin is calculated as a percentage of selling revenue. A 25% markup does not mean a 25% profit margin.",
            },
            {
              q: "Why Is Pricing Important For Business?",
              a: "Pricing influences customer demand, sales volume, revenue, profitability, market positioning, and the long-term sustainability of a business.",
            },
          ].map((faq, index) => (
            <details
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:bg-blue-50/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                <span>{faq.q}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-open:rotate-45">
                  <ArrowRight size={16} />
                </span>
              </summary>

              <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-7 sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <Target size={25} />
          </div>

          <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            The Right Price Is More Than A Number
          </h2>

          <p className="text-base leading-8 text-slate-700">
            Pricing affects how customers perceive a product, whether they
            decide to purchase it, and how much money a business earns.
            A successful business does not simply choose the highest or
            lowest possible price. It finds a balance between customer
            value, market conditions, operating costs, and profitability.
          </p>

          <a
            href="#how-pricing-works"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Review How Pricing Works <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}

function Layers3Icon() {
  return <Boxes size={21} />;
}

function BrainIcon() {
  return <Lightbulb size={23} />;
}
