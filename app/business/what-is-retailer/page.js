
import {
  Store,
  Factory,
  Truck,
  ShoppingBasket,
  UserRound,
  Package,
  Boxes,
  CreditCard,
  TrendingUp,
  TrendingDown,
  ChartNoAxesCombined,
  ClipboardList,
  Search,
  ShieldCheck,
  Clock,
  Smartphone,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
  BadgePercent,
  PackageCheck,
  CircleDollarSign,
  Users,
  Target,
  BarChart3,
  MapPin,
  ShoppingCart,
  Wallet,
  Banknote,
  RefreshCw,
  Globe,
  Scale,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is a Retailer? Meaning, Functions, Types & Real Examples",
  description:
    "Learn what a retailer is, how retail businesses operate, their main functions, types, income, profit, business decisions, and real-world retail challenges.",
};

const learningTopics = [
  { id: "retailer-meaning", label: "Meaning of a Retailer" },
  { id: "how-retailing-works", label: "How Retailing Works" },
  { id: "retailer-functions", label: "Functions of a Retailer" },
  { id: "types-of-retailers", label: "Types of Retailers" },
  { id: "retailer-earning", label: "How Retailers Earn Money" },
  { id: "retailer-decisions", label: "Decisions Retailers Make" },
  { id: "retail-challenges", label: "Real Challenges in Retail" },
  { id: "retailer-vs-wholesaler", label: "Retailer vs Wholesaler" },
  { id: "retail-visualization", label: "A Retailer's Real-Life Decision" },
];

const retailerFunctions = [
  {
    icon: Search,
    title: "Understanding Customer Needs",
    description:
      "Retailers observe what customers need, what they can afford, and which products they purchase regularly. This helps them decide which products to offer.",
    color: "blue",
  },
  {
    icon: PackageCheck,
    title: "Purchasing and Stocking",
    description:
      "Retailers select suppliers, compare purchase prices, order products, and maintain suitable stock levels to meet customer demand.",
    color: "purple",
  },
  {
    icon: Boxes,
    title: "Product Assortment and Display",
    description:
      "Products are arranged by category, size, price, brand, or purpose so customers can find and compare available options.",
    color: "orange",
  },
  {
    icon: CreditCard,
    title: "Selling and Payment",
    description:
      "Retailers communicate prices, help customers choose products, accept payments, and provide bills or receipts.",
    color: "green",
  },
  {
    icon: ShieldCheck,
    title: "Customer Support",
    description:
      "Handling complaints, exchanges, returns, warranties, and product-related questions helps build customer confidence.",
    color: "pink",
  },
  {
    icon: ClipboardList,
    title: "Inventory Management",
    description:
      "Retailers monitor incoming goods, sales, damaged products, and remaining stock to identify when and what to reorder.",
    color: "cyan",
  },
];

const retailerTypes = [
  {
    icon: Store,
    title: "Department Stores",
    description:
      "Large stores that sell different categories of products under one roof, such as clothing, cosmetics, electronics, and household goods.",
    example:
      "A large shopping store with separate sections for clothing, accessories, and home products.",
    color: "blue",
  },
  {
    icon: ShoppingBasket,
    title: "Supermarkets",
    description:
      "Self-service retail stores that mainly sell groceries, packaged food, beverages, personal care products, and household essentials.",
    example:
      "A supermarket where customers select groceries and pay at a checkout counter.",
    color: "green",
  },
  {
    icon: Package,
    title: "Specialty Stores",
    description:
      "Stores that concentrate on a particular product category and may offer specialised knowledge or a more focused selection.",
    example:
      "A shop specialising in footwear, mobile phones, books, or sports equipment.",
    color: "purple",
  },
  {
    icon: MapPin,
    title: "Convenience Stores",
    description:
      "Small and accessible shops that focus on everyday products and quick purchases, often serving nearby residential areas.",
    example:
      "A neighbourhood shop selling milk, snacks, bread, and daily essentials.",
    color: "orange",
  },
  {
    icon: Smartphone,
    title: "Online Retailers",
    description:
      "Businesses that sell through websites or mobile applications. Customers browse products, place orders, and receive deliveries.",
    example:
      "An online store selling clothing, electronics, or home accessories directly to consumers.",
    color: "cyan",
  },
  {
    icon: Users,
    title: "Independent Retailers",
    description:
      "Individually owned shops that serve local customers and may compete through personal service, convenience, and relationships.",
    example:
      "A family-owned grocery, stationery, or clothing shop.",
    color: "pink",
  },
];

