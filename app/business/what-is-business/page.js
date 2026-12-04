
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Users,
  Lightbulb,
  Package,
  ShoppingCart,
  CircleDollarSign,
  TrendingUp,
  Wallet,
  Target,
  Factory,
  Globe,
  Store,
  Handshake,
  ShieldCheck,
  ChartNoAxesCombined,
  Settings,
  Scale,
  RefreshCw,
  AlertCircle,
  Banknote,
  Boxes,
  Network,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is Business? Meaning, Types, Features & Examples",
  description:
    "Learn what business means, its characteristics, objectives, types, functions, advantages, limitations and real-world examples. Understand how businesses create value, generate revenue and earn profit.",
};

const understandTopics = [
  { title: "Meaning Of Business", href: "#business-meaning", icon: BriefcaseBusiness },
  { title: "Objectives Of Business", href: "#business-objectives", icon: Target },
  { title: "How A Business Works", href: "#how-business-works", icon: Settings },
  { title: "Essential Business Resources", href: "#business-resources", icon: Wallet },
  { title: "Functions Of Business", href: "#business-functions", icon: Network },
  { title: "Types Of Business Activities", href: "#business-types", icon: Boxes },
  { title: "Real-World Business Examples", href: "#business-examples", icon: Store },
  { title: "Characteristics Of Business", href: "#business-characteristics", icon: CheckCircle2 },
  { title: "Revenue And Profit", href: "#revenue-vs-profit", icon: CircleDollarSign },
  { title: "Advantages Of Business", href: "#business-advantages", icon: TrendingUp },
  { title: "Limitations And Challenges", href: "#business-limitations", icon: ShieldCheck },
];

const businessFunctions = [
  {
    title: "Production And Service Delivery",
    description: "Creating products or delivering services that solve customer problems.",
    example: "A bakery prepares fresh bread every morning.",
    icon: Factory,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Marketing And Sales",
    description: "Understanding customers, communicating value and converting demand into sales.",
    example: "A clothing store promotes its new collection.",
    icon: Target,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Finance And Accounting",
    description: "Managing money, tracking expenses, planning budgets and measuring profitability.",
    example: "A shopkeeper calculates monthly income and expenses.",
    icon: CircleDollarSign,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Human Resource Management",
    description: "Recruiting, supporting and managing people who perform business activities.",
    example: "A restaurant hires cooks and service staff.",
    icon: Users,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Operations And Distribution",
    description: "Managing everyday processes, inventory, delivery and quality.",
    example: "An online store organizes orders and shipments.",
    icon: Truck,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Customer Relationships",
    description: "Building trust, understanding feedback and encouraging repeat purchases.",
    example: "A local retailer helps customers after a purchase.",
    icon: Handshake,
    color: "bg-rose-50 text-rose-600",
  },
];

const businessExamples = [
  {
    title: "Local Grocery Store",
    category: "Retail Business",
    description:
      "A grocery shop purchases products from distributors and sells them to nearby customers. It earns through the difference between its selling price and purchase cost, after accounting for other expenses.",
    reality:
      "High sales do not automatically mean high profit. Rent, electricity, expired products, employee costs and unpaid credit can reduce earnings.",
    icon: Store,
  },
  {
    title: "Bakery",
    category: "Manufacturing And Retail",
    description:
      "A bakery purchases ingredients, uses labour and equipment to prepare food, and sells finished products to customers.",
    reality:
      "Producing too much can lead to unsold food and waste. Producing too little can mean losing customers. Demand forecasting matters.",
    icon: Factory,
  },
  {
    title: "Online Shopping Store",
    category: "E-commerce Business",
    description:
      "An online store displays products on a website or application, accepts orders and coordinates payment and delivery.",
    reality:
      "The business must also manage advertising costs, delivery charges, returns, damaged products, customer support and competition.",
    icon: ShoppingCart,
  },
  {
    title: "Manufacturing Company",
    category: "Industrial Business",
    description:
      "A manufacturer converts raw materials into finished products using machinery, workers, technology and organized production processes.",
    reality:
      "Factories need substantial investment and careful planning. Machinery downtime, raw material prices and unsold inventory can affect profitability.",
    icon: Factory,
  },
];

