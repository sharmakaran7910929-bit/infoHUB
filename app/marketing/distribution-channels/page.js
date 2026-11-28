
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Store,
  Factory,
  ShoppingCart,
  Truck,
  Package,
  Users,
  Globe,
  Building2,
  Warehouse,
  Smartphone,
  ShoppingBag,
  Network,
  Layers3,
  Boxes,
  Target,
  ChartNoAxesCombined,
  Handshake,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Zap,
  Lightbulb,
  TrendingUp,
  Search,
  AlertTriangle,
  BriefcaseBusiness,
  BadgeCheck,
  HelpCircle,
  Route,
  Monitor,Shirt
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Distribution Channels | How Products Reach Customers",
  description:
    "Understand distribution channels, direct and indirect distribution, intermediaries, channel levels, online and offline distribution, and real-world business examples.",
};

const understandItems = [
  { label: "How Distribution Channels Work", id: "how-it-works" },
  { label: "Direct Distribution", id: "direct-distribution" },
  { label: "Indirect Distribution", id: "indirect-distribution" },
  { label: "Types of Distribution Channels", id: "types" },
  { label: "Intermediaries and Their Roles", id: "intermediaries" },
  { label: "Online and Offline Channels", id: "online-offline" },
  { label: "Real-World Business Examples", id: "examples" },
  { label: "Choosing the Right Channel", id: "choosing" },
  { label: "Distribution Challenges", id: "challenges" },
  { label: "Key Takeaways", id: "takeaways" },
];

const sectionClass = "space-y-6 scroll-mt-24";
const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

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
    <div className={`flex items-center gap-3 rounded-xl border p-3 ${colors[color]}`}>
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
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon size={22} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        </div>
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

function ArrowSeparator({ vertical = false }) {
  return (
    <div className="flex items-center justify-center text-blue-400">
      {vertical ? <ArrowDown size={19} /> : <ArrowRight size={19} />}
    </div>
  );
}

export default function DistributionChannelsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-20 pt-8 text-left sm:px-6 lg:px-8">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
              <Network size={15} />
              BUSINESS FUNDAMENTALS
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Distribution Channels
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-700">
                A product can be excellent, affordable, and ready to sell.
                But how does it actually reach the customer? Understand the
                network of businesses, people, stores, and platforms that
                connects producers with buyers.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Explore How It Works <ArrowRight size={17} />
              </a>
              <a
                href="#examples"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                See Business Examples
              </a>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="relative mx-auto w-full max-w-xs">
            <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-900/5 backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Product Journey
                </span>
                <Route size={19} className="text-blue-600" />
              </div>

              <div className="space-y-2">
                <FlowNode
                  icon={Factory}
                  title="Producer"
                  subtitle="Makes the product"
                  color="indigo"
                />
                <ArrowSeparator vertical />
                <FlowNode
                  icon={Warehouse}
                  title="Distributor"
                  subtitle="Moves bulk stock"
                  color="blue"
                />
                <ArrowSeparator vertical />
                <FlowNode
                  icon={Store}
                  title="Retailer"
                  subtitle="Sells to buyers"
                  color="cyan"
                />
                <ArrowSeparator vertical />
                <FlowNode
                  icon={ShoppingCart}
                  title="Customer"
                  subtitle="Purchases the product"
                  color="emerald"
                />
              </div>

              <div className="mt-5 rounded-xl bg-blue-50 p-3 text-center">
                <p className="text-xs font-bold text-blue-700">
                  Product + Delivery + Availability
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND - HIDDEN ON MOBILE */}
      <section className="hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Layers3 size={21} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="text-sm text-slate-500">
              Jump directly to the part you want to explore.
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
          title="A Product Is Made. But How Does It Reach You?"
          description="Think about buying a packet of biscuits from a neighbourhood grocery shop. The shopkeeper probably did not manufacture those biscuits. Several businesses may have helped bring that packet from the factory to the shelf."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center gap-3">
              <ShoppingBag className="text-blue-600" size={23} />
              <h3 className="text-lg font-bold text-slate-900">
                What You See
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              You enter a shop, select a biscuit packet, pay the shopkeeper,
              and take it home. It looks like a simple transaction between
              two people.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <Network className="text-blue-600" size={23} />
              <h3 className="text-lg font-bold text-slate-900">
                What Happens Behind The Scenes
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-700">
              A manufacturer produces the biscuits, a distribution network
              transports them, a retailer stocks them, and finally you
              purchase them.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border-l-4 border-blue-500 bg-slate-50 p-5">
          <p className="text-base leading-8 text-slate-700">
            <strong className="text-slate-950">This entire route is called a distribution channel.</strong>{" "}
            It is the path through which a product or service moves from its
            producer to its final customer.
          </p>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          In business, producing something is only one part of the job.
          A company must also make its products available where customers
          want to buy them, in the quantities they need, and at the right time.
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className={sectionClass}>
        <SectionHeading
          eyebrow="The Basic Concept"
          title="How Do Distribution Channels Work?"
          description="A distribution channel connects different participants who help a product move from production to consumption."
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="grid gap-3 sm:grid-cols-4">
            <FlowNode
              icon={Factory}
              title="Manufacturer"
              subtitle="Produces goods"
              color="indigo"
            />
            <FlowNode
              icon={Warehouse}
              title="Distributor"
              subtitle="Supplies stock"
              color="blue"
            />
            <FlowNode
              icon={Store}
              title="Retailer"
              subtitle="Makes products available"
              color="cyan"
            />
            <FlowNode
              icon={Users}
              title="Customer"
              subtitle="Buys the product"
              color="emerald"
            />
          </div>

          <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <Truck className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Movement</p>
              <p className="mt-1 text-xs leading-6 text-slate-600">
                Products are transported between different locations.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <Boxes className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Availability</p>
              <p className="mt-1 text-xs leading-6 text-slate-600">
                Stock is stored and made available when customers need it.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <CircleDollarSign className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Transactions</p>
              <p className="mt-1 text-xs leading-6 text-slate-600">
                Businesses purchase, resell, and earn revenue along the way.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">
            A Simple Example
          </h3>
          <p className="text-sm leading-7 text-slate-600">
            Imagine a company manufacturing cooking oil in Gujarat. It may
            supply large quantities to distributors in different states.
            Those distributors supply local wholesalers or retailers.
            Retailers then sell individual bottles to households.
          </p>
          <p className="text-sm leading-7 text-slate-600">
            Without this network, the manufacturer would have to manage
            thousands of individual customer orders, deliveries, and local
            storage arrangements itself.
          </p>
        </div>
      </section>