const retailerDecisions = [
  {
    icon: Target,
    title: "What Should I Stock?",
    detail:
      "A retailer must understand local demand. Buying products that customers do not need can leave money locked in unsold inventory.",
  },
  {
    icon: BadgePercent,
    title: "What Price Should I Charge?",
    detail:
      "The selling price must consider purchase cost, operating expenses, competitor prices, customer expectations, and the value offered.",
  },
  {
    icon: Clock,
    title: "When Should I Reorder?",
    detail:
      "Ordering too late can cause stockouts. Ordering too early can increase storage costs and keep cash tied up in products.",
  },
  {
    icon: TrendingUp,
    title: "Which Products Are Performing?",
    detail:
      "Sales records help identify fast-moving products, slow-moving products, seasonal demand, and items that may need a different strategy.",
  },
];

const retailChallenges = [
  {
    title: "High Sales Do Not Always Mean High Profit",
    description:
      "A shop may sell a large number of products but still earn very little if its margins are low or its operating expenses are high.",
  },
  {
    title: "Unsold Stock Can Become a Financial Burden",
    description:
      "Products that remain unsold occupy space and keep money tied up. Some may become outdated, damaged, or difficult to sell.",
  },
  {
    title: "Customers Compare More Than Prices",
    description:
      "Convenience, product quality, trust, availability, service, return policies, and delivery speed can all influence a purchase.",
  },
  {
    title: "The Supplier's Price Is Not the Final Cost",
    description:
      "Transportation, packaging, storage, payment charges, and damaged goods can reduce the amount a retailer actually earns.",
  },
];

