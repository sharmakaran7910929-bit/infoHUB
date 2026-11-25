
import Link from "next/link";
import {
  Users,
  Network,
  Package,
  Wallet,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  ShieldCheck,
  Search,
  Calculator,
  ShoppingBag,
  UserCheck,
  Building2,
  Handshake,
  Target,
  CircleDollarSign,
  MessageCircle,
  ClipboardList,
  BadgeCheck,
  Globe,
  Lightbulb,
  BarChart3,
  BriefcaseBusiness,
  Clock,
  Receipt,SmartphoneIcon,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Network Marketing | How It Works, Income and Risks Explained",
  description:
    "Understand network marketing with practical examples. Learn how direct selling, MLM commissions, team structures, product sales, pyramid schemes and business risks work.",
};

const topics = [
  { id: "how-it-works", label: "How Network Marketing Works" },
  { id: "real-example", label: "A Practical Business Example" },
  { id: "income", label: "How Network Marketing Income Works" },
  { id: "team-structure", label: "Understanding The Network Structure" },
  { id: "direct-selling-vs-mlm", label: "Direct Selling Vs MLM" },
  { id: "pyramid-scheme", label: "Pyramid Schemes And Warning Signs" },
  { id: "company-check", label: "How To Check A Company" },
  { id: "costs", label: "Costs And Financial Risks" },
  { id: "reality", label: "The Reality Of Network Marketing" },
  { id: "india-rules", label: "Rules In India" },
];

const warningSigns = [
  {
    title: "Recruitment Is More Important Than Selling",
    description:
      "The main message is to bring in new members rather than find genuine customers for the products.",
  },
  {
    title: "Large Payments To Join",
    description:
      "You are pressured to pay a large joining fee, buy expensive starter packages or purchase stock you may not need.",
  },
  {
    title: "Guaranteed Income Claims",
    description:
      "People promise fixed monthly earnings, quick wealth or financial freedom without showing realistic evidence.",
  },
  {
    title: "Pressure To Recruit Friends And Family",
    description:
      "Your success is presented as dependent on continuously enrolling people you know.",
  },
  {
    title: "Unrealistic Product Pricing",
    description:
      "Products are difficult to sell to ordinary customers at their prices without the income opportunity attached.",
  },
  {
    title: "Unclear Commission Rules",
    description:
      "The company cannot clearly explain how commissions are earned, calculated, qualified or paid.",
  },
];