const businessTypes = [
  {
    title: "Manufacturing Business",
    description: "Produces finished goods by transforming raw materials into products.",
    example: "A company manufacturing furniture.",
    icon: Factory,
  },
  {
    title: "Trading Business",
    description: "Purchases products and resells them without necessarily changing their basic form.",
    example: "A wholesaler supplying electronic goods.",
    icon: Boxes,
  },
  {
    title: "Service Business",
    description: "Provides services, skills, expertise or experiences to customers.",
    example: "A consultancy or repair service.",
    icon: Handshake,
  },
  {
    title: "E-commerce Business",
    description: "Conducts buying and selling through digital platforms and online channels.",
    example: "An online clothing store.",
    icon: Globe,
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </div>
      )}
      <h2 className="text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function ValueCard({ icon: Icon, title, description, example, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-sm">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {example && (
        <div className="mt-3 rounded-lg bg-slate-50 p-3">
          <p className="text-xs leading-5 text-slate-500">
            <span className="font-semibold text-slate-700">Example: </span>
            {example}
          </p>
        </div>
      )}
    </div>
  );
}

export default function WhatIsBusinessPage() {
  return (
    <main className="w-full bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-9 sm:px-9 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />

          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_0.6fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BriefcaseBusiness size={14} />
                BUSINESS FUNDAMENTALS
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]">
                What Is <span className="text-blue-600">Business?</span>
                <span className="mt-2 block text-xl font-medium leading-snug text-slate-700 sm:text-2xl">
                  Meaning, Types, Features And Examples
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Why does a grocery shop sell products, why does a company manufacture
                smartphones, and why do people pay for services? These activities
                are connected by one idea: business. Understand how individuals
                and organizations identify customer needs, provide value, organize
                resources and generate income through commercial activities.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#business-meaning"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Understand Business
                  <ArrowRight size={16} />
                </a>
                <span className="text-xs text-slate-500">
                  Concepts explained through practical examples
                </span>
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-[300px] md:block">
              <div className="relative flex aspect-square items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-dashed border-blue-200" />
                <div className="absolute h-48 w-48 rounded-full border border-blue-100" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white shadow-lg">
                  <BriefcaseBusiness size={34} className="text-blue-600" strokeWidth={1.7} />
                  <span className="mt-2 text-xs font-semibold text-slate-800">BUSINESS</span>
                </div>

                <div className="absolute left-2 top-12 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-600 shadow-sm">
                  <Users size={25} />
                </div>
                <div className="absolute right-2 top-12 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-600 shadow-sm">
                  <Lightbulb size={25} />
                </div>
                <div className="absolute bottom-5 left-7 flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 shadow-sm">
                  <Package size={25} />
                </div>
                <div className="absolute bottom-5 right-7 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-600 shadow-sm">
                  <CircleDollarSign size={25} />
                </div>
              </div>
              <p className="text-center text-xs text-slate-500">
                Needs + Solutions + Resources + Value
              </p>
            </div>
          </div>
        </section>

        {/* On-page learning guide */}
        <section className="mt-9 hidden md:block">
          <SectionHeading
            eyebrow="Your Learning Path"
            title="What You Will Understand"
            description="Jump directly to the concepts covered in this article. Each link takes you to its corresponding section on this page."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {understandTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <a
                  key={topic.href}
                  href={topic.href}
                  className="group flex gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                      {topic.title}
                      <ArrowUpRight className="ml-1 inline" size={13} />
                    </h3>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Meaning */}
        <section id="business-meaning" className="mt-12 scroll-mt-8">
          <SectionHeading eyebrow="Understanding The Concept" title="What Is Business?" />

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <p className="text-sm leading-7 text-slate-700 sm:text-base">
              A <strong className="font-semibold text-slate-900">business</strong> is
              an organized economic activity in which individuals or organizations
              provide goods or services to customers, usually in exchange for money,
              with the objective of creating value and earning income. Businesses
              use resources such as money, people, materials, technology and
              knowledge to meet customer needs.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              A business does not necessarily need a large office, factory or
              hundreds of employees. A person operating a tailoring shop, a family
              running a restaurant, a freelancer providing design services and a
              multinational manufacturer can all conduct business activities.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-blue-50 p-4">
                <Users size={22} className="text-blue-600" />
                <h3 className="mt-3 text-sm font-semibold text-slate-900">Customer Needs</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Understanding what people need or want.
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-4">
                <Package size={22} className="text-violet-600" />
                <h3 className="mt-3 text-sm font-semibold text-slate-900">Value Creation</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Providing useful goods or services.
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <CircleDollarSign size={22} className="text-emerald-600" />
                <h3 className="mt-3 text-sm font-semibold text-slate-900">Economic Activity</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Generating income through commercial activities.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Objectives */}
        <section id="business-objectives" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="The Purpose Behind Business"
            title="Objectives Of Business"
            description="Businesses pursue several objectives. Their priorities depend on their size, ownership, industry, customers and long-term strategy."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Earning Profit",
                desc: "Commercial businesses aim to earn sufficient profit to reward investment, cover uncertainty and support future operations.",
                icon: CircleDollarSign,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                title: "Customer Satisfaction",
                desc: "Understanding customer expectations and providing reliable products or services helps build trust and repeat business.",
                icon: Users,
                color: "bg-blue-50 text-blue-600",
              },
              {
                title: "Business Growth",
                desc: "Businesses may seek to increase sales, reach new markets, expand capacity or introduce new products.",
                icon: TrendingUp,
                color: "bg-violet-50 text-violet-600",
              },
              {
                title: "Employment And Social Contribution",
                desc: "Businesses provide jobs, support suppliers, pay applicable taxes and contribute to economic activity.",
                icon: Handshake,
                color: "bg-amber-50 text-amber-600",
              },
            ].map((item) => (
              <ValueCard key={item.title} {...item} description={item.desc} />
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />
              <p className="text-sm leading-6 text-slate-700">
                Not every organization has profit as its primary objective.
                Nonprofit organizations and social enterprises may use commercial
                activities to support social or environmental goals. Their legal
                structures and financial objectives can differ from conventional
                profit-oriented businesses.
              </p>
            </div>
          </div>
        </section>

        {/* How business works */}
        <section id="how-business-works" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="From Idea To Customer"
            title="How Does A Business Work?"
            description="A business brings different activities together to convert customer needs into products or services and deliver them to the market."
          />

          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { number: "01", title: "Identify Demand", description: "Find a customer need or market opportunity.", icon: Users, color: "bg-blue-100 text-blue-700" },
                { number: "02", title: "Organize Resources", description: "Arrange people, money, materials and technology.", icon: Settings, color: "bg-violet-100 text-violet-700" },
                { number: "03", title: "Create And Deliver", description: "Produce goods or provide useful services.", icon: Package, color: "bg-emerald-100 text-emerald-700" },
                { number: "04", title: "Generate Revenue", description: "Sell the offering and receive payment.", icon: Banknote, color: "bg-amber-100 text-amber-700" },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative">
                    <div className="h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400">STEP {step.number}</span>
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${step.color}`}>
                          <Icon size={21} />
                        </div>
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-slate-900">{step.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-slate-600">{step.description}</p>
                    </div>
                    {index !== 3 && (
                      <div className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-blue-500 lg:block">
                        <ArrowRight size={17} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white p-3 text-center text-xs font-semibold text-blue-700">
              <RefreshCw size={16} />
              Customer Feedback → Improvement → Better Value
            </div>
          </div>

          <p className="mt-3 text-xs leading-6 text-slate-500">
            This is a simplified model. Real businesses may perform these
            activities simultaneously, repeat them continuously and change their
            processes as customer needs and market conditions evolve.
          </p>
        </section>

        {/* Resources */}
        <section id="business-resources" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="What A Business Needs"
            title="Essential Resources Used By A Business"
            description="A business combines different resources to create and deliver value. These include people, capital, physical assets, technology and knowledge."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <ValueCard title="Human Resources" description="People who contribute their skills, knowledge and effort." example="Employees, managers and skilled workers." icon={Users} color="bg-blue-50 text-blue-600" />
            <ValueCard title="Financial Resources" description="Money required to establish and operate activities." example="Capital, working funds and credit." icon={Wallet} color="bg-emerald-50 text-emerald-600" />
            <ValueCard title="Physical Resources" description="Tangible assets used in business operations." example="Buildings, machines and raw materials." icon={Building2} color="bg-amber-50 text-amber-600" />
            <ValueCard title="Technology And Knowledge" description="Systems and information that support better work." example="Software, technical expertise and data." icon={Network} color="bg-violet-50 text-violet-600" />
          </div>
        </section>

        {/* Functions */}
        <section id="business-functions" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Inside An Organization"
            title="Major Functions Of A Business"
            description="Even a small business performs several important functions. In a large company, these activities may be handled by separate departments."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessFunctions.map((item) => (
              <ValueCard key={item.title} {...item} />
            ))}
          </div>
        </section>
<AdSlot />
        {/* Types */}
        <section id="business-types" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Different Ways To Operate"
            title="Major Types Of Business Activities"
            description="Businesses can be classified according to what they do, what they offer and how they serve customers."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {businessTypes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      <span className="font-semibold text-slate-700">Example: </span>
                      {item.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            These categories describe business activities, not necessarily
            separate legal ownership structures. For example, a manufacturing
            business may operate as a sole proprietorship, partnership or company.
            The classification depends on the aspect being considered.
          </p>

          <Link href="/business/types-of-business" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800">
            Learn More About Types Of Business <ArrowUpRight size={15} />
          </Link>
        </section>

        {/* Examples */}
        <section id="business-examples" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Business In Everyday Life"
            title="Real-World Examples Of Business"
            description="Business is not limited to large corporations. The same fundamental idea can be seen in local shops, small enterprises and global organizations."
          />

          <div className="space-y-4">
            {businessExamples.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-blue-600">
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700">{item.category}</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                      <div className="mt-4 rounded-lg border border-amber-100 bg-amber-50/70 p-4">
                        <p className="text-xs font-semibold text-amber-800">REALITY CHECK</p>
                        <p className="mt-1 text-sm leading-6 text-slate-700">{item.reality}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Characteristics */}
        <section id="business-characteristics" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Recognizing Business Activity"
            title="Key Characteristics Of A Business"
            description="Although businesses differ in size and structure, many share several common characteristics."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { title: "Economic Activity", desc: "Involves producing, buying, selling or providing goods and services.", icon: BriefcaseBusiness },
              { title: "Customer Orientation", desc: "Activities are connected to identifying and meeting customer needs.", icon: Users },
              { title: "Regular Dealings", desc: "A business generally involves ongoing or repeated commercial activity rather than an isolated personal sale.", icon: RefreshCw },
              { title: "Exchange Of Value", desc: "Goods or services are commonly exchanged for money or other forms of consideration.", icon: Handshake },
              { title: "Risk And Uncertainty", desc: "Demand, competition, costs and external conditions can affect outcomes.", icon: ShieldCheck },
              { title: "Resource Management", desc: "People, money, materials and technology must be organized effectively.", icon: Settings },
              { title: "Value Creation", desc: "The offering should provide something useful to customers or beneficiaries.", icon: Lightbulb },
              { title: "Financial Sustainability", desc: "Commercial businesses generally need sufficient income to cover costs and continue operating.", icon: ChartNoAxesCombined },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Revenue vs profit */}
        <section id="revenue-vs-profit" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="An Important Business Reality"
            title="Revenue Is Not The Same As Profit"
            description="High sales do not automatically mean high earnings. A business must also manage its expenses."
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <p className="text-sm leading-7 text-slate-600">
              Revenue is the income a business earns from its sales before
              deducting expenses. Profit is what remains after the relevant
              business expenses are deducted.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-white p-5">
                <div className="flex items-center gap-2 text-blue-600">
                  <TrendingUp size={20} />
                  <h3 className="text-sm font-semibold text-slate-900">Revenue</h3>
                </div>
                <p className="mt-3 text-xs text-slate-500">Illustrative Monthly Sales</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-blue-700">₹1,00,000</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">Total sales income before deducting expenses.</p>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-white p-5">
                <div className="flex items-center gap-2 text-emerald-600">
                  <CircleDollarSign size={20} />
                  <h3 className="text-sm font-semibold text-slate-900">Profit</h3>
                </div>
                <p className="mt-3 text-xs text-slate-500">Illustrative Monthly Profit</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-emerald-700">₹15,000</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">Amount remaining after the assumed expenses.</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-slate-900">Example: Where Did The Money Go?</h3>
              <div className="mt-4 space-y-3">
                {[
                  { name: "Total Revenue", amount: "₹1,00,000", width: "100%", color: "bg-blue-500" },
                  { name: "Product And Material Costs", amount: "₹45,000", width: "45%", color: "bg-violet-400" },
                  { name: "Rent, Salaries And Utilities", amount: "₹30,000", width: "30%", color: "bg-amber-400" },
                  { name: "Other Operating Expenses", amount: "₹10,000", width: "10%", color: "bg-cyan-500" },
                  { name: "Remaining Profit", amount: "₹15,000", width: "15%", color: "bg-emerald-500" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-600">{item.name}</span>
                      <span className="shrink-0 text-xs font-semibold text-slate-800">{item.amount}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
                <span className="font-semibold">Illustrative calculation:</span>{" "}
                ₹1,00,000 − ₹85,000 = ₹15,000 profit.
              </div>
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              These are simplified illustrative figures, not actual business
              accounts. The calculation excludes additional items not included
              in the example, such as taxes, interest and depreciation.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Advantages */}
        <section id="business-advantages" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Positive Contributions"
            title="Advantages And Importance Of Business"
            description="Businesses can create economic and social value when they operate responsibly and meet genuine needs."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Employment Generation", desc: "Creates jobs and income opportunities across different skill levels.", icon: Users },
              { title: "Availability Of Goods And Services", desc: "Makes products and services accessible to individuals and organizations.", icon: Package },
              { title: "Innovation And Development", desc: "Encourages new ideas, technologies, products and improved methods.", icon: Lightbulb },
              { title: "Economic Growth", desc: "Contributes to production, trade, investment and economic activity.", icon: TrendingUp },
              { title: "Better Living Standards", desc: "Can improve convenience, access, productivity and quality of life.", icon: CheckCircle2 },
              { title: "Government Revenue", desc: "Contributes through applicable taxes, duties and other statutory payments.", icon: Banknote },
            ].map((item) => (
              <ValueCard key={item.title} {...item} description={item.desc} color="bg-blue-50 text-blue-600" />
            ))}
          </div>
        </section>

        {/* Limitations */}
        <section id="business-limitations" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Beyond The Success Stories"
            title="Limitations And Challenges Of Business"
            description="Business can create opportunities, but it also involves financial uncertainty, competition and operational responsibilities."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Financial Risk", desc: "Investment may not generate the expected returns, and losses can occur.", icon: Wallet, color: "bg-blue-50 text-blue-600" },
              { title: "Competition", desc: "Other businesses may offer better prices, products or customer experiences.", icon: Scale, color: "bg-violet-50 text-violet-600" },
              { title: "Cash Flow Problems", desc: "A business may have sales but insufficient available cash to pay immediate bills.", icon: CircleDollarSign, color: "bg-emerald-50 text-emerald-600" },
              { title: "Changing Customer Demand", desc: "Customer preferences and purchasing behaviour can change over time.", icon: Users, color: "bg-amber-50 text-amber-600" },
              { title: "Rising Operating Costs", desc: "Higher rent, wages, raw material prices and transport costs can reduce margins.", icon: TrendingUp, color: "bg-cyan-50 text-cyan-600" },
              { title: "Legal And Regulatory Requirements", desc: "Businesses must comply with applicable laws, licences, taxation and industry requirements.", icon: ShieldCheck, color: "bg-rose-50 text-rose-600" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />
              <p className="text-sm leading-6 text-slate-700">
                A business is not guaranteed to succeed simply because it has a
                good product or strong demand. Its long-term performance also
                depends on cash flow, pricing, execution, customer relationships,
                competition and the ability to adapt.
              </p>
            </div>
          </div>
        </section>

        {/* Practical reality */}
        <section className="mt-12">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Lightbulb size={23} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  The Reality: A Business Is More Than Making Sales
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Imagine two shops selling the same product at the same price.
                  One shop understands its customers, controls waste, manages
                  inventory and maintains healthy cash flow. The other shop makes
                  frequent purchasing mistakes and ignores operating costs.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Both may generate similar sales, but their financial results
                  can be very different. This illustrates why business success
                  depends on the overall system, not simply the number of products sold.
                </p>
                <p className="mt-3 text-sm font-semibold leading-6 text-blue-800">
                  Sustainable business means creating value for customers while
                  managing resources, risks and financial realities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-semibold text-slate-900">
            Conclusion: Understanding The Meaning Of Business
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Business is an organized economic activity that connects customer
            needs with goods and services. It brings together people, money,
            materials, technology and management to create value and generate
            income. From a neighbourhood shop to a global corporation, businesses
            operate in different forms but face a common challenge: delivering
            something valuable while managing costs, competition and uncertainty.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Understanding business means looking beyond sales and products.
            It means understanding customers, resources, operations, financial
            performance, risks and the decisions that keep an organization running.
          </p>
          <Link
            href="/business/types-of-business"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Next: Explore Types Of Business
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}