const colorClasses = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
  orange: "bg-orange-50 text-orange-700 border-orange-100",
  green: "bg-emerald-50 text-emerald-700 border-emerald-100",
  pink: "bg-pink-50 text-pink-700 border-pink-100",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
};

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}

      <h2 className="text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
        {children}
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
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colorClasses[color]}`}
      >
        <Icon size={21} />
      </div>

      <h3 className="text-lg font-bold text-slate-900">{title}</h3>

      <div className="mt-2 text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function RealityBox({ title, children }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-lg bg-amber-100 p-2 text-amber-700">
          <Lightbulb size={19} />
        </div>

        <div>
          <h3 className="font-bold text-amber-950">{title}</h3>

          <p className="mt-2 text-sm leading-7 text-amber-900/90">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}

function FlowNode({ icon: Icon, title, subtitle, color }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm sm:p-4">
      <div className={`mb-2 rounded-xl p-3 ${color}`}>
        <Icon size={23} />
      </div>

      <p className="text-sm font-bold text-slate-900">{title}</p>

      <p className="mt-1 text-xs leading-5 text-slate-500">{subtitle}</p>
    </div>
  );
}

export default function WhatIsRetailerPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* ONE CENTERED PARENT FOR THE ENTIRE PAGE */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">

        {/* HERO */}
        <section className="relative mt-6 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 sm:mt-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-sky-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                <Store size={16} />
                Business Fundamentals
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                What Is a{" "}
                <span className="text-blue-700">Retailer?</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                A retailer is the business that brings products within reach
                of the final customer. But behind a simple purchase are
                decisions about suppliers, stock, pricing, customer
                expectations, and business risk.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Explore how retailers operate in the real world, how they earn
                money, and why running a shop involves much more than simply
                buying and selling products.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2 text-slate-700">
                  <span className="font-bold text-blue-700">Focus:</span>{" "}
                  Retail Business
                </span>

                <span className="rounded-full border border-blue-200 bg-white px-4 py-2 text-slate-700">
                  <span className="font-bold text-blue-700">Approach:</span>{" "}
                  Practical Understanding
                </span>
              </div>
            </div>

            {/* HERO ICON DIAGRAM */}
            <div className="hidden lg:block">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-900/5">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      The Retail Connection
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      From product source to final customer
                    </p>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <ChartNoAxesCombined size={23} />
                  </div>
                </div>

                <div className="space-y-3">

                  <div className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-purple-50 p-4">
                    <div className="rounded-xl bg-white p-3 text-purple-700 shadow-sm">
                      <Factory size={25} />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        Manufacturer
                      </p>
                      <p className="text-xs text-slate-600">
                        Produces the goods
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center text-slate-400">
                    <ArrowDown size={21} />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">
                    <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                      <Store size={25} />
                    </div>

                    <div>
                      <p className="font-bold text-blue-900">Retailer</p>
                      <p className="text-xs text-blue-800">
                        Selects, stocks, displays, and sells products
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center text-slate-400">
                    <ArrowDown size={21} />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                    <div className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
                      <UserRound size={25} />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        Final Customer
                      </p>
                      <p className="text-xs text-slate-600">
                        Purchases for personal use
                      </p>
                    </div>
                  </div>

                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center text-xs leading-5 text-slate-600">
                  The retailer connects available products with actual
                  customer demand.
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* LEARNING GUIDE */}
        <section className="hidden py-8 md:block">
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6">

            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
                <ClipboardList size={20} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  What You Will Understand
                </h2>

                <p className="text-sm text-slate-600">
                  Use this guide to explore each part of retailing.
                </p>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {learningTopics.map((topic, index) => (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="group flex items-center gap-3 text-sm text-slate-700 transition-colors hover:text-blue-700"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm ring-1 ring-blue-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-bold">{topic.label}</span>

                  <ArrowUpRight
                    size={15}
                    className="ml-auto shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* MAIN ARTICLE - CENTERED INSIDE THE SAME PARENT */}
        <div className="mx-auto w-full max-w-4xl py-10 lg:py-14">
          <article className="w-full space-y-16">

            {/* 01 - MEANING */}
            <section id="retailer-meaning" className="scroll-mt-24">
              <SectionHeading
                eyebrow="01 · The Basic Idea"
                description="A retailer is the final selling link in the distribution process in most traditional supply chains."
              >
                What Is a Retailer?
              </SectionHeading>

              <p className="text-base leading-8 text-slate-700">
                A <strong>retailer</strong> is a person or business that sells
                goods directly to the final consumer, usually in quantities
                suitable for personal or household use. Retailers purchase
                products from manufacturers, wholesalers, distributors, or
                other suppliers and make those products available through
                physical stores, online platforms, or both.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                Consider a person buying a packet of biscuits from a
                neighbourhood grocery shop. The shop did not manufacture the
                biscuits. It purchased them through a supply channel, stored
                them, displayed them, and sold one packet to the customer.
                That shop is acting as a retailer.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard
                  icon={Store}
                  title="What the Retailer Does"
                  color="blue"
                >
                  Makes products available to customers, helps them choose,
                  completes the sale, and often provides support after
                  purchase.
                </InfoCard>

                <InfoCard
                  icon={UserRound}
                  title="Who the Retailer Serves"
                  color="green"
                >
                  The final consumer—the individual or household buying a
                  product for use rather than for resale.
                </InfoCard>
              </div>

              <RealityBox title="A Retailer Does Not Have to Own a Physical Shop">
                An online store can also be a retailer. The important
                distinction is the role it performs: selling products to
                final consumers. The sale may happen through a shop counter,
                website, mobile app, or social commerce channel.
              </RealityBox>
            </section>
<AdSlot/>
            {/* 02 - HOW RETAILING WORKS */}
            <section id="how-retailing-works" className="scroll-mt-24">
              <SectionHeading
                eyebrow="02 · The Supply Journey"
                description="Follow a product from its source to the person who finally uses it."
              >
                How Does Retailing Work?
              </SectionHeading>

              <p className="text-base leading-8 text-slate-700">
                Retailing is part of a wider distribution process. Products
                generally move through several businesses before reaching
                consumers. The exact route depends on the product, industry,
                supplier arrangements, and retail business model.
              </p>

              <div className="my-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
                <h3 className="mb-6 text-center text-lg font-bold text-slate-900">
                  A Common Product Distribution Route
                </h3>

                <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                  <FlowNode
                    icon={Factory}
                    title="Manufacturer"
                    subtitle="Makes the product"
                    color="bg-purple-100 text-purple-700"
                  />

                  <div className="flex justify-center text-slate-400">
                    <ArrowDown className="sm:hidden" size={20} />
                    <ArrowRight className="hidden sm:block" size={20} />
                  </div>

                  <FlowNode
                    icon={Truck}
                    title="Wholesaler / Distributor"
                    subtitle="Supplies goods in larger quantities"
                    color="bg-orange-100 text-orange-700"
                  />

                  <div className="flex justify-center text-slate-400">
                    <ArrowDown className="sm:hidden" size={20} />
                    <ArrowRight className="hidden sm:block" size={20} />
                  </div>

                  <FlowNode
                    icon={Store}
                    title="Retailer"
                    subtitle="Makes products available for individual purchase"
                    color="bg-blue-100 text-blue-700"
                  />
                </div>

                <div className="my-3 flex justify-center text-slate-400">
                  <ArrowDown size={21} />
                </div>

                <div className="mx-auto flex max-w-xs items-center justify-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
                    <UserRound size={25} />
                  </div>

                  <div>
                    <p className="font-bold text-slate-900">
                      Final Consumer
                    </p>
                    <p className="text-xs text-slate-600">
                      Buys for personal use
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-center text-xs leading-6 text-slate-500">
                  This is a common route, not a compulsory one. Some retailers
                  purchase directly from manufacturers or sell through
                  marketplace arrangements.
                </p>
              </div>

              <h3 className="mb-3 text-lg font-bold text-slate-900">
                A Practical Example: Buying a School Bag
              </h3>

              <p className="text-base leading-8 text-slate-700">
                A bag manufacturer produces school bags and supplies them to
                a distributor. A local stationery or bag shop purchases
                selected designs from that distributor. The retailer keeps
                different sizes and colours in stock. When a parent visits
                the shop, the retailer helps compare the options and sells
                one bag.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                The retailer has made the product accessible in a convenient
                location, in a quantity the customer needs, at the time the
                customer wants to buy it.
              </p>

              <RealityBox title="Not Every Retailer Uses the Same Supply Route">
                A clothing shop may buy directly from a manufacturer, while
                a small grocery shop may purchase from a wholesaler. An
                online retailer may hold its own inventory or arrange for
                a supplier to fulfil orders.
              </RealityBox>
            </section>

            {/* 03 - FUNCTIONS */}
            <section id="retailer-functions" className="scroll-mt-24">
              <SectionHeading
                eyebrow="03 · Daily Business Activities"
                description="A retailer creates value through product availability, convenience, service, and stock management."
              >
                What Are the Main Functions of a Retailer?
              </SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                {retailerFunctions.map((item) => (
                  <InfoCard
                    key={item.title}
                    icon={item.icon}
                    title={item.title}
                    color={item.color}
                  >
                    {item.description}
                  </InfoCard>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                    <Lightbulb size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Why These Activities Matter
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      Imagine a shop that buys good products but never checks
                      stock levels. Popular items may run out, while less
                      popular products occupy the shelves. Retailing requires
                      coordination between purchasing, selling, customer
                      service, and inventory decisions.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 04 - TYPES */}
            <section id="types-of-retailers" className="scroll-mt-24">
              <SectionHeading
                eyebrow="04 · Different Retail Formats"
                description="Retailers can be classified by the products they sell, the way they operate, and the customer experience they provide."
              >
                What Are the Different Types of Retailers?
              </SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                {retailerTypes.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${colorClasses[item.color]}`}
                    >
                      <item.icon size={22} />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-4 rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Example
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        {item.example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                These formats can overlap. A supermarket may also sell through
                an online ordering service, while a specialty shop may operate
                both a physical store and a website.
              </p>
            </section>
<AdSlot />
            {/* 05 - EARNINGS */}
            <section id="retailer-earning" className="scroll-mt-24">
              <SectionHeading
                eyebrow="05 · Understanding the Money"
                description="The difference between the purchase price and selling price is only the starting point for understanding retail profit."
              >
                How Does a Retailer Earn Money?
              </SectionHeading>

              <p className="text-base leading-8 text-slate-700">
                A retailer generally earns revenue by selling products at
                prices higher than their purchase costs. However, the amount
                left after buying the product is not automatically the
                retailer's final profit. The business must also pay its
                operating expenses.
              </p>

              <div className="my-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                      <CircleDollarSign size={23} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        Example: Selling One Product
                      </h3>

                      <p className="text-sm text-slate-500">
                        Illustrative figures for a small retail shop
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-slate-800">
                        Purchase Cost
                      </p>
                      <p className="text-xs text-slate-500">
                        Amount paid to the supplier
                      </p>
                    </div>

                    <p className="text-lg font-bold tabular-nums text-slate-900">
                      ₹700
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-slate-800">
                        Selling Price
                      </p>
                      <p className="text-xs text-slate-500">
                        Amount received from the customer
                      </p>
                    </div>

                    <p className="text-lg font-bold tabular-nums text-blue-700">
                      ₹1,000
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-emerald-900">
                          Gross Profit
                        </p>
                        <p className="text-xs text-emerald-800">
                          Selling Price − Purchase Cost
                        </p>
                      </div>

                      <p className="text-xl font-bold tabular-nums text-emerald-700">
                        ₹300
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-slate-200 pt-4">
                    <p className="mb-3 text-sm font-bold text-slate-800">
                      Suppose the allocated operating expenses are:
                    </p>

                    <div className="flex justify-between gap-3 text-sm text-slate-600">
                      <span>
                        Rent, electricity, staff, and other expenses
                      </span>

                      <span className="font-bold tabular-nums text-slate-900">
                        ₹180
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-blue-950">
                          Illustrative Profit After Allocated Expenses
                        </p>

                        <p className="text-xs text-blue-800">
                          ₹300 − ₹180
                        </p>
                      </div>

                      <p className="text-2xl font-bold tabular-nums text-blue-700">
                        ₹120
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-base leading-8 text-slate-700">
                In this example, the retailer has ₹300 gross profit on the
                sale, but only ₹120 remains after the assumed ₹180 expense
                allocation. Actual accounting depends on the business's full
                costs, taxes, discounts, returns, and other adjustments.
              </p>

              <RealityBox title="A High Markup Does Not Guarantee a Successful Shop">
                A retailer may set a high selling price but struggle to
                attract customers. Another retailer may work with a smaller
                margin but sell products more frequently. Profitability
                depends on margins, sales volume, expenses, stock losses,
                and how efficiently the business operates.
              </RealityBox>
            </section>

            {/* 06 - DECISIONS */}
            <section id="retailer-decisions" className="scroll-mt-24">
              <SectionHeading
                eyebrow="06 · Thinking Like a Retailer"
                description="Retail performance depends on everyday decisions made before, during, and after a sale."
              >
                What Decisions Does a Retailer Make?
              </SectionHeading>

              <div className="space-y-4">
                {retailerDecisions.map((item, index) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <item.icon size={21} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        Decision {index + 1}
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-purple-100 bg-purple-50 p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white p-3 text-purple-700 shadow-sm">
                    <BarChart3 size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Decisions Should Be Based on Evidence
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      Sales records, seasonal patterns, customer feedback,
                      and inventory reports can help a retailer make better
                      decisions. Personal assumptions alone may lead to
                      unnecessary purchases or missed opportunities.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 07 - CHALLENGES */}
            <section id="retail-challenges" className="scroll-mt-24">
              <SectionHeading
                eyebrow="07 · The Business Reality"
                description="Retailing can look simple from the customer's side, but the business faces several risks that are not visible at the checkout counter."
              >
                What Are the Real Challenges in Retailing?
              </SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                {retailChallenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                      <AlertTriangle size={20} />
                    </div>

                    <h3 className="font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  A Retailer's Stock Can Create Both Opportunity and Risk
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <CheckCircle2 size={19} />
                      <p className="font-bold">When Stock Moves Well</p>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-emerald-900">
                      Products sell regularly, cash returns to the business,
                      and the retailer can use that money to replenish
                      inventory and meet demand.
                    </p>
                  </div>

                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                    <div className="flex items-center gap-2 text-rose-800">
                      <TrendingDown size={19} />
                      <p className="font-bold">When Stock Does Not Move</p>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-rose-900">
                      Money remains tied up in products, storage space is
                      used, and the retailer may need discounts to clear
                      old stock.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 08 - COMPARISON */}
            <section id="retailer-vs-wholesaler" className="scroll-mt-24">
              <SectionHeading
                eyebrow="08 · Understanding the Difference"
                description="Retailers and wholesalers both participate in distribution, but they generally serve different buyers and sell in different quantities."
              >
                Retailer vs Wholesaler: What Is the Difference?
              </SectionHeading>

              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="grid grid-cols-2 bg-slate-100">
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <Store size={19} className="text-blue-700" />
                      <h3 className="font-bold text-slate-900">
                        Retailer
                      </h3>
                    </div>
                  </div>

                  <div className="border-l border-slate-200 p-4">
                    <div className="flex items-center gap-2">
                      <Boxes size={19} className="text-purple-700" />
                      <h3 className="font-bold text-slate-900">
                        Wholesaler
                      </h3>
                    </div>
                  </div>
                </div>

                {[
                  [
                    "Usually sells to final consumers",
                    "Usually sells to retailers or other businesses",
                  ],
                  [
                    "Often sells in individual or small quantities",
                    "Usually sells in bulk or larger quantities",
                  ],
                  [
                    "Focuses on customer convenience and shopping experience",
                    "Focuses on supplying goods to business buyers",
                  ],
                  [
                    "May operate a shop, website, or retail app",
                    "Often operates warehouses or wholesale distribution facilities",
                  ],
                  [
                    "Earns through retail sales margins and related services",
                    "Earns through wholesale trading margins and supply arrangements",
                  ],
                ].map((row, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-2 border-t border-slate-200"
                  >
                    <div className="p-4 text-sm leading-6 text-slate-700">
                      {row[0]}
                    </div>

                    <div className="border-l border-slate-200 p-4 text-sm leading-6 text-slate-700">
                      {row[1]}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <h3 className="font-bold text-slate-900">
                  Example: A Grocery Supply Chain
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-700">
                  A wholesaler may supply 100 packets of a product to a
                  grocery shop. The grocery shop then sells those packets
                  individually to households. The wholesaler supplies the
                  retailer; the retailer serves the final consumers.
                </p>
              </div>
            </section>
<AdSlot />
            {/* 09 - FINAL VISUALIZATION */}
            <section id="retail-visualization" className="scroll-mt-24">
              <SectionHeading
                eyebrow="09 · Apply the Idea"
                description="Imagine you operate a small neighbourhood shop. A decision about one product can affect your sales, cash, and customer relationships."
              >
                A Retailer's Real-Life Decision
              </SectionHeading>

              <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 shadow-sm">

                <div className="border-b border-blue-100 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
                        Business Scenario
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-slate-950">
                        Should You Reorder the Product?
                      </h3>
                    </div>

                    <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                      <Store size={25} />
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    You run a small grocery shop. A particular cooking oil
                    sells regularly, but your supplier has announced a price
                    increase. You need to decide whether to purchase the same
                    quantity again.
                  </p>
                </div>

                <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">

                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Package size={18} />
                      <p className="text-xs font-bold uppercase tracking-wider">
                        Current Stock
                      </p>
                    </div>

                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      12 Units
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Available on your shelves
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <ChartNoAxesCombined size={18} />
                      <p className="text-xs font-bold uppercase tracking-wider">
                        Recent Sales
                      </p>
                    </div>

                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      20 Units
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Sold during the previous week
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-center gap-2 text-amber-800">
                      <TrendingUp size={18} />
                      <p className="text-xs font-bold uppercase tracking-wider">
                        Supplier Update
                      </p>
                    </div>

                    <p className="mt-2 text-lg font-bold text-amber-950">
                      Purchase Cost Increased
                    </p>

                    <p className="mt-1 text-sm leading-6 text-amber-900">
                      Your previous selling price may no longer provide the
                      same margin.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4">
                    <div className="flex items-center gap-2 text-purple-800">
                      <Users size={18} />
                      <p className="text-xs font-bold uppercase tracking-wider">
                        Customer Expectations
                      </p>
                    </div>

                    <p className="mt-2 text-lg font-bold text-purple-950">
                      Price and Availability Matter
                    </p>

                    <p className="mt-1 text-sm leading-6 text-purple-900">
                      Customers may compare prices or switch to another shop
                      if the product becomes less affordable.
                    </p>
                  </div>

                </div>

                <div className="mx-5 mb-5 rounded-2xl border border-blue-200 bg-white p-5 sm:mx-6 sm:mb-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                      <Target size={21} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        Think Like a Retailer
                      </h4>

                      <p className="text-sm text-slate-600">
                        Before placing the next order, consider:
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      "How quickly is the product selling?",
                      "How much stock is actually needed?",
                      "Can another supplier offer a better cost?",
                      "Will a price change affect customer demand?",
                    ].map((question, index) => (
                      <div
                        key={question}
                        className="flex items-start gap-3 rounded-xl bg-slate-50 p-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                          {index + 1}
                        </span>

                        <p className="text-sm leading-6 text-slate-700">
                          {question}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-blue-100 bg-blue-100/60 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                      <CheckCircle2 size={21} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        The Practical Lesson
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        A retailer should not automatically reorder the same
                        quantity or increase the selling price without
                        checking the situation. Recent sales, remaining
                        stock, supplier alternatives, costs, and customer
                        demand should guide the decision. This is how
                        everyday retail decisions influence the health of
                        a business.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* CONCLUSION */}
            <section className="border-t border-slate-200 pt-10">
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-white sm:p-8">
                <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3 text-blue-200">
                  <Store size={25} />
                </div>

                <h2 className="text-2xl font-bold sm:text-3xl">
                  Understanding the Role of a Retailer
                </h2>

                <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                  A retailer does more than sell products. It connects
                  suppliers with consumers by selecting goods, managing
                  stock, setting prices, providing convenience, and
                  responding to customer needs. A successful retail business
                  must balance customer satisfaction with costs, cash flow,
                  and profitability.
                </p>

                <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                  Whether it is a small neighbourhood shop or a large online
                  store, the central role remains the same: making products
                  accessible to the people who need them.
                </p>
              </div>
            </section>

          </article>
        </div>
      </div>
    </main>
  );
}