const companyChecks = [
  "Does the company have a verifiable legal identity and registered office?",
  "Can you read the actual written direct-seller agreement before joining?",
  "Are the products useful and reasonably priced for ordinary customers?",
  "Can you earn from genuine product sales without recruiting anyone?",
  "Are commission calculations and eligibility conditions clearly explained?",
  "Is there a clear refund, return and grievance-redressal process?",
  "Are there recurring purchases or inventory requirements you can realistically afford?",
  "Does the company comply with applicable direct-selling and consumer-protection rules?",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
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

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function Note({ children, type = "info" }) {
  const styles =
    type === "warning"
      ? "border-amber-200 bg-amber-50 text-amber-950"
      : type === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-950"
        : "border-blue-200 bg-blue-50 text-blue-950";

  return (
    <div className={`rounded-xl border p-4 text-sm leading-6 ${styles}`}>
      {children}
    </div>
  );
}

export default function NetworkMarketingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Network size={15} />
                BUSINESS AND MARKETING
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Network Marketing
                <span className="mt-2 block text-blue-700">
                  How The Business And Income Model Really Works
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Network marketing allows people to sell products or services
                directly and, in some business models, earn additional
                commissions from the sales activity of a team they build.
                But how does the money actually move? And how can you tell a
                genuine product-based business from a risky pyramid scheme?
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#real-example"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  See Practical Example
                  <ArrowRight size={17} />
                </a>
                <a
                  href="#pyramid-scheme"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
                >
                  Understand The Risks
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Product-Based Selling
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Team Commissions
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Risk Awareness
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-lg shadow-blue-100/70 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-800">
                    A Simplified Network
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    Business Model
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="flex w-full items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                      <Building2 size={21} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Company</p>
                      <p className="text-xs text-slate-500">
                        Products And Commission Plan
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="my-2 rotate-90 text-blue-500" size={19} />

                  <div className="flex w-full items-center gap-3 rounded-xl border border-blue-100 bg-white p-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <UserCheck size={21} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Direct Seller</p>
                      <p className="text-xs text-slate-500">
                        Product Sales And Customer Service
                      </p>
                    </div>
                  </div>

                  <div className="my-2 flex w-full items-center justify-center gap-2">
                    <div className="h-px flex-1 bg-blue-200" />
                    <Network size={19} className="text-blue-600" />
                    <div className="h-px flex-1 bg-blue-200" />
                  </div>

                  <div className="grid w-full grid-cols-2 gap-3">
                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-center">
                      <Users size={22} className="mx-auto text-blue-700" />
                      <p className="mt-2 text-sm font-bold text-slate-900">
                        Team Members
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Other sellers
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                      <ShoppingBag size={22} className="mx-auto text-emerald-700" />
                      <p className="mt-2 text-sm font-bold text-slate-900">
                        Customers
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Product buyers
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex w-full items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
                      <Wallet size={21} />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-900">
                        Sales-Based Earnings
                      </p>
                      <p className="text-xs text-emerald-700">
                        Subject to actual plan rules and qualifying sales
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  Simplified illustration. Actual compensation plans vary.
                </p>
              </div>

              <div className="absolute -right-2 -top-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg sm:-right-4">
                <TrendingUp size={23} />
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left md:block">
          <div className="mb-4 flex items-center gap-2">
            <FileText size={19} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <ArrowUpRight size={15} className="shrink-0 text-blue-600" />
                {topic.label}
              </a>
            ))}
          </div>
        </section>

        {/* Introduction */}
        <section className="mt-14 text-left" id="how-it-works">
          <SectionHeading
            eyebrow="Understand The Business"
            title="What Is Network Marketing?"
            description="Network marketing is a business distribution model in which independent sellers promote and sell products or services directly to customers. Some models also allow sellers to build a team and receive commissions based on qualifying sales made within that network."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <ShoppingBag size={20} className="text-blue-700" />
                Selling Products
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A seller introduces products to potential customers, explains
                their features, takes orders through the authorised process
                and may earn a margin or commission from qualifying sales.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Network size={20} className="text-blue-700" />
                Building A Network
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                In multi-level models, a seller may introduce other sellers
                to the business. If those sellers make qualifying product
                sales, the compensation plan may provide additional
                commissions, subject to its conditions.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Note type="success">
              The important distinction is that a legitimate product-based
              model should be supported by genuine product demand and
              compliant sales activity. Simply adding more members does not
              prove that a business is sustainable or lawful.
            </Note>
          </div>
        </section>