<AdSlot />
      {/* DIRECT DISTRIBUTION */}
      <section id="direct-distribution" className={sectionClass}>
        <SectionHeading
          eyebrow="Channel Structure 01"
          title="Direct Distribution"
          description="The manufacturer or service provider sells directly to the final customer without using an independent intermediary to complete the sale."
        />

        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-7">
          <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <FlowNode
              icon={Factory}
              title="Producer"
              subtitle="Makes and sells the product"
              color="indigo"
            />
            <div className="flex justify-center">
              <ArrowRight className="hidden text-blue-600 sm:block" size={25} />
              <ArrowDown className="text-blue-600 sm:hidden" size={22} />
            </div>
            <FlowNode
              icon={Users}
              title="Customer"
              subtitle="Buys directly"
              color="emerald"
            />
          </div>
          <p className="mt-4 text-center text-xs font-bold text-blue-700">
            One direct connection between seller and buyer
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Monitor} title="Selling Through A Website">
            A clothing brand sells its products through its own website.
            Customers place orders directly with the brand rather than
            purchasing from an independent retailer.
          </InfoCard>
          <InfoCard icon={Store} title="Selling From Your Own Shop" color="cyan">
            A furniture manufacturer operates its own showroom and sells
            products directly to customers visiting the showroom.
          </InfoCard>
          <InfoCard icon={Smartphone} title="Selling Through An App" color="violet">
            A software company sells subscriptions through its own website
            or application and manages customer relationships itself.
          </InfoCard>
          <InfoCard icon={Handshake} title="Direct Business Sales" color="emerald">
            A manufacturer supplies equipment directly to a factory that
            needs it, without selling through a separate dealer.
          </InfoCard>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">
            Advantages Of Direct Distribution
          </h3>
          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18} />
              <span><strong className="text-slate-900">Greater control:</strong> The business controls pricing, branding, customer experience, and communication.</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18} />
              <span><strong className="text-slate-900">Direct customer feedback:</strong> The company can understand customer preferences and complaints firsthand.</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18} />
              <span><strong className="text-slate-900">No independent reseller margin:</strong> The company does not have to share the selling margin with an independent retailer or distributor.</span>
            </li>
          </ul>

          <h3 className="pt-3 text-lg font-bold text-slate-900">
            Limitations Of Direct Distribution
          </h3>
          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li className="flex gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-amber-600" size={18} />
              <span>The company must arrange its own marketing, order management, storage, and delivery operations.</span>
            </li>
            <li className="flex gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-amber-600" size={18} />
              <span>Reaching customers across a large geographical area can become expensive and operationally difficult.</span>
            </li>
            <li className="flex gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-amber-600" size={18} />
              <span>Building trust and customer reach may take time, especially for a new brand.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            <strong className="text-blue-900">Business reality:</strong>{" "}
            Direct distribution does not automatically mean higher profit.
            A business may avoid reseller margins but spend more on advertising,
            delivery, customer support, returns, and maintaining its own
            sales infrastructure.
          </p>
        </div>
      </section>

      {/* INDIRECT DISTRIBUTION */}
      <section id="indirect-distribution" className={sectionClass}>
        <SectionHeading
          eyebrow="Channel Structure 02"
          title="Indirect Distribution"
          description="A business uses one or more independent intermediaries to make its products available to customers."
        />

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 sm:p-7">
          <div className="space-y-2">
            <FlowNode icon={Factory} title="Manufacturer" subtitle="Produces goods" color="indigo" />
            <ArrowSeparator vertical />
            <FlowNode icon={Warehouse} title="Distributor" subtitle="Purchases and supplies bulk stock" color="blue" />
            <ArrowSeparator vertical />
            <FlowNode icon={Store} title="Retailer" subtitle="Sells individual units" color="cyan" />
            <ArrowSeparator vertical />
            <FlowNode icon={Users} title="Customer" subtitle="Purchases the product" color="emerald" />
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          Consider a toothpaste manufacturer that wants to sell products
          across thousands of Indian towns. Instead of delivering each tube
          to every shop, it can work with distributors and retailers who
          already have local networks.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Globe} title="Wider Market Reach">
            Distributors and retailers help manufacturers reach geographical
            areas that would be difficult to serve independently.
          </InfoCard>
          <InfoCard icon={Truck} title="Existing Logistics Networks" color="cyan">
            Intermediaries may already have warehouses, delivery vehicles,
            local contacts, and established supply relationships.
          </InfoCard>
          <InfoCard icon={Users} title="Local Market Knowledge" color="violet">
            Retailers understand local buying habits, customer preferences,
            and demand patterns.
          </InfoCard>
          <InfoCard icon={Boxes} title="Lower Operational Burden" color="emerald">
            Manufacturers can focus more on production while other businesses
            handle parts of storage, distribution, and selling.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="text-amber-700" size={20} />
            <h3 className="font-bold text-amber-900">The Trade-Off</h3>
          </div>
          <p className="text-sm leading-7 text-slate-700">
            Every independent intermediary may require a margin or commission.
            The manufacturer may also have less control over final retail
            pricing, product presentation, and customer interactions.
          </p>
        </div>
      </section>

      {/* TYPES */}
      <section id="types" className={sectionClass}>
        <SectionHeading
          eyebrow="Understanding Channel Levels"
          title="Types Of Distribution Channels"
          description="Distribution channels are commonly classified by the number of intermediary levels between the producer and the final customer."
        />

        <div className="space-y-5">
          <div className={cardClass}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">
                1. Zero-Level Channel
              </h3>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                Direct
              </span>
            </div>
            <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
              <FlowNode icon={Factory} title="Producer" subtitle="Makes product" />
              <ArrowSeparator />
              <FlowNode icon={Users} title="Customer" subtitle="Buys product" color="emerald" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              There are no independent distribution intermediaries between
              the producer and the buyer. Example: A baker selling bread
              directly from their own bakery.
            </p>
          </div>

          <div className={cardClass}>
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                2. One-Level Channel
              </h3>
            </div>
            <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <FlowNode icon={Factory} title="Producer" subtitle="Makes product" />
              <ArrowSeparator />
              <FlowNode icon={Store} title="Retailer" subtitle="Sells product" color="cyan" />
              <ArrowSeparator />
              <FlowNode icon={Users} title="Customer" subtitle="Buys product" color="emerald" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              One intermediary, usually a retailer, is involved. Example:
              A clothing manufacturer supplies products to a retail store,
              which sells them to customers.
            </p>
          </div>

          <div className={cardClass}>
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                3. Two-Level Channel
              </h3>
            </div>
            <div className="space-y-2 sm:hidden">
              <FlowNode icon={Factory} title="Producer" subtitle="Makes product" />
              <ArrowSeparator vertical />
              <FlowNode icon={Warehouse} title="Wholesaler" subtitle="Purchases bulk stock" />
              <ArrowSeparator vertical />
              <FlowNode icon={Store} title="Retailer" subtitle="Sells individual units" color="cyan" />
              <ArrowSeparator vertical />
              <FlowNode icon={Users} title="Customer" subtitle="Buys product" color="emerald" />
            </div>
            <div className="hidden items-center gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
              <FlowNode icon={Factory} title="Producer" subtitle="Makes goods" />
              <ArrowSeparator />
              <FlowNode icon={Warehouse} title="Wholesaler" subtitle="Bulk stock" />
              <ArrowSeparator />
              <FlowNode icon={Store} title="Retailer" subtitle="Sells goods" color="cyan" />
              <ArrowSeparator />
              <FlowNode icon={Users} title="Customer" subtitle="Buys goods" color="emerald" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              A wholesaler purchases products in bulk and supplies them to
              retailers. Example: A grocery brand supplies wholesalers,
              who distribute its products to local shops.
            </p>
          </div>

          <div className={cardClass}>
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                4. Three-Level Channel
              </h3>
            </div>
            <div className="space-y-2">
              <FlowNode icon={Factory} title="Producer" subtitle="Manufactures goods" />
              <ArrowSeparator vertical />
              <FlowNode icon={Building2} title="Agent" subtitle="Connects producers with wholesalers" color="violet" />
              <ArrowSeparator vertical />
              <FlowNode icon={Warehouse} title="Wholesaler" subtitle="Purchases bulk stock" />
              <ArrowSeparator vertical />
              <FlowNode icon={Store} title="Retailer" subtitle="Sells to customers" color="cyan" />
              <ArrowSeparator vertical />
              <FlowNode icon={Users} title="Customer" subtitle="Purchases product" color="emerald" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              An agent or broker helps connect the producer with wholesalers.
              This can be useful when entering unfamiliar markets or
              coordinating large-scale distribution.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            How Are Channel Levels Counted?
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            Count the independent intermediary levels between the producer
            and the final customer. A zero-level channel has no intermediary.
            A two-level channel has two intermediaries. The manufacturer
            and final customer are not counted as intermediary levels.
          </p>
        </div>
      </section>
