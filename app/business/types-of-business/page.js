
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Factory,
  Store,
  ShoppingCart,
  Handshake,
  Truck,
  Globe,
  Building2,
  Users,
  User,
  Network,
  Boxes,
  Package,
  Wallet,
  CircleDollarSign,
  TrendingUp,
  ShieldCheck,
  Scale,
  Settings,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Factory as Industry,
  Laptop,
  Sprout,
  Layers3,
  ChartNoAxesCombined,
  RefreshCw,
  Banknote,
  ShoppingBag,
  Landmark,Target,XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Types of Business | Classification, Examples & Differences",
  description:
    "Looking for types of business with examples? Understand manufacturing, trading, service, ownership, size and online business classifications, with practical comparisons and limitations.",
};

const understandTopics = [
  { title: "Meaning And Classification Of Business", href: "#business-classification", icon: BriefcaseBusiness },
  { title: "Types Based On Business Activities", href: "#activity-based-types", icon: Factory },
  { title: "Manufacturing, Trading And Services", href: "#manufacturing-trading-services", icon: Boxes },
  { title: "Types Based On Ownership", href: "#ownership-based-types", icon: Users },
  { title: "Types Based On Business Size", href: "#size-based-types", icon: Building2 },
  { title: "Online And Offline Businesses", href: "#online-offline-business", icon: Globe },
  { title: "Real-World Business Examples", href: "#business-examples", icon: Store },
  { title: "How To Choose A Business Type", href: "#choosing-business-type", icon: Target },
  { title: "Advantages And Limitations", href: "#advantages-limitations", icon: Scale },
  { title: "Common Classification Mistakes", href: "#classification-mistakes", icon: AlertCircle },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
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

function InfoCard({ icon: Icon, title, description, example, color = "bg-blue-50 text-blue-600" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm">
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

const activityTypes = [
  {
    number: "01",
    title: "Manufacturing Business",
    subtitle: "Converts Inputs Into Products",
    description:
      "A manufacturing business transforms raw materials, components or semi-finished goods into finished products using labour, machinery, technology and production processes.",
    examples: "Furniture factories, textile mills, automobile manufacturers and food-processing units.",
    reality:
      "Manufacturing requires careful control of machinery, inventory, quality, energy and raw material costs. Producing goods does not guarantee that customers will buy them.",
    icon: Factory,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Trading Business",
    subtitle: "Buys And Resells Products",
    description:
      "A trading business purchases finished goods from manufacturers, wholesalers or suppliers and resells them to other businesses or final consumers.",
    examples: "Grocery stores, electronics dealers, distributors and wholesale traders.",
    reality:
      "A trader may earn a margin on each sale, but storage, transportation, damaged stock, competition and customer credit can reduce actual profit.",
    icon: Store,
    color: "bg-violet-50 text-violet-600",
  },
  {
    number: "03",
    title: "Service Business",
    subtitle: "Provides Skills Or Services",
    description:
      "A service business offers work, expertise, assistance or experiences instead of primarily selling physical products. Customers pay for the service delivered.",
    examples: "Consultancies, salons, repair centres, transport services and accounting firms.",
    reality:
      "Service quality often depends on people, time and customer experience. A business may struggle to grow if it relies entirely on the owner's personal availability.",
    icon: Handshake,
    color: "bg-emerald-50 text-emerald-600",
  },
];

const ownershipTypes = [
  {
    title: "Sole Proprietorship",
    description:
      "A business owned and controlled by one individual. The owner generally makes decisions and receives the business profits, while also bearing the applicable business liabilities.",
    example: "A person operating a neighbourhood grocery shop.",
    icon: User,
    color: "bg-blue-50 text-blue-600",
    href: "/business/sole-proprietorship",
  },
  {
    title: "Partnership",
    description:
      "A business carried on by two or more persons under an agreement to share responsibilities, profits and other obligations according to the applicable arrangement and law.",
    example: "Two professionals running a consulting firm together.",
    icon: Users,
    color: "bg-violet-50 text-violet-600",
    href: "/business/partnership-business",
  },
  {
    title: "Limited Liability Partnership",
    description:
      "An LLP is a separate legal entity in which partners generally have limited liability, subject to applicable law and specific circumstances.",
    example: "A professional services firm operating as an LLP.",
    icon: ShieldCheck,
    color: "bg-emerald-50 text-emerald-600",
    href: "/business/limited-liability-partnership",
  },
  {
    title: "Private Limited Company",
    description:
      "A privately held company with a separate legal identity. Ownership is represented through shares, and its operations are governed by company law.",
    example: "A technology startup registered as a private company.",
    icon: Building2,
    color: "bg-amber-50 text-amber-600",
    href: "/business/private-limited-company",
  },
  {
    title: "Public Limited Company",
    description:
      "A company structured under applicable law that can offer shares to the public subject to legal and regulatory requirements.",
    example: "A large listed manufacturing company.",
    icon: Landmark,
    color: "bg-cyan-50 text-cyan-600",
    href: "/business/public-limited-company",
  },
  {
    title: "One Person Company",
    description:
      "A company structure that allows a single person to establish a company with a separate legal identity, subject to the applicable legal framework.",
    example: "An individual establishing a small incorporated business.",
    icon: BriefcaseBusiness,
    color: "bg-rose-50 text-rose-600",
    href: "/business/one-person-company",
  },
];

const sizeTypes = [
  {
    title: "Micro Business",
    description:
      "A relatively small business operating with limited investment, employees and operational capacity.",
    example: "A home-based food business or a small repair shop.",
    icon: Store,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Small Business",
    description:
      "A business with a larger operating capacity than a micro enterprise but still relatively limited resources compared with medium and large organizations.",
    example: "A regional printing company or a small manufacturing unit.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Medium Business",
    description:
      "An enterprise with more developed operations, employees, infrastructure and market reach.",
    example: "A manufacturing company supplying products across multiple states.",
    icon: Industry,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Large Business",
    description:
      "An organization with substantial resources, a large workforce, complex operations or a broad market presence.",
    example: "A national retail chain or multinational manufacturer.",
    icon: Globe,
    color: "bg-amber-50 text-amber-600",
  },
];

const examples = [
  {
    title: "A Local Grocery Store",
    type: "Trading + Retail + Small Business",
    description:
      "The shop buys packaged food, household items and daily essentials from suppliers and sells them to nearby consumers.",
    reality:
      "Its business activity is trading, its customer channel is retail and its size may be small. These classifications describe different aspects of the same shop.",
    icon: Store,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "A Furniture Factory",
    type: "Manufacturing + Business-to-Business / Retail",
    description:
      "The factory purchases wood, hardware and other materials, manufactures furniture and sells it to furniture stores, institutions or direct customers.",
    reality:
      "The factory is manufacturing because it transforms inputs into products. It may also sell through both wholesale and retail channels.",
    icon: Factory,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "A Digital Marketing Agency",
    type: "Service + Small Or Medium Business",
    description:
      "The agency provides advertising, content, search engine optimization and campaign management to clients.",
    reality:
      "It sells expertise and service rather than necessarily selling a physical product. Its growth depends on client retention, staff capability and measurable results.",
    icon: Laptop,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "An Online Clothing Brand",
    type: "E-commerce + Trading Or Manufacturing",
    description:
      "The brand sells clothing through a website or online marketplace. It may manufacture products itself or purchase them from suppliers.",
    reality:
      "Being online does not automatically make it a manufacturing business. Its underlying activity depends on whether it produces or resells the clothing.",
    icon: ShoppingCart,
    color: "bg-emerald-50 text-emerald-600",
  },
];

const comparisonRows = [
  ["Manufacturing", "Transforms raw materials or components into finished goods", "Furniture factory"],
  ["Trading", "Purchases and resells finished goods", "Electronics retailer"],
  ["Service", "Provides skills, work or experiences", "Consultancy firm"],
];

export default function TypesOfBusinessPage() {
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
                BUSINESS CLASSIFICATION
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]">
                Types Of <span className="text-blue-600">Business</span>
                <span className="mt-2 block text-xl font-medium leading-snug text-slate-700 sm:text-2xl">
                  Classification, Examples And Differences
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                A grocery shop, a furniture factory, a consulting firm and an
                online clothing store are all businesses, but they do not
                operate in the same way. Some manufacture products, some trade
                goods, some provide services, and others differ by ownership
                or size. Understand how businesses are classified, what makes
                each type different and how these categories overlap in real life.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#business-classification"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Business Types
                  <ArrowRight size={16} />
                </a>
                <span className="text-xs text-slate-500">
                  Explained through practical business examples
                </span>
              </div>
            </div>

            {/* Classification diagram */}
            <div className="relative mx-auto hidden w-full max-w-[310px] md:block">
              <div className="relative flex aspect-square items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-dashed border-blue-200" />
                <div className="absolute h-48 w-48 rounded-full border border-blue-100" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white shadow-lg">
                  <BriefcaseBusiness size={33} className="text-blue-600" strokeWidth={1.7} />
                  <span className="mt-2 text-xs font-semibold text-slate-800">BUSINESS</span>
                </div>

                <div className="absolute left-2 top-10 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm">
                  <Factory size={25} />
                </div>
                <div className="absolute right-2 top-10 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-600 shadow-sm">
                  <Store size={25} />
                </div>
                <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 shadow-sm">
                  <Handshake size={25} />
                </div>
                <div className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-600 shadow-sm">
                  <Globe size={25} />
                </div>
              </div>
              <p className="text-center text-xs text-slate-500">
                Activity + Ownership + Size + Operating Method
              </p>
            </div>
          </div>
        </section>

        {/* On-page learning guide */}
        <section className="mt-9 hidden md:block">
          <SectionHeading
            eyebrow="Your Learning Path"
            title="What You Will Understand"
            description="Jump to the concepts covered in this article. Each link takes you directly to its section on this page."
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

        {/* Introduction */}
        <section id="business-classification" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Understanding The Classification"
            title="What Are The Types Of Business?"
            description="Types of business refer to the different ways businesses can be grouped according to their activities, ownership, size, industry or operating methods."
          />

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <p className="text-sm leading-7 text-slate-700 sm:text-base">
              Businesses are not all alike. A manufacturer produces goods,
              a trader purchases and resells products, and a service provider
              offers skills or assistance. Businesses can also differ in who
              owns them, how large they are and whether they operate online
              or through physical locations.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              These classifications help us understand what a business does,
              how it is organized, who controls it and how it reaches customers.
              Importantly, one business can belong to several categories at
              the same time.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard
                icon={Factory}
                title="Business Activity"
                description="What the business actually does."
                example="Manufacturing, trading or services."
                color="bg-blue-50 text-blue-600"
              />
              <InfoCard
                icon={Users}
                title="Ownership"
                description="Who owns and controls the business."
                example="Sole proprietorship or company."
                color="bg-violet-50 text-violet-600"
              />
              <InfoCard
                icon={Building2}
                title="Business Size"
                description="The scale of its operations."
                example="Micro, small, medium or large."
                color="bg-emerald-50 text-emerald-600"
              />
              <InfoCard
                icon={Globe}
                title="Operating Method"
                description="How it reaches and serves customers."
                example="Online, offline or hybrid."
                color="bg-amber-50 text-amber-600"
              />
            </div>
          </div>
        </section>
<AdSlot />
        {/* Main activity types */}
        <section id="activity-based-types" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Classification By Activity"
            title="Main Types Of Business Activities"
            description="One of the most useful ways to understand business is to examine what happens to a product or service before it reaches the customer."
          />

          <div className="grid gap-4 lg:grid-cols-3">
            {activityTypes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-100 bg-slate-50/70 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">TYPE {item.number}</span>
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                        <Icon size={23} />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-xs font-medium text-blue-600">{item.subtitle}</p>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-7 text-slate-600">{item.description}</p>
                    <div className="mt-4 rounded-lg bg-blue-50/70 p-3">
                      <p className="text-xs font-semibold text-blue-800">COMMON EXAMPLES</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{item.examples}</p>
                    </div>
                    <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50/70 p-3">
                      <p className="text-xs font-semibold text-amber-800">REALITY CHECK</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{item.reality}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process diagram */}
        <section id="manufacturing-trading-services" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="See The Difference"
            title="Manufacturing Vs Trading Vs Services"
            description="The difference becomes easier to understand when we look at what each business does to create value."
          />

          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-xl border border-blue-100 bg-white p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <Factory size={20} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">Manufacturing</h3>
                </div>
                <div className="mt-4 space-y-2 text-center">
                  <div className="rounded-lg bg-blue-50 p-3 text-xs font-medium text-blue-800">Raw Materials</div>
                  <ArrowRight className="mx-auto rotate-90 text-blue-500" size={17} />
                  <div className="rounded-lg bg-blue-100 p-3 text-xs font-medium text-blue-800">Production Process</div>
                  <ArrowRight className="mx-auto rotate-90 text-blue-500" size={17} />
                  <div className="rounded-lg bg-blue-50 p-3 text-xs font-medium text-blue-800">Finished Products</div>
                </div>
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Store size={20} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">Trading</h3>
                </div>
                <div className="mt-4 space-y-2 text-center">
                  <div className="rounded-lg bg-violet-50 p-3 text-xs font-medium text-violet-800">Finished Goods From Supplier</div>
                  <ArrowRight className="mx-auto rotate-90 text-violet-500" size={17} />
                  <div className="rounded-lg bg-violet-100 p-3 text-xs font-medium text-violet-800">Purchase And Resale</div>
                  <ArrowRight className="mx-auto rotate-90 text-violet-500" size={17} />
                  <div className="rounded-lg bg-violet-50 p-3 text-xs font-medium text-violet-800">Customer</div>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-100 bg-white p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Handshake size={20} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">Services</h3>
                </div>
                <div className="mt-4 space-y-2 text-center">
                  <div className="rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-800">Skills And Expertise</div>
                  <ArrowRight className="mx-auto rotate-90 text-emerald-500" size={17} />
                  <div className="rounded-lg bg-emerald-100 p-3 text-xs font-medium text-emerald-800">Service Delivery</div>
                  <ArrowRight className="mx-auto rotate-90 text-emerald-500" size={17} />
                  <div className="rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-800">Customer Benefit</div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white bg-white/90 p-4 text-center">
              <p className="text-sm font-semibold text-slate-900">
                Different Activities, One Common Purpose
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Each business creates value for customers and aims to make its operations financially sustainable.
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-600">
                <tr>
                  <th className="p-3 font-semibold">Business Type</th>
                  <th className="p-3 font-semibold">Main Activity</th>
                  <th className="p-3 font-semibold">Example</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-100">
                    {row.map((cell) => (
                      <td key={cell} className="p-3 text-sm leading-6 text-slate-600">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Ownership */}
        <section id="ownership-based-types" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Classification By Ownership"
            title="Types Of Business Based On Ownership"
            description="Ownership classification explains who owns the business, how it is legally organized and how responsibility and control are structured."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ownershipTypes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  <div className="mt-3 rounded-lg bg-slate-50 p-3">
                    <p className="text-xs leading-5 text-slate-500">
                      <span className="font-semibold text-slate-700">Example: </span>
                      {item.example}
                    </p>
                  </div>
                  <Link href={item.href} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800">
                    Understand This Structure <ArrowUpRight size={13} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm leading-6 text-slate-700">
              <strong className="font-semibold text-slate-900">Important:</strong>{" "}
              Ownership structures have different legal requirements, liability
              rules, compliance duties and taxation implications. The correct
              structure depends on the country and applicable law. The names
              above are common forms, not a complete list of every legal structure.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Size */}
        <section id="size-based-types" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Classification By Scale"
            title="Types Of Business Based On Size"
            description="Business size is commonly understood through factors such as investment, turnover, employees, assets, operational capacity and market reach."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sizeTypes.map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-5">
            <div className="flex items-start gap-3">
              <Lightbulb size={21} className="mt-0.5 shrink-0 text-blue-600" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  How Is Business Size Actually Decided?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  There is no single universal definition of micro, small,
                  medium and large business. Different countries and institutions
                  use different criteria. In India, the MSME classification uses
                  investment in plant and machinery or equipment and annual
                  turnover. Therefore, a business should not be classified
                  solely by counting its employees or judging its appearance.
                </p>
                <Link href="/business/what-is-msme" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800">
                  Understand MSME Classification <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Online offline */}
        <section id="online-offline-business" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Classification By Operating Channel"
            title="Online, Offline And Hybrid Businesses"
            description="Businesses can also be classified by how they connect with customers and deliver products or services."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard
              icon={Store}
              title="Offline Business"
              description="Operates through physical locations where customers visit, interact or receive products and services."
              example="A neighbourhood shop or a physical salon."
              color="bg-blue-50 text-blue-600"
            />
            <InfoCard
              icon={Globe}
              title="Online Business"
              description="Uses websites, apps, online marketplaces or digital communication to reach customers and conduct transactions."
              example="An online store selling products through a website."
              color="bg-violet-50 text-violet-600"
            />
            <InfoCard
              icon={Network}
              title="Hybrid Business"
              description="Combines physical operations with digital channels for sales, support, bookings or delivery."
              example="A retailer selling in-store and through an online shop."
              color="bg-emerald-50 text-emerald-600"
            />
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-slate-900">
              One Business Can Use Multiple Channels
            </h3>
            <div className="mt-4 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-xl bg-blue-50 p-4 text-center">
                <Store size={25} className="mx-auto text-blue-600" />
                <p className="mt-2 text-sm font-semibold text-slate-900">Physical Store</p>
                <p className="mt-1 text-xs text-slate-600">Walk-in customers</p>
              </div>
              <div className="flex justify-center text-blue-500">
                <RefreshCw size={23} />
              </div>
              <div className="rounded-xl bg-violet-50 p-4 text-center">
                <ShoppingCart size={25} className="mx-auto text-violet-600" />
                <p className="mt-2 text-sm font-semibold text-slate-900">Online Store</p>
                <p className="mt-1 text-xs text-slate-600">Website and app orders</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              A business may operate both channels while maintaining the same
              ownership and underlying business activity.
            </p>
          </div>

          <Link href="/business/what-is-ecommerce" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800">
            Learn More About E-commerce <ArrowUpRight size={14} />
          </Link>
        </section>

        {/* Examples */}
        <section id="business-examples" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Business In Everyday Life"
            title="Real-World Examples Of Different Business Types"
            description="A single business can fit into several classifications. These examples show how the categories work together in practice."
          />

          <div className="space-y-4">
            {examples.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                      <div className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {item.type}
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
<AdSlot />
        {/* Choosing */}
        <section id="choosing-business-type" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Making A Practical Decision"
            title="How To Choose The Right Type Of Business"
            description="The right business type depends on the product or service, available resources, customers, risks and the legal environment."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Start With What You Want To Offer",
                description: "Decide whether you want to manufacture products, buy and resell goods, or provide a service.",
                icon: Package,
              },
              {
                title: "Understand Your Available Resources",
                description: "Consider your capital, skills, time, equipment, team and access to suppliers.",
                icon: Wallet,
              },
              {
                title: "Identify Your Customers",
                description: "Understand who will buy from you, where they are located and how they prefer to purchase.",
                icon: Users,
              },
              {
                title: "Consider Legal Structure And Risk",
                description: "Evaluate ownership, liability, compliance requirements, taxation and future plans before choosing a legal structure.",
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Example: Choosing A Business Model
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Someone with baking skills and limited initial capital may begin
              with a small home-based service or product business. If demand
              increases, the owner may invest in equipment, hire employees,
              rent a commercial kitchen and eventually establish a larger
              manufacturing and retail operation.
            </p>
            <p className="mt-3 text-sm font-medium leading-6 text-blue-800">
              A business can change its scale, ownership structure and sales
              channels as it develops.
            </p>
          </div>
        </section>

        {/* Advantages and limitations */}
        <section id="advantages-limitations" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="A Balanced Perspective"
            title="Advantages And Limitations Of Different Business Types"
            description="Every business type offers certain opportunities, but each also has operational and financial limitations."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={21} className="text-emerald-600" />
                <h3 className="text-base font-semibold text-slate-900">Potential Advantages</h3>
              </div>
              <ul className="mt-4 space-y-3">
                {[
                  "Different business activities create different market opportunities.",
                  "Small businesses may start with relatively limited resources.",
                  "Ownership structures provide different ways to organize control and responsibility.",
                  "Online channels can help businesses reach customers beyond their local area.",
                  "Businesses can expand into new products, services and markets.",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-5">
              <div className="flex items-center gap-2">
                <XCircle size={21} className="text-rose-600" />
                <h3 className="text-base font-semibold text-slate-900">Possible Limitations</h3>
              </div>
              <ul className="mt-4 space-y-3">
                {[
                  "Manufacturing can require significant investment and technical management.",
                  "Trading businesses may face low margins and inventory risks.",
                  "Service businesses may depend heavily on skilled people and available time.",
                  "Larger businesses often face more complex management and compliance requirements.",
                  "Online businesses still need marketing, logistics, customer support and security.",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
                    <AlertCircle size={16} className="mt-1 shrink-0 text-rose-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Common mistakes */}
        <section id="classification-mistakes" className="mt-12 scroll-mt-8">
          <SectionHeading
            eyebrow="Avoid Confusion"
            title="Common Mistakes When Understanding Business Types"
            description="Many people confuse different classification systems. Understanding the distinction prevents incorrect conclusions."
          />

          <div className="space-y-3">
            {[
              {
                wrong: "A small business is always a sole proprietorship.",
                correct: "Business size and ownership are different classifications. A small business can also be a company or partnership.",
              },
              {
                wrong: "Every online business is an e-commerce manufacturer.",
                correct: "An online business may manufacture products, resell goods or provide digital services.",
              },
              {
                wrong: "A trading business and a manufacturing business are the same.",
                correct: "A manufacturer transforms inputs into products, while a trader primarily purchases and resells goods.",
              },
              {
                wrong: "A business can belong to only one category.",
                correct: "A single business can be a small, privately owned, online trading business at the same time.",
              },
            ].map((item) => (
              <div key={item.wrong} className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-rose-700">
                  <span className="mr-2">Misconception:</span>{item.wrong}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  <span className="font-semibold text-emerald-700">Reality: </span>
                  {item.correct}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final insight */}
        <section className="mt-12">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Lightbulb size={23} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  The Reality: One Business Can Have Multiple Identities
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Imagine a family-owned furniture company that manufactures
                  tables, sells them through its website and operates a physical
                  showroom. It may be classified as a manufacturing business
                  based on its activity, a family-owned business based on its
                  ownership, a small or medium enterprise based on its scale,
                  and a hybrid business based on its sales channels.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  These descriptions do not contradict one another. They explain
                  different aspects of the same organization.
                </p>
                <p className="mt-3 text-sm font-semibold leading-6 text-blue-800">
                  The most useful way to understand business types is to identify
                  what a business does, who owns it, how large it is and how it
                  reaches its customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-semibold text-slate-900">
            Conclusion: Understanding The Types Of Business
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Businesses can be classified in several ways. Manufacturing,
            trading and service businesses describe their main activities.
            Sole proprietorships, partnerships, LLPs and companies describe
            ownership and legal structures. Micro, small, medium and large
            categories describe business scale, while online, offline and
            hybrid categories explain how businesses reach customers.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Understanding these differences helps individuals, students and
            entrepreneurs evaluate business opportunities, compare organizations
            and make more informed decisions. Most importantly, one business
            can fit into multiple categories because each classification
            describes a different part of how it operates.
          </p>
          <Link
            href="/business/business-models"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Next: Explore Business Models
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}