<AdSlot />
        {/* Practical Example */}
        <section className="mt-14 text-left" id="real-example">
          <SectionHeading
            eyebrow="Practical Example"
            title="How A Network Marketing Business Could Work"
            description="Imagine a company that sells household cleaning products through independent sellers. Here is how a simple product-based network might operate."
          />

          <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                <Lightbulb size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example Business
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  A company manufactures and sells cleaning products. It
                  appoints independent sellers who demonstrate the products
                  and sell them to households. Some sellers also introduce
                  other people who become authorised sellers.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Building2 size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 1
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    A Company Creates And Sells A Product
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    The company manufactures or sources a cleaning product,
                    sets its selling price and creates a distribution system.
                    It appoints independent sellers under written agreements.
                  </p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700">
                        <Package size={22} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">
                          Household Cleaning Product
                        </p>
                        <p className="text-xs text-slate-500">
                          Illustrative product, not a real company offer
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <UserCheck size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 2
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    A Person Joins As An Independent Seller
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Suppose Priya reviews the company's product range and
                    decides to become an authorised seller. She checks the
                    agreement, product pricing, return policy and commission
                    plan before making a decision.
                  </p>
                  <Note>
                    A responsible seller should understand the costs,
                    obligations and refund conditions before signing an
                    agreement or purchasing stock.
                  </Note>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <ShoppingBag size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 3
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Priya Sells Products To Customers
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Priya demonstrates the product to households, explains
                    its actual features and helps customers place orders.
                    Customers buy because they want the product, not because
                    they want to join a business.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {["Customer A", "Customer B", "Customer C"].map((name) => (
                      <div
                        key={name}
                        className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center"
                      >
                        <Users size={21} className="mx-auto text-emerald-700" />
                        <p className="mt-2 text-sm font-bold text-slate-900">
                          {name}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          Buys A Product
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Users size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 4
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Priya Introduces Another Seller
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Priya introduces Rahul to the business. Rahul independently
                    reviews the opportunity and becomes an authorised seller
                    under the company's process. He begins finding his own
                    customers.
                  </p>
                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <div className="flex items-center justify-center gap-3">
                      <div className="rounded-xl bg-white px-4 py-3 text-center">
                        <Users size={21} className="mx-auto text-blue-700" />
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          Priya
                        </p>
                        <p className="text-xs text-slate-500">Existing Seller</p>
                      </div>
                      <ArrowRight size={20} className="text-blue-600" />
                      <div className="rounded-xl bg-white px-4 py-3 text-center">
                        <UserCheck size={21} className="mx-auto text-blue-700" />
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          Rahul
                        </p>
                        <p className="text-xs text-slate-500">New Seller</p>
                      </div>
                    </div>
                    <p className="mt-3 text-center text-xs leading-5 text-slate-600">
                      Introducing someone does not automatically create
                      commission. The applicable plan and qualifying sales
                      determine any payment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
                  <Wallet size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Step 5
                  </p>
                  <h3 className="text-lg font-bold text-emerald-950">
                    Qualifying Sales May Generate Commissions
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-900">
                    Priya may receive a personal sales margin or commission.
                    If Rahul makes qualifying sales, Priya may also receive
                    an additional team-related commission if the company's
                    lawful compensation plan provides for it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Income */}
        <section className="mt-14 text-left" id="income">
          <SectionHeading
            eyebrow="Follow The Money"
            title="How Does Network Marketing Income Work?"
            description="Different companies use different compensation plans. The exact commission calculation must be checked in the company's written plan."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={ShoppingBag} title="Personal Sales Income">
              A seller earns a margin or commission from products sold to
              customers, depending on the company's pricing and payment
              arrangement.
            </InfoCard>
            <InfoCard icon={Network} title="Team Sales Commission">
              Some multi-level plans pay additional commissions based on
              qualifying sales made by eligible sellers within a person's
              network.
            </InfoCard>
            <InfoCard icon={Target} title="Performance Bonuses">
              Some companies offer bonuses when specific sales, customer
              service or other genuine performance conditions are met.
            </InfoCard>
            <InfoCard icon={Receipt} title="Business Expenses">
              Earnings may be reduced by travel, samples, communication,
              demonstrations, taxes and other legitimate operating expenses.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Calculator size={20} className="text-blue-700" />
              <h3 className="text-lg font-bold text-slate-900">
                Simple Illustrative Income Calculation
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Suppose a seller earns an illustrative ₹100 margin on each
              qualifying product sold directly to a customer. If the seller
              makes 20 such sales in a month:
            </p>
            <div className="my-5 rounded-xl bg-blue-50 p-5 text-center">
              <p className="text-sm font-semibold text-blue-800">
                20 Sales × ₹100
              </p>
              <p className="mt-2 text-3xl font-bold text-blue-900">₹2,000</p>
              <p className="mt-1 text-xs text-blue-700">
                Illustrative gross sales margin
              </p>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              This is not a real company's commission rate or a guaranteed
              income. Actual payments depend on product pricing, qualifying
              sales, the written compensation plan and business expenses.
            </p>
          </div>

          <Note type="warning">
            Do not calculate expected income using only the number of people
            you recruit. Ask how much income comes from genuine customer
            purchases, what sales volume is required and what expenses must
            be paid to qualify.
          </Note>
        </section>
<AdSlot />
        {/* Network Structure */}
        <section className="mt-14 text-left" id="team-structure">
          <SectionHeading
            eyebrow="Understand The Structure"
            title="How Does A Network Marketing Team Structure Work?"
            description="A multi-level network may have several levels of sellers. The diagram below illustrates a simple reporting or sponsorship relationship, not a guaranteed income hierarchy."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="mx-auto max-w-lg">
              <div className="mx-auto max-w-xs rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
                <Users size={24} className="mx-auto text-blue-700" />
                <p className="mt-2 font-bold text-slate-900">Level 1</p>
                <p className="text-sm text-slate-600">Priya</p>
              </div>

              <div className="flex justify-center py-3">
                <div className="h-8 w-px bg-blue-300" />
              </div>
              <div className="mx-auto h-px w-3/4 bg-blue-300" />
              <div className="grid grid-cols-2 gap-4">
                {["Rahul", "Neha"].map((name) => (
                  <div key={name} className="flex flex-col items-center">
                    <div className="h-5 w-px bg-blue-300" />
                    <div className="w-full rounded-xl border border-blue-200 bg-white p-3 text-center">
                      <Users size={21} className="mx-auto text-blue-700" />
                      <p className="mt-2 text-sm font-bold text-slate-900">
                        Level 2
                      </p>
                      <p className="text-sm text-slate-600">{name}</p>
                    </div>
                    <div className="h-5 w-px bg-blue-300" />
                    <div className="w-full rounded-xl border border-slate-200 bg-white p-3 text-center">
                      <Users size={20} className="mx-auto text-slate-500" />
                      <p className="mt-2 text-xs font-bold text-slate-800">
                        Level 3
                      </p>
                      <p className="text-xs text-slate-500">
                        Other Sellers
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-center text-xs leading-5 text-slate-500">
              Simplified illustration of a team structure. It does not
              represent a specific company's plan or payment entitlement.
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Users} title="More People In The Network">
              A larger network may create more opportunities for product
              distribution, but only if members make genuine qualifying sales
              and serve real customers.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="More People Does Not Mean More Profit">
              A large team can still generate little income if products do not
              sell, sellers leave, customers are dissatisfied or expenses are
              too high.
            </InfoCard>
          </div>
        </section>

        
{/* Direct Selling vs Network Marketing vs MLM */}
<section className="mt-14 text-left" id="direct-selling-vs-mlm">
  <SectionHeading
    eyebrow="Know The Difference"
    title="Direct Selling Vs Network Marketing Vs MLM"
    description="These terms are closely related, but they describe different aspects of how products are sold and how sellers earn money."
  />

  <div className="overflow-x-auto rounded-2xl border border-slate-200">
    <table className="w-full min-w-[680px] text-left text-sm">
      <thead className="bg-slate-50 text-slate-700">
        <tr>
          <th className="px-4 py-3 font-bold">Term</th>
          <th className="px-4 py-3 font-bold">Simple Meaning</th>
          <th className="px-4 py-3 font-bold">What Makes It Different?</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 text-slate-600">
        <tr>
          <td className="px-4 py-4 font-bold text-slate-900">
            Direct Selling
          </td>
          <td className="px-4 py-4">
            A seller sells a product directly to a customer without a
            traditional retail shop acting as the selling intermediary.
          </td>
          <td className="px-4 py-4">
            It describes the method of selling. The seller may work
            independently without recruiting anyone.
          </td>
        </tr>
        <tr>
          <td className="px-4 py-4 font-bold text-slate-900">
            Network Marketing
          </td>
          <td className="px-4 py-4">
            Distributors sell products and may also introduce other
            distributors to build a sales network.
          </td>
          <td className="px-4 py-4">
            It combines product selling with the development of a
            distributor network.
          </td>
        </tr>
        <tr>
          <td className="px-4 py-4 font-bold text-slate-900">
            Multi-Level Marketing (MLM)
          </td>
          <td className="px-4 py-4">
            A compensation structure in which distributors may earn
            commissions from qualifying sales made at multiple levels
            of their network.
          </td>
          <td className="px-4 py-4">
            It describes how sales commissions are distributed across
            different levels.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* Practical Example */}
  <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-7">
    <div className="mb-5">
      <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
        One Product, Three Different Structures
      </span>
      <h3 className="mt-2 text-xl font-bold text-slate-900">
        Example: Selling A Water Purifier
      </h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        Imagine a company manufactures water purifiers. The following
        examples show how the same product can be sold through different
        business arrangements.
      </p>
    </div>

    <div className="space-y-5">
      {/* Direct Selling */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h4 className="font-bold text-slate-900">
          1. Direct Selling: One Seller, One Customer
        </h4>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          Rahul works as an independent seller for the company. He
          demonstrates a water purifier to Priya, who purchases it
          directly from him. Rahul earns a commission on that sale.
          He does not need to recruit other sellers or build a team.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center">
          <div className="rounded-lg bg-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">Seller</p>
            <p className="font-bold text-slate-900">Rahul</p>
          </div>
          <span className="font-bold text-blue-600">→</span>
          <div className="rounded-lg bg-blue-100 px-4 py-3">
            <p className="text-xs text-blue-700">Product</p>
            <p className="font-bold text-slate-900">Water Purifier</p>
          </div>
          <span className="font-bold text-blue-600">→</span>
          <div className="rounded-lg bg-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">Customer</p>
            <p className="font-bold text-slate-900">Priya</p>
          </div>
        </div>
        <p className="mt-3 text-sm font-bold text-blue-700">
          The focus is selling directly to customers.
        </p>
      </div>

      {/* Network Marketing */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h4 className="font-bold text-slate-900">
          2. Network Marketing: Selling And Building A Network
        </h4>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          Now imagine Rahul also introduces his friend Amit to the
          company as a distributor. Amit starts selling water purifiers
          to his own customers. Rahul and Amit are now part of the
          same distributor network. Rahul may receive an additional
          commission if the company's compensation plan rewards
          qualifying sales made by distributors he introduced.
        </p>
        <div className="mt-4 flex flex-col items-center gap-2 text-center">
          <div className="rounded-lg bg-blue-100 px-5 py-3">
            <p className="text-xs text-blue-700">Distributor</p>
            <p className="font-bold text-slate-900">Rahul</p>
          </div>
          <span className="text-xl font-bold text-blue-600">↓</span>
          <div className="rounded-lg bg-slate-100 px-5 py-3">
            <p className="text-xs text-slate-500">Introduced Distributor</p>
            <p className="font-bold text-slate-900">Amit</p>
          </div>
          <span className="text-xl font-bold text-blue-600">↓</span>
          <div className="rounded-lg bg-green-50 px-5 py-3">
            <p className="text-xs text-green-700">Amit's Customers</p>
            <p className="font-bold text-slate-900">Product Sales</p>
          </div>
        </div>
        <p className="mt-3 text-sm font-bold text-blue-700">
          The focus is product sales through a distributor network.
        </p>
      </div>

      {/* MLM */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h4 className="font-bold text-slate-900">
          3. MLM: Commissions Across Multiple Levels
        </h4>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          Consider a compensation plan with multiple commission levels.
          Rahul introduces Amit, Amit introduces Neha, and Neha
          introduces Sameer. If all of them make qualifying product
          sales, the company may pay commissions to eligible people
          at different levels according to its compensation plan.
        </p>
        <div className="mt-4 flex flex-col items-center gap-2 text-center">
          {[
            { name: "Rahul", role: "Level 1", bg: "bg-blue-100" },
            { name: "Amit", role: "Level 2", bg: "bg-slate-100" },
            { name: "Neha", role: "Level 3", bg: "bg-slate-100" },
            { name: "Sameer", role: "Level 4", bg: "bg-green-50" },
          ].map((person) => (
            <div key={person.name} className="flex w-full max-w-xs flex-col items-center">
              <div className={`w-full rounded-lg ${person.bg} px-4 py-2`}>
                <p className="font-bold text-slate-900">{person.name}</p>
                <p className="text-xs text-slate-500">{person.role}</p>
              </div>
              {person.name !== "Sameer" && (
                <span className="text-lg font-bold text-blue-600">↓</span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm font-bold text-blue-700">
          The focus is how qualifying sales commissions are shared
          across multiple distributor levels.
        </p>
      </div>
    </div>
  </div>

  {/* Important clarification */}
  <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
    <h4 className="font-bold text-slate-900">
      Remember This Important Difference
    </h4>
    <p className="mt-2 text-sm leading-7 text-slate-700">
      Direct selling, network marketing and MLM are not necessarily
      three separate or competing business models. A network marketing
      business commonly uses direct selling, and many network marketing
      businesses use an MLM compensation structure. However, direct
      selling can also operate without recruitment or multiple
      commission levels.
    </p>
    <p className="mt-3 text-sm leading-7 text-slate-700">
      Also, earning commissions should be tied to genuine qualifying
      product sales, not simply to recruiting people or collecting
      joining fees. A recruitment-driven money-making arrangement
      should not be mistaken for a legitimate product-selling business.
    </p>
  </div>
</section>


     
{/* Network Marketing Vs Pyramid Scheme */}
<section className="mt-14 text-left" id="pyramid-scheme">
  <SectionHeading
    eyebrow="Protect Yourself"
    title="Network Marketing Vs Pyramid Scheme"
    description="Both may ask you to join a business and sell products. But there is one important difference: where does the money actually come from?"
  />

  <p className="text-sm leading-7 text-slate-600">
    Let's understand the difference through a simple example of two
    companies selling shampoo.
  </p>

  <div className="mt-6 grid gap-5 md:grid-cols-2">
    {/* Product-based model */}
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="text-emerald-700" size={22} />
        <h3 className="text-lg font-bold text-emerald-950">
          Example 1: Product-Based Business
        </h3>
      </div>

      <p className="mt-3 text-sm leading-7 text-emerald-950">
        Imagine a company called FreshCare that sells shampoo through
        independent distributors.
      </p>

      <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-950">
        <li>
          <strong>1.</strong> Rahul joins as a distributor and starts
          selling shampoo.
        </li>
        <li>
          <strong>2.</strong> Priya buys shampoo because she needs it.
        </li>
        <li>
          <strong>3.</strong> Rahul earns a commission when he makes
          the sale.
        </li>
        <li>
          <strong>4.</strong> Rahul introduces Amit as another
          distributor. Amit also sells shampoo to real customers.
        </li>
        <li>
          <strong>5.</strong> Rahul may earn an additional commission
          from Amit's qualifying sales if the company's plan allows it.
        </li>
      </ul>

      <div className="mt-5 rounded-xl bg-white p-4">
        <p className="text-sm font-bold text-emerald-900">
          Where does the money come from?
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Customers purchase shampoo, and the company earns revenue
          from selling its products.
        </p>
      </div>

      <p className="mt-4 text-sm font-bold text-emerald-800">
        Main focus: Selling products to customers.
      </p>
    </div>

    {/* Pyramid scheme */}
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <XCircle className="text-rose-700" size={22} />
        <h3 className="text-lg font-bold text-rose-950">
          Example 2: Pyramid-Style Scheme
        </h3>
      </div>

      <p className="mt-3 text-sm leading-7 text-rose-950">
        Now imagine another company that promises people they can
        earn a lot of money by bringing new members into the business.
      </p>

      <ul className="mt-4 space-y-3 text-sm leading-6 text-rose-950">
        <li>
          <strong>1.</strong> Rahul pays ₹5,000 to join.
        </li>
        <li>
          <strong>2.</strong> He is told to bring two more people.
        </li>
        <li>
          <strong>3.</strong> Amit and Priya each pay ₹5,000 to join.
        </li>
        <li>
          <strong>4.</strong> Rahul receives a reward from the money
          paid by the new members.
        </li>
        <li>
          <strong>5.</strong> Amit and Priya are then told to find
          more people so they can also earn.
        </li>
      </ul>

      <div className="mt-5 rounded-xl bg-white p-4">
        <p className="text-sm font-bold text-rose-900">
          Where does the money come from?
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Mainly from the joining payments of new members, rather
          than genuine sales to customers.
        </p>
      </div>

      <p className="mt-4 text-sm font-bold text-rose-800">
        Main focus: Bringing in more paying members.
      </p>
    </div>
  </div>

  {/* Simple comparison */}
  <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
    <table className="w-full min-w-[540px] text-left text-sm">
      <thead className="bg-slate-50 text-slate-700">
        <tr>
          <th className="px-4 py-3 font-bold">Question</th>
          <th className="px-4 py-3 font-bold">Product-Based Model</th>
          <th className="px-4 py-3 font-bold">Pyramid Scheme</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 text-slate-600">
        <tr>
          <td className="px-4 py-3 font-bold text-slate-900">
            Main activity
          </td>
          <td className="px-4 py-3">Selling products</td>
          <td className="px-4 py-3">Recruiting members</td>
        </tr>
        <tr>
          <td className="px-4 py-3 font-bold text-slate-900">
            Main source of money
          </td>
          <td className="px-4 py-3">Product sales</td>
          <td className="px-4 py-3">New members' payments</td>
        </tr>
        <tr>
          <td className="px-4 py-3 font-bold text-slate-900">
            Customer demand
          </td>
          <td className="px-4 py-3">
            People buy because they want the product.
          </td>
          <td className="px-4 py-3">
            Joining the scheme is often the main reason people pay.
          </td>
        </tr>
        <tr>
          <td className="px-4 py-3 font-bold text-slate-900">
            What happens when recruitment stops?
          </td>
          <td className="px-4 py-3">
            The business can continue if customers keep buying.
          </td>
          <td className="px-4 py-3">
            The payment-and-reward structure can collapse.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* Important warning */}
  <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
    <h3 className="flex items-center gap-2 font-bold text-amber-950">
      <AlertTriangle size={20} />
      Important: A Product Does Not Automatically Make It Legitimate
    </h3>
    <p className="mt-3 text-sm leading-7 text-amber-950">
      Some pyramid schemes may also show or sell physical products
      to make the business look genuine. So, don't judge a company
      just because it has products.
    </p>
    <p className="mt-3 text-sm leading-7 text-amber-950">
      Ask yourself: Are people earning mainly because customers
      actually want to buy the products, or because new members
      keep paying money to join?
    </p>
  </div>

  <Note type="warning">
    In India, pyramid schemes and money circulation schemes are
    prohibited under applicable law. A genuine direct-selling
    business should not use recruitment payments as its main
    source of rewards.
  </Note>
</section>

<AdSlot />
        {/* Company Checks */}
        <section className="mt-14 text-left" id="company-check">
          <SectionHeading
            eyebrow="Before You Join"
            title="How To Check A Network Marketing Company"
            description="Do not join because a friend, relative or presenter says the opportunity is profitable. Verify the company and the terms independently."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Company Verification Checklist
              </h3>
              <div className="mt-4 space-y-3">
                {companyChecks.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <Search size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold">
                Ask These Questions Before Paying
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <p>What exactly am I buying or paying for?</p>
                <p>Can I earn by selling products without recruiting?</p>
                <p>What percentage of sales goes to commissions?</p>
                <p>Can unsold stock be returned?</p>
                <p>What happens if I decide to leave?</p>
                <p>Where can I read the complete agreement?</p>
              </div>
              <div className="mt-5 rounded-xl bg-white/10 p-4">
                <p className="text-sm font-bold text-white">
                  Do Not Rush Your Decision
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  Take the documents home, read them and verify the claims.
                  A genuine business opportunity should withstand reasonable
                  questions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Costs */}
        <section className="mt-14 text-left" id="costs">
          <SectionHeading
            eyebrow="Understand Your Financial Exposure"
            title="What Does It Cost To Start Network Marketing?"
            description="There is no universal joining cost. Different businesses have different agreements, products and operating requirements."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={FileText} title="Joining Or Registration">
              Check whether there is a genuine registration charge and what
              it covers. Be cautious of large payments presented as a
              requirement for earning.
            </InfoCard>
            <InfoCard icon={Package} title="Product Purchases">
              Understand whether you need to purchase products, samples or
              stock and whether those purchases are optional or compulsory.
            </InfoCard>
            <InfoCard icon={Receipt} title="Travel And Demonstrations">
              Product demonstrations, meetings, transport and customer
              visits can add to your operating costs.
            </InfoCard>
            <InfoCard icon={SmartphoneIcon} title="Communication">
              Phone, internet, content creation and other promotional
              expenses may be part of your business activity.
            </InfoCard>
            <InfoCard icon={Clock} title="Time Investment">
              Finding customers, explaining products, handling queries and
              supporting sellers all require time.
            </InfoCard>
            <InfoCard icon={Wallet} title="Unsold Inventory">
              Products that remain unsold can tie up your money. Check the
              return and repurchase terms before buying stock.
            </InfoCard>
          </div>

          <Note type="warning">
            Never borrow money or use emergency savings to join a network
            marketing opportunity based on an income promise. Calculate the
            total possible loss, including inventory and recurring expenses.
          </Note>
        </section>

        {/* Reality */}
        <section className="mt-14 text-left" id="reality">
          <SectionHeading
            eyebrow="Beyond The Sales Presentation"
            title="The Reality Of Network Marketing"
            description="The business model can be explained in a few minutes. Building a profitable, sustainable customer base is a different matter."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h3 className="flex items-center gap-2 font-bold text-emerald-950">
                <CheckCircle2 size={19} />
                What Is Possible
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-950">
                <li>Sell useful products through direct customer relationships.</li>
                <li>Build experience in sales and customer service.</li>
                <li>Develop a network of independent sellers.</li>
                <li>Earn qualifying sales-based commissions under a valid plan.</li>
                <li>Build repeat business if customers genuinely value the products.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="flex items-center gap-2 font-bold text-amber-950">
                <AlertTriangle size={19} />
                What Is Not Guaranteed
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-amber-950">
                <li>Fixed monthly income or guaranteed profits.</li>
                <li>Automatic earnings just because someone joins your team.</li>
                <li>Success simply by attending meetings or training sessions.</li>
                <li>Unlimited demand for the company's products.</li>
                <li>That every participant will recover their initial costs.</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Why Many Participants Struggle
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <Users size={21} className="text-blue-700" />
                <p className="mt-2 font-bold text-slate-900">
                  Limited Customer Base
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Friends and relatives may not become regular customers.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <Wallet size={21} className="text-blue-700" />
                <p className="mt-2 font-bold text-slate-900">
                  Expenses Exceed Earnings
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Travel, stock and other expenses can reduce or eliminate
                  profit.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <TrendingUp size={21} className="text-blue-700" />
                <p className="mt-2 font-bold text-slate-900">
                  Team Activity Slows
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Sellers may stop participating or fail to find customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* India Rules */}
        <section className="mt-14 text-left" id="india-rules">
          <SectionHeading
            eyebrow="India And Consumer Protection"
            title="Is Network Marketing Legal In India?"
            description="Direct selling is a recognised business distribution model in India, but companies and sellers must follow applicable laws. A company calling itself direct selling or network marketing does not automatically make every activity lawful."
          />

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldCheck size={20} className="text-blue-700" />
                Consumer Protection (Direct Selling) Rules, 2021
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                India's Consumer Protection (Direct Selling) Rules, 2021
                apply to direct-selling entities and sellers covered by the
                rules. They set obligations for businesses and direct sellers
                and prohibit promoting or participating in pyramid schemes
                and money-circulation schemes under the guise of direct
                selling.
              </p>
              <a
                href="https://consumeraffairs.gov.in/pages/consumer-protection-acts"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                View Rules On The Department Of Consumer Affairs Website
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <FileText size={20} className="text-blue-700" />
                What The Rules Mean For Participants
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <li>Direct sellers should have the required written agreement with the direct-selling entity.</li>
                <li>Business identity and the purpose of the sales approach should be clearly disclosed.</li>
                <li>Product and service advertisements should not misrepresent their characteristics or benefits.</li>
                <li>Direct-selling businesses have obligations relating to consumer grievances and seller conduct.</li>
                <li>Pyramid schemes and money-circulation schemes are prohibited under the rules.</li>
              </ul>
              <a
                href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=1785873"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                Read The Government Announcement
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <AlertTriangle size={20} className="text-amber-600" />
                Understand The Difference Between MLM And Illegal Schemes
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The Reserve Bank of India explains that schemes which depend
                on enrolling people and collecting their money, rather than
                genuine product sales, can be pyramid or money-circulation
                schemes. Such schemes are prohibited. The RBI also explains
                that direct-selling and MLM activities are generally within
                the regulatory or administrative domain of the relevant
                government authorities rather than being regulated by the
                RBI as banks.
              </p>
              <a
                href="https://www.rbi.org.in/scripts/FAQView.aspx?Id=92"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                Read RBI's Money Circulation And MLM FAQ
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <Note type="warning">
            This is general educational information, not legal advice. The
            legality of a particular company or scheme depends on its actual
            structure and conduct. If you suspect a money-circulation or
            pyramid scheme, preserve relevant documents and seek guidance
            from the appropriate consumer-protection or law-enforcement
            authority.
          </Note>
        </section>
<AdSlot />
        {/* Before Joining */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="Make An Informed Decision"
            title="Should You Join A Network Marketing Business?"
            description="There is no single answer for everyone. Consider your skills, financial position, interest in selling and the quality of the actual business opportunity."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h3 className="font-bold text-emerald-950">
                It May Suit You If
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-950">
                <li>You enjoy selling and talking to customers.</li>
                <li>You understand the products and believe they offer real value.</li>
                <li>You can afford the costs without borrowing money.</li>
                <li>You have checked the company and its written agreement.</li>
                <li>You are comfortable with uncertain and performance-based income.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <h3 className="font-bold text-rose-950">
                Be Cautious If
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-rose-950">
                <li>You are joining only because someone promised quick income.</li>
                <li>You must borrow money or buy more stock than you can sell.</li>
                <li>You cannot understand the commission plan.</li>
                <li>You are pressured to recruit people immediately.</li>
                <li>The company avoids questions about refunds or legal compliance.</li>
              </ul>
            </div>
          </div>
        </section>

        
        {/* Final Takeaway */}
        <section className="mt-10 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 text-left sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Lightbulb size={24} />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-slate-950">
            Understand The Business Before Joining The Network
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            Network marketing is built around distribution through people.
            But a sustainable business needs more than a growing team. It
            needs useful products, genuine customers, transparent
            compensation, responsible selling and realistic financial
            expectations. Always investigate the source of income before
            investing your money or encouraging someone else to join.
          </p>
        </section>
      </div>
    </main>
  );
}