<AdSlot />
      {/* INTERMEDIARIES */}
      <section id="intermediaries" className={sectionClass}>
        <SectionHeading
          eyebrow="The People And Businesses In Between"
          title="Who Are Distribution Intermediaries?"
          description="Intermediaries are businesses or individuals that help products move through the distribution network. Each may perform a different commercial or logistical function."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Building2} title="Wholesalers">
            Wholesalers purchase goods in relatively large quantities and
            resell them to retailers or other business buyers. They help
            smaller shops obtain stock without buying directly from every
            manufacturer.
          </InfoCard>
          <InfoCard icon={Store} title="Retailers" color="cyan">
            Retailers sell products directly to final consumers. Grocery
            shops, supermarkets, clothing stores, and electronics shops
            are common examples.
          </InfoCard>
          <InfoCard icon={Handshake} title="Agents And Brokers" color="violet">
            Agents and brokers connect buyers and sellers, negotiate deals,
            or represent manufacturers. They may earn a commission rather
            than purchasing and owning the goods themselves.
          </InfoCard>
          <InfoCard icon={Truck} title="Distributors" color="emerald">
            Distributors obtain products from manufacturers and supply them
            to retailers, dealers, or other business customers. They may
            manage stock, sales territories, and delivery operations.
          </InfoCard>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <div className="bg-slate-900 p-5">
            <h3 className="text-lg font-bold text-white">
              Distributor Vs Wholesaler Vs Retailer
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Their responsibilities can overlap, but their usual roles differ.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="p-4 font-bold">Participant</th>
                  <th className="p-4 font-bold">Typical Role</th>
                  <th className="p-4 font-bold">Common Buyer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Distributor</td>
                  <td className="p-4">Supplies products across a territory or market.</td>
                  <td className="p-4">Retailers, dealers, wholesalers</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Wholesaler</td>
                  <td className="p-4">Purchases and resells goods in bulk.</td>
                  <td className="p-4">Retailers and businesses</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Retailer</td>
                  <td className="p-4">Sells individual products to consumers.</td>
                  <td className="p-4">Final customers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          <strong className="text-slate-900">Important distinction:</strong>{" "}
          A distributor may also operate as a wholesaler. The exact business
          model depends on the industry, contract, territory, and commercial
          responsibilities. These terms are not always mutually exclusive.
        </p>
      </section>

      {/* FUNCTIONS */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Why They Matter"
          title="What Do Distribution Channels Actually Do?"
          description="A distribution channel does much more than transport a product. It helps solve several problems between production and consumption."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Truck} title="Transportation">
            Moves goods from factories and warehouses to stores and customers.
          </InfoCard>
          <InfoCard icon={Warehouse} title="Storage" color="cyan">
            Keeps products available until customers or retailers need them.
          </InfoCard>
          <InfoCard icon={Boxes} title="Breaking Bulk" color="violet">
            Converts large quantities into smaller quantities that shops
            and consumers can purchase.
          </InfoCard>
          <InfoCard icon={CircleDollarSign} title="Financing" color="emerald">
            Some intermediaries purchase inventory and provide working
            capital support within the supply chain.
          </InfoCard>
          <InfoCard icon={Search} title="Market Information" color="amber">
            Provides information about demand, customer preferences,
            competitors, and local market conditions.
          </InfoCard>
          <InfoCard icon={ShieldCheck} title="Risk Bearing">
            Businesses holding inventory may bear risks associated with
            damage, theft, unsold stock, and changing demand.
          </InfoCard>
        </div>
      </section>

      {/* ONLINE AND OFFLINE */}
      <section id="online-offline" className={sectionClass}>
        <SectionHeading
          eyebrow="Modern Distribution"
          title="Online Vs Offline Distribution Channels"
          description="Technology has changed how products reach customers. Businesses can now sell through physical stores, digital platforms, or a combination of both."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <Store className="text-blue-600" size={25} />
              <h3 className="text-xl font-bold text-slate-900">
                Offline Distribution
              </h3>
            </div>
            <div className="mb-5 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-center gap-3">
                <Factory className="text-indigo-600" />
                <ArrowRight className="text-slate-400" />
                <Warehouse className="text-blue-600" />
                <ArrowRight className="text-slate-400" />
                <Store className="text-cyan-600" />
                <ArrowRight className="text-slate-400" />
                <Users className="text-emerald-600" />
              </div>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              Products reach customers through physical shops, dealers,
              distributors, supermarkets, showrooms, and other physical
              selling locations.
            </p>
            <p className="mt-4 text-sm font-bold text-slate-900">
              Examples
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>Buying groceries from a neighbourhood shop.</li>
              <li>Purchasing a refrigerator from an electronics showroom.</li>
              <li>Buying medicines from a pharmacy.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6">
            <div className="mb-5 flex items-center gap-3">
              <ShoppingCart className="text-blue-600" size={25} />
              <h3 className="text-xl font-bold text-slate-900">
                Online Distribution
              </h3>
            </div>
            <div className="mb-5 rounded-xl bg-white p-4">
              <div className="flex items-center justify-center gap-3">
                <Factory className="text-indigo-600" />
                <ArrowRight className="text-slate-400" />
                <Monitor className="text-blue-600" />
                <ArrowRight className="text-slate-400" />
                <Truck className="text-cyan-600" />
                <ArrowRight className="text-slate-400" />
                <Users className="text-emerald-600" />
              </div>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              Customers discover and purchase products through websites,
              mobile applications, online marketplaces, and digital ordering
              systems.
            </p>
            <p className="mt-4 text-sm font-bold text-slate-900">
              Examples
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>Ordering a phone from an online marketplace.</li>
              <li>Buying directly from a brand's website.</li>
              <li>Ordering groceries through a delivery application.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-50 p-6">
          <div className="mb-3 flex items-center gap-2">
            <RefreshCw className="text-indigo-600" size={22} />
            <h3 className="text-lg font-bold text-slate-900">
              Omnichannel Distribution
            </h3>
          </div>
          <p className="text-sm leading-7 text-slate-700">
            Omnichannel distribution integrates multiple selling and customer
            interaction channels so that customers can move between them
            more smoothly.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            For example, a customer may explore a product on a company's
            website, visit its physical store to inspect it, place an order
            through its app, and receive delivery at home.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4">
              <Monitor className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Website</p>
              <p className="text-xs text-slate-500">Discover products</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <Store className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Store</p>
              <p className="text-xs text-slate-500">Inspect products</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <Truck className="mb-2 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-900">Delivery</p>
              <p className="text-xs text-slate-500">Receive the order</p>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* EXAMPLES */}
      <section id="examples" className={sectionClass}>
        <SectionHeading
          eyebrow="Business In The Real World"
          title="Real-World Examples Of Distribution Channels"
          description="Different businesses use different distribution arrangements depending on their products, customers, operational capabilities, and market reach."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <ExampleCard
            icon={Package}
            title="FMCG Products"
            tag="Indirect Distribution"
          >
            <p>
              Companies such as <strong>Hindustan Unilever</strong> sell
              everyday consumer products through extensive distribution
              networks that serve retailers and other selling outlets.
            </p>
            <p className="mt-3">
              A packet of soap may pass through several distribution stages
              before reaching a neighbourhood grocery shop.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: Large market coverage and frequent product
              availability.
            </p>
          </ExampleCard>

          <ExampleCard
            icon={Smartphone}
            title="Apple"
            tag="Direct And Indirect"
          >
            <p>
              <strong>Apple</strong> sells through its own online store and
              physical retail stores, while also using authorized resellers
              and other retail partners.
            </p>
            <p className="mt-3">
              A customer may purchase an iPhone directly from Apple or
              from an authorized retail partner.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: A combination of brand control and wider
              market access.
            </p>
          </ExampleCard>

          <ExampleCard
            icon={ShoppingCart}
            title="Amazon Marketplace"
            tag="Digital Distribution Platform"
          >
            <p>
              <strong>Amazon</strong> provides a platform where customers
              can purchase products from different sellers. Depending on
              the arrangement, sellers may manage fulfilment themselves
              or use Amazon fulfilment services.
            </p>
            <p className="mt-3">
              Amazon is therefore not necessarily the manufacturer or
              owner of every product listed on its marketplace.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: Access to online customers, marketplace
              infrastructure, and fulfilment options.
            </p>
          </ExampleCard>

          <ExampleCard
            icon={Store}
            title="Local Bakery"
            tag="Direct Distribution"
          >
            <p>
              A bakery prepares cakes and bread in its own kitchen and
              sells them directly through its counter.
            </p>
            <p className="mt-3">
              The bakery may also accept orders through WhatsApp or its
              own website and deliver to customers.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: Local customer relationships and control
              over freshness and service.
            </p>
          </ExampleCard>

          <ExampleCard
            icon={Shirt}
            title="Fashion Brands"
            tag="Mixed Distribution"
          >
            <p>
              A fashion brand may sell through its own stores, its website,
              large online marketplaces, and independent multi-brand
              clothing retailers.
            </p>
            <p className="mt-3">
              The same brand can therefore operate several distribution
              channels simultaneously.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: Reaching different customer groups through
              different shopping preferences.
            </p>
          </ExampleCard>

          <ExampleCard
            icon={BriefcaseBusiness}
            title="Industrial Equipment"
            tag="Business-To-Business"
          >
            <p>
              A machinery manufacturer may sell expensive equipment
              directly to large factories while appointing authorized
              dealers or agents in other regions.
            </p>
            <p className="mt-3">
              Dealers may also help with installation, maintenance,
              replacement parts, and after-sales service.
            </p>
            <p className="mt-3 font-bold text-blue-700">
              Why this works: Technical support and local service
              capabilities.
            </p>
          </ExampleCard>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            What Do These Examples Teach Us?
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            There is no single distribution channel that works for every
            business. Even large companies can use multiple channels at
            the same time. The best arrangement depends on the product,
            customer, geographical reach, and cost of serving the market.
          </p>
        </div>
      </section>

      {/* CHOOSING */}
      <section id="choosing" className={sectionClass}>
        <SectionHeading
          eyebrow="Business Decision-Making"
          title="How Does A Business Choose The Right Distribution Channel?"
          description="A distribution decision should be based on how the business wants to serve customers, not simply on which channel is most popular."
        />

        <div className="space-y-4">
          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShoppingCart size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">1. Nature Of The Product</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Perishable products such as fresh milk may require frequent
                and carefully managed deliveries. Heavy industrial machinery
                may need specialized transport and installation arrangements.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">2. Customer Preferences</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Some customers prefer visiting physical stores, while others
                prefer online ordering and home delivery. The channel should
                match how the target customers want to purchase.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">3. Geographical Coverage</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                A company selling across India may need regional distributors
                and local retail partners. A business serving one city may
                be able to manage direct delivery.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CircleDollarSign size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">4. Distribution Costs</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Businesses compare transportation, warehousing, commissions,
                platform charges, packaging, returns, and other operating
                expenses.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">5. Desired Control</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                A brand that wants greater control over pricing, customer
                service, and product presentation may prefer more direct
                selling. Other businesses may prioritize rapid expansion
                through independent partners.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <TrendingUp size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">6. Business Size And Resources</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                A small startup may not have the capital or staff to maintain
                its own warehouses and delivery network. Working with
                established partners may be more practical.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="mb-2 font-bold text-slate-900">
            Practical Business Scenario
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            Suppose you manufacture handmade furniture in Ludhiana. You
            could sell directly through your showroom and website, while
            appointing dealers in Delhi, Chandigarh, and other cities.
            This combination gives you direct customer relationships in
            your home market and a wider reach elsewhere.
          </p>
        </div>
      </section>

      {/* CHALLENGES */}
      <section id="challenges" className={sectionClass}>
        <SectionHeading
          eyebrow="The Reality Of Distribution"
          title="Common Distribution Challenges"
          description="Having a distribution network does not guarantee that products will reach customers efficiently. Businesses must continuously manage the problems that occur within it."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={Truck} title="Transportation Delays">
            Traffic, fuel costs, poor road conditions, weather, and logistical
            disruptions can delay deliveries and affect product availability.
          </InfoCard>
          <InfoCard icon={Warehouse} title="Inventory Problems" color="cyan">
            Too much stock increases storage costs and the risk of unsold
            goods. Too little stock can result in lost sales.
          </InfoCard>
          <InfoCard icon={CircleDollarSign} title="High Distribution Costs" color="amber">
            Warehousing, transportation, packaging, commissions, and returns
            can reduce the amount of money a business earns from each sale.
          </InfoCard>
          <InfoCard icon={Users} title="Channel Conflicts" color="violet">
            Manufacturers, distributors, and retailers may disagree over
            territories, pricing, discounts, or who should serve particular
            customers.
          </InfoCard>
          <InfoCard icon={AlertTriangle} title="Poor Market Coverage">
            A company may have distributors but still fail to reach remote
            areas or smaller retailers effectively.
          </InfoCard>
          <InfoCard icon={ShieldCheck} title="Product Damage And Loss">
            Improper handling, storage conditions, theft, and packaging
            failures can damage goods before they reach customers.
          </InfoCard>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-2 flex items-center gap-2 font-bold text-amber-900">
            <Lightbulb size={20} />
            A Reality Many Businesses Overlook
          </h3>
          <p className="text-sm leading-7 text-slate-700">
            Getting a product listed on a marketplace or appointing a
            distributor is not the same as achieving successful distribution.
            The real test is whether the product is available, delivered
            reliably, competitively priced, and profitable to sell.
          </p>
        </div>
      </section>
<AdSlot />
      {/* COST AND MARGIN */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Understanding The Economics"
          title="How Distribution Channels Affect Product Prices And Profit"
          description="Each participant may add costs or a commercial margin before the product reaches the final customer."
        />

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="bg-slate-900 p-5">
            <h3 className="font-bold text-white">
              Illustrative Distribution Price Breakdown
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Hypothetical example for understanding, not actual market pricing.
            </p>
          </div>

          <div className="space-y-4 p-5">
            {[
              { label: "Manufacturer's Selling Price", price: "₹100", width: "50%", color: "bg-indigo-500" },
              { label: "Distributor's Selling Price", price: "₹115", width: "58%", color: "bg-blue-500" },
              { label: "Wholesaler's Selling Price", price: "₹125", width: "63%", color: "bg-cyan-500" },
              { label: "Retail Selling Price", price: "₹140", width: "70%", color: "bg-emerald-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="font-bold text-slate-700">{item.label}</span>
                  <span className="font-bold text-slate-900">{item.price}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: item.width }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-blue-50 p-5">
            <p className="text-sm leading-7 text-slate-700">
              The difference between these selling prices may include
              operating costs, transportation, handling expenses, and
              profit margins. It does not mean that the entire difference
              is profit.
            </p>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          For example, a distributor selling a product for ₹115 after
          purchasing it for ₹100 has a ₹15 gross difference. But the
          distributor may still have to pay for transport, storage,
          employees, and other expenses.
        </p>
      </section>

      {/* DISTRIBUTION VS SUPPLY CHAIN */}
      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Important Business Distinction"
          title="Distribution Channels Vs Supply Chain"
          description="These two concepts are closely connected, but they do not mean exactly the same thing."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
            <Network className="mb-4 text-blue-600" size={27} />
            <h3 className="mb-3 text-xl font-bold text-slate-900">
              Distribution Channel
            </h3>
            <p className="text-sm leading-7 text-slate-700">
              Focuses on the route and participants involved in making a
              product or service available to the final customer.
            </p>
            <p className="mt-4 text-sm font-bold text-blue-700">
              Main question: How does the product reach the buyer?
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
            <Boxes className="mb-4 text-indigo-600" size={27} />
            <h3 className="mb-3 text-xl font-bold text-slate-900">
              Supply Chain
            </h3>
            <p className="text-sm leading-7 text-slate-700">
              Covers the broader network and activities involved in sourcing
              raw materials, manufacturing, storing, transporting, and
              delivering products.
            </p>
            <p className="mt-4 text-sm font-bold text-indigo-700">
              Main question: How is the product sourced, produced, and delivered?
            </p>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          A distribution channel is an important part of the broader supply
          chain. The supply chain begins much earlier, often with raw
          materials and suppliers, while distribution focuses on making
          finished products available to customers.
        </p>
      </section>

      {/* KEY TAKEAWAYS */}
      <section id="takeaways" className={sectionClass}>
        <SectionHeading
          eyebrow="Remember The Essentials"
          title="Key Takeaways About Distribution Channels"
          description="The most important ideas to remember when studying or applying this business concept."
        />

        <div className="space-y-3">
          {[
            "A distribution channel is the route through which products or services reach final customers.",
            "Direct distribution involves selling without independent distribution intermediaries.",
            "Indirect distribution uses intermediaries such as distributors, wholesalers, and retailers.",
            "Channel levels are counted by the number of intermediary levels between the producer and the final customer.",
            "Intermediaries help with transportation, storage, market coverage, selling, and other activities.",
            "Businesses can use physical stores, online platforms, or both.",
            "Omnichannel distribution integrates different customer-facing channels.",
            "The right distribution channel depends on product characteristics, customer preferences, cost, resources, and desired control.",
            "More intermediaries can increase market reach but may also increase costs and reduce control.",
            "A successful distribution system must balance customer availability, reliability, and profitability.",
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
          title="Distribution Channels FAQs"
          description="Quick answers to common questions about distribution channels."
        />

        <div className="space-y-3">
          {[
            {
              q: "What Is A Distribution Channel In Simple Words?",
              a: "A distribution channel is the path through which a product moves from its producer to the customer. It may involve distributors, wholesalers, retailers, or direct selling.",
            },
            {
              q: "What Are The Main Types Of Distribution Channels?",
              a: "The two broad types are direct and indirect distribution. They can also be classified by channel levels: zero-level, one-level, two-level, and three-level channels.",
            },
            {
              q: "What Is An Example Of Direct Distribution?",
              a: "A bakery selling bread directly from its own shop is an example. A manufacturer selling through its own website can also use direct distribution.",
            },
            {
              q: "What Is An Example Of Indirect Distribution?",
              a: "A manufacturer selling goods to a distributor, who supplies retailers that sell to customers, is an example of indirect distribution.",
            },
            {
              q: "What Is The Difference Between A Distributor And A Retailer?",
              a: "A distributor generally supplies products to businesses such as retailers and dealers. A retailer generally sells products directly to final consumers.",
            },
            {
              q: "Can A Company Use Both Direct And Indirect Distribution?",
              a: "Yes. A company can sell through its own website and stores while also supplying independent retailers, distributors, and authorized dealers.",
            },
            {
              q: "Are Online Marketplaces Distribution Channels?",
              a: "Online marketplaces can act as digital sales channels connecting sellers with customers. The actual physical fulfilment may be managed by the seller, marketplace, or a logistics partner.",
            },
            {
              q: "Why Are Distribution Channels Important?",
              a: "They help businesses make products available to customers, expand market reach, manage inventory and transportation, and connect production with demand.",
            },
            {
              q: "Is A Distribution Channel The Same As A Supply Chain?",
              a: "No. A distribution channel focuses on the route through which a product reaches customers. A supply chain covers the wider process from sourcing and production to final delivery.",
            },
            {
              q: "Which Distribution Channel Is Best?",
              a: "There is no universally best channel. The right choice depends on the product, customers, geography, available resources, costs, and the level of control the business wants.",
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
            Production Creates Products. Distribution Connects Them With People.
          </h2>
          <p className="text-base leading-8 text-slate-700">
            A business cannot succeed simply by manufacturing a good product.
            It must also make that product accessible to the right customers.
            Whether through direct selling, distributors, retailers, online
            marketplaces, or a combination of channels, distribution plays
            a major role in turning production into actual sales.
          </p>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Review The Distribution Process <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}
