import {MegaphoneIcon,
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
  CheckCircle2,
  AlertCircle,
  Banknote,
  Boxes,
  Network,
  Truck,
  Repeat,
  Smartphone,
  CreditCard,
  CalendarDays,
  Building,
  UserRound,
  Monitor,
  BadgePercent,
  Coins,
  Layers,
  Workflow,
  Calculator,
  HeartHandshake,
  Search,
  ShoppingBag,
  Clock,
  UsersRound,
  CircleHelp,
  FileText,
  MapPin,
  BarChart3,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Business Models | Types, Examples, Revenue & How They Work | PriceTag HUB",
  description:
    "Understand how business models work, explore common types with real-world examples, compare revenue methods, and learn how to choose a sustainable model for a business.",
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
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

function InfoCard({ icon: Icon, title, description, example, color = "blue" }) {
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
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {example && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Real-World Example
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-700">{example}</p>
        </div>
      )}
    </div>
  );
}

function FlowStep({ icon: Icon, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    indigo: "bg-indigo-100 text-indigo-700",
    emerald: "bg-emerald-100 text-emerald-700",
    orange: "bg-orange-100 text-orange-700",
    violet: "bg-violet-100 text-violet-700",
  };

  return (
    <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm">
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${colors[color]}`}
      >
        <Icon size={20} />
      </div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-slate-600">{description}</p>
    </div>
  );
}

const learningTopics = [
  {
    title: "Meaning Of A Business Model",
    description: "Understand how a business creates, delivers and captures value.",
    href: "#meaning-of-business-model",
    icon: Lightbulb,
  },
  {
    title: "How A Business Model Works",
    description: "Follow the journey from customer need to business income.",
    href: "#how-business-model-works",
    icon: Workflow,
  },
  {
    title: "Main Types Of Business Models",
    description: "Explore common ways businesses operate and earn money.",
    href: "#types-of-business-models",
    icon: Layers,
  },
  {
    title: "Revenue Models And Income",
    description: "Learn how businesses charge customers and generate revenue.",
    href: "#revenue-models",
    icon: CircleDollarSign,
  },
  {
    title: "Real-World Business Examples",
    description: "See how familiar businesses combine different models.",
    href: "#real-world-examples",
    icon: Store,
  },
  {
    title: "Costs, Risks And Limitations",
    description: "Understand what can make a business model difficult to sustain.",
    href: "#costs-risks-and-limitations",
    icon: ShieldCheck,
  },
  {
    title: "How To Choose A Business Model",
    description: "Evaluate customers, costs, resources and earning potential.",
    href: "#choosing-a-business-model",
    icon: Target,
  },
  {
    title: "Practical Business Model Scenario",
    description: "Apply the concept to a realistic business decision.",
    href: "#business-model-visualization",
    icon: ChartNoAxesCombined,
  },
];

export default function BusinessModelsPage() {
  return (
    <main className="bg-white text-left">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Hero */}
        <section className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-blue-700">
                <BriefcaseBusiness size={16} />
                Business Concepts
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Understanding{" "}
                <span className="text-blue-700">Business Models</span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-medium leading-8 text-slate-700">
                How does a business turn an idea into a working source of income?
              </p>

              <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                A business model explains how an organisation solves a
                customer&apos;s problem, delivers something valuable and earns
                money in return. It connects the product or service, customers,
                operations, costs and revenue into one working system.
              </p>

              <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                Two businesses can sell similar products but operate very
                differently. One may sell directly to customers, another may
                use retailers, and a third may charge a monthly subscription.
                Their business models determine how they reach customers and
                how their operations become financially sustainable.
              </p>

              <a
                href="#meaning-of-business-model"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                Understand Business Models
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-md sm:p-6">
                <div className="mb-5 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    The Business Model System
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Four connected business decisions
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <Users size={19} />
                    </div>
                    <p className="font-semibold text-slate-900">Customers</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Who needs the solution?
                    </p>
                  </div>

                  <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                      <Package size={19} />
                    </div>
                    <p className="font-semibold text-slate-900">Value</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      What is being offered?
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <Network size={19} />
                    </div>
                    <p className="font-semibold text-slate-900">Delivery</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      How does it reach them?
                    </p>
                  </div>

                  <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
                      <CircleDollarSign size={19} />
                    </div>
                    <p className="font-semibold text-slate-900">Revenue</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      How does money come in?
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-slate-900 p-4 text-center text-white">
                  <div className="flex items-center justify-center gap-2">
                    <RefreshCw size={17} className="text-blue-300" />
                    <span className="font-semibold">Sustainable Business</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Value delivered, costs managed and income generated
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-2 -z-10 h-24 w-24 rounded-full bg-blue-200/60 blur-2xl" />
              <div className="absolute -left-4 -top-3 -z-10 h-24 w-24 rounded-full bg-indigo-200/60 blur-2xl" />
            </div>
          </div>
        </section>

        {/* On-page learning guide */}
        <section className="mt-8 hidden md:block">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Learning Guide
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                What You Will Understand
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use these links to jump directly to the part of the topic you
                want to explore.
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
                    <h3 className="text-sm font-semibold text-slate-900">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {topic.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                      Explore <ArrowUpRight size={13} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="mt-12" id="meaning-of-business-model">
          <SectionHeading
            eyebrow="Start With The Meaning"
            title="What Is A Business Model?"
            description="A business model is the logic behind how a business operates, provides value to customers and generates income."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4 leading-7 text-slate-700">
              <p>
                Imagine that you want to sell homemade food. You can prepare
                meals and sell them directly to nearby customers, supply food
                to offices, accept online orders or offer weekly meal
                subscriptions.
              </p>
              <p>
                The product may remain almost the same, but the way you find
                customers, deliver meals, collect payments and manage costs
                changes. That overall arrangement is your <strong>business model</strong>.
              </p>
              <p>
                A business model answers a practical question: <strong>How will
                this business work as an operating and earning system?</strong>
                It is not just about what the business sells. It is about how
                all the important parts fit together.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <Lightbulb size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  The Simple Idea
                </h3>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ["Customer Need", "Someone has a problem or requirement."],
                  ["Business Solution", "You provide a useful product or service."],
                  ["Delivery", "You make the solution accessible."],
                  ["Payment", "The customer pays or another party funds it."],
                  ["Sustainability", "Income must support costs and future operations."],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-semibold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{title}</p>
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
            <p className="font-semibold text-slate-900">Think About This</p>
            <p className="mt-1 leading-7 text-slate-700">
              A shop selling mobile phones and a website selling mobile phones
              may offer similar products. But their customer reach, operating
              expenses, delivery process, payment methods and sources of income
              can be very different. The difference lies partly in their
              business models.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Distinction */}
        <section className="mt-12" id="business-model-vs-other-concepts">
          <SectionHeading
            eyebrow="Clear The Confusion"
            title="Business Model Vs Business Idea Vs Business Plan"
            description="These terms are connected, but they describe different things. Confusing them can lead to poor business decisions."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard
              icon={Lightbulb}
              title="Business Idea"
              description="The initial concept of what you want to offer or what customer problem you want to solve."
              example="An idea to provide affordable home-cooked meals to office workers."
              color="amber"
            />
            <InfoCard
              icon={Workflow}
              title="Business Model"
              description="The way the business creates value, reaches customers, delivers its offer and earns money."
              example="Customers order weekly meal plans through a website and pay in advance."
              color="blue"
            />
            <InfoCard
              icon={FileText}
              title="Business Plan"
              description="A more detailed document explaining goals, market research, finances, operations and implementation."
              example="A document covering investment, kitchen capacity, marketing, staffing and financial forecasts."
              color="emerald"
            />
          </div>

          <p className="mt-5 leading-7 text-slate-700">
            A promising idea does not automatically become a successful
            business. It needs a workable model, and a business plan can help
            organise the resources and actions required to put that model into
            practice.
          </p>
        </section>

        {/* How it works */}
        <section className="mt-12" id="how-business-model-works">
          <SectionHeading
            eyebrow="The Working System"
            title="How Does A Business Model Work?"
            description="A business model connects several activities. If one important part fails, the entire operation can become difficult to sustain."
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <FlowStep
                icon={Users}
                title="Find Customers"
                description="Identify people or organisations with a genuine need."
                color="blue"
              />
              <FlowStep
                icon={Package}
                title="Create Value"
                description="Offer a product or service that solves their problem."
                color="violet"
              />
              <FlowStep
                icon={Truck}
                title="Deliver Value"
                description="Use shops, websites, partners or direct service."
                color="emerald"
              />
              <FlowStep
                icon={CreditCard}
                title="Receive Payment"
                description="Charge customers or earn through another agreed source."
                color="orange"
              />
              <FlowStep
                icon={Calculator}
                title="Manage The Money"
                description="Cover expenses and retain enough to continue operating."
                color="indigo"
              />
            </div>
            <div className="mt-5 rounded-xl border border-blue-100 bg-white p-4">
              <div className="flex flex-wrap items-center justify-center gap-2 text-center text-sm font-semibold text-slate-700">
                <span className="rounded-lg bg-blue-50 px-3 py-2 text-blue-700">
                  Customer Need
                </span>
                <ArrowRight size={16} className="text-slate-400" />
                <span className="rounded-lg bg-violet-50 px-3 py-2 text-violet-700">
                  Value
                </span>
                <ArrowRight size={16} className="text-slate-400" />
                <span className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">
                  Delivery
                </span>
                <ArrowRight size={16} className="text-slate-400" />
                <span className="rounded-lg bg-orange-50 px-3 py-2 text-orange-700">
                  Revenue
                </span>
                <ArrowRight size={16} className="text-slate-400" />
                <span className="rounded-lg bg-indigo-50 px-3 py-2 text-indigo-700">
                  Sustainability
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-700" />
                <h3 className="font-semibold text-slate-900">
                  When The Model Works
                </h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Customers see value, the business can deliver consistently,
                payments arrive on time and revenue can cover operating costs.
                The business has a reasonable chance of continuing.
              </p>
            </div>
            <div className="rounded-xl border border-rose-100 bg-rose-50 p-5">
              <div className="flex items-center gap-2">
                <AlertCircle size={20} className="text-rose-700" />
                <h3 className="font-semibold text-slate-900">
                  When The Model Breaks
                </h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Customers may not pay enough, delivery may cost too much,
                suppliers may become unreliable or the business may struggle
                to attract repeat customers.
              </p>
            </div>
          </div>
        </section>

        {/* Types */}
        <section className="mt-12" id="types-of-business-models">
          <SectionHeading
            eyebrow="Different Ways To Operate"
            title="Main Types Of Business Models"
            description="Businesses can use different operating approaches depending on what they sell, who they serve, how they deliver value and how they earn revenue."
          />

          <p className="mb-6 max-w-3xl leading-7 text-slate-700">
            The following are common business model types. They are not
            mutually exclusive categories. A single company may combine a
            direct-sales model with subscriptions, online distribution and
            advertising revenue.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              icon={Store}
              title="1. Retail Business Model"
              description="A business purchases products from manufacturers or wholesalers and sells them to individual customers, usually at a higher selling price."
              example="A neighbourhood grocery shop buys packaged goods from distributors and sells them to local households."
              color="blue"
            />
            <InfoCard
              icon={Factory}
              title="2. Manufacturing Business Model"
              description="A business converts raw materials or components into finished products and sells them directly or through distributors."
              example="A furniture manufacturer purchases wood, makes tables and sells them to shops or customers."
              color="orange"
            />
            <InfoCard
              icon={Handshake}
              title="3. Wholesale Business Model"
              description="A wholesaler purchases goods in larger quantities and supplies them to retailers, businesses or other intermediaries."
              example="A distributor supplies packaged food products to several grocery stores."
              color="emerald"
            />
            <InfoCard
              icon={Monitor}
              title="4. Subscription Business Model"
              description="Customers pay repeatedly, usually monthly or annually, to access a service, product or membership."
              example="A software platform charges users a monthly fee for continued access to its tools."
              color="violet"
            />
            <InfoCard
              icon={ShoppingBag}
              title="5. E-Commerce Business Model"
              description="Products or services are sold through digital channels such as websites or mobile applications. Fulfilment may be handled by the seller or a partner."
              example="A clothing business receives orders through its website and ships products to customers."
              color="cyan"
            />
            <InfoCard
              icon={Network}
              title="6. Marketplace Business Model"
              description="A platform connects buyers and sellers and may earn commissions, listing fees or service charges from transactions."
              example="An online marketplace connects independent sellers with customers looking for products."
              color="indigo"
            />
            <InfoCard
              icon={BadgePercent}
              title="7. Freemium Business Model"
              description="A basic version is available at no cost, while advanced features, higher limits or premium services require payment."
              example="A productivity application offers basic features free and charges for additional storage or collaboration tools."
              color="rose"
            />
            <InfoCard
              icon={HeartHandshake}
              title="8. Franchise Business Model"
              description="A franchisee operates a business using an established brand, operating system and agreed business methods under a franchise arrangement."
              example="A local operator runs a food outlet using a franchisor's brand and operating standards."
              color="amber"
            />
            <InfoCard
              icon={UserRound}
              title="9. Service-Based Business Model"
              description="The business earns by providing expertise, labour, support or specialised services rather than primarily selling physical goods."
              example="An accounting firm charges clients for bookkeeping, tax preparation and financial support."
              color="blue"
            />
            <InfoCard
              icon={Repeat}
              title="10. Rental Or Leasing Business Model"
              description="Customers pay to use an asset for a defined period instead of purchasing it outright."
              example="A vehicle rental company charges customers for temporary use of cars."
              color="emerald"
            />
            <InfoCard
              icon={Globe}
              title="11. Advertising-Based Business Model"
              description="A business provides content, access or a platform and earns revenue by displaying paid advertisements to an audience."
              example="A content website earns money by displaying advertisements to its visitors."
              color="orange"
            />
            <InfoCard
              icon={Boxes}
              title="12. Direct-To-Consumer (D2C) Model"
              description="A manufacturer or brand sells directly to end customers, often through its own website, store or sales channel."
              example="A skincare brand sells its products through its own online store instead of relying only on retail distributors."
              color="violet"
            />
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-semibold text-slate-900">
              One Business Can Use Multiple Models
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              A clothing brand may manufacture its own products, sell through
              retail shops, operate an e-commerce website and supply wholesale
              orders to other businesses. It is not necessary for a company to
              fit into only one model.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Revenue models */}
        <section className="mt-12" id="revenue-models">
          <SectionHeading
            eyebrow="Where The Money Comes From"
            title="What Are Revenue Models?"
            description="A revenue model explains how a business receives money. It is an important part of a business model, but it does not describe the entire operation."
          />

          <p className="mb-6 max-w-3xl leading-7 text-slate-700">
            For example, an online learning platform may provide courses
            through a website. Its business model includes content creation,
            instructors, technology, customer acquisition and delivery. Its
            revenue model may be subscriptions, individual course payments or
            advertising.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={ShoppingCart}
              title="Direct Sales"
              description="Money is received when customers purchase products or services."
              example="A customer buys a pair of shoes from a store."
              color="blue"
            />
            <InfoCard
              icon={CalendarDays}
              title="Recurring Subscription"
              description="Customers pay at regular intervals for continued access or service."
              example="A customer pays an annual membership fee."
              color="violet"
            />
            <InfoCard
              icon={BadgePercent}
              title="Commission"
              description="The business receives a percentage or fixed amount from transactions it facilitates."
              example="A marketplace earns a fee when a seller completes an order."
              color="emerald"
            />
            <InfoCard
              icon={MegaphoneIcon}
              title="Advertising Revenue"
              description="Advertisers pay to reach the audience of a website, application or media platform."
              example="A website earns from advertisements displayed on its pages."
              color="orange"
            />
            <InfoCard
              icon={Wallet}
              title="Usage-Based Payments"
              description="Customers pay according to how much of a product or service they use."
              example="A cloud service charges based on storage or computing consumption."
              color="cyan"
            />
            <InfoCard
              icon={Package}
              title="Licensing"
              description="A business receives payment for allowing others to use intellectual property, software or other rights under agreed terms."
              example="A company licenses software to another organisation."
              color="indigo"
            />
            <InfoCard
              icon={Truck}
              title="Delivery Or Service Fees"
              description="A business charges separately for fulfilment, delivery, installation or additional services."
              example="A seller charges customers for home delivery."
              color="rose"
            />
            <InfoCard
              icon={Coins}
              title="Freemium Upgrades"
              description="A free offering attracts users, while some users pay for additional features or capacity."
              example="An application charges for premium tools and higher usage limits."
              color="amber"
            />
            <InfoCard
              icon={Building}
              title="Contract Payments"
              description="An organisation earns through agreed projects, service contracts or long-term supply arrangements."
              example="An IT company receives payment under a business support contract."
              color="emerald"
            />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-semibold text-slate-900">
                Revenue Is Not The Same As Profit
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Revenue is the money generated from business activities.
                Profit is what remains after the relevant expenses are deducted.
                A business can have high sales and still lose money if its costs
                are too high.
              </p>
            </div>
            <div className="rounded-xl border border-orange-100 bg-orange-50 p-5">
              <h3 className="font-semibold text-slate-900">
                Multiple Revenue Sources
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                A business may combine product sales, subscriptions,
                advertising and service fees. Diversifying revenue can help,
                but each additional source may also require extra work and
                resources.
              </p>
            </div>
          </div>
        </section>

        {/* Business model components */}
        <section className="mt-12" id="components-of-a-business-model">
          <SectionHeading
            eyebrow="What Holds It Together?"
            title="Important Components Of A Business Model"
            description="A working business model is made up of connected decisions. A weak component can affect the performance of the entire business."
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={Target}
              title="Value Proposition"
              description="The main benefit or solution that makes customers interested in the business."
              example="Affordable meals delivered to busy office workers."
              color="blue"
            />
            <InfoCard
              icon={Users}
              title="Customer Segments"
              description="The specific people, businesses or organisations the business wants to serve."
              example="Students, working professionals, families or companies."
              color="violet"
            />
            <InfoCard
              icon={Network}
              title="Channels"
              description="The ways customers discover, purchase and receive the product or service."
              example="Physical shops, websites, sales teams or delivery partners."
              color="cyan"
            />
            <InfoCard
              icon={HeartHandshake}
              title="Customer Relationships"
              description="How the business attracts customers, supports them and encourages repeat purchases."
              example="Customer support, loyalty programmes and account management."
              color="rose"
            />
            <InfoCard
              icon={CircleDollarSign}
              title="Revenue Streams"
              description="The different ways the business receives money from its activities."
              example="Product sales, subscriptions, commissions or service contracts."
              color="emerald"
            />
            <InfoCard
              icon={Wallet}
              title="Cost Structure"
              description="The major expenses required to create, deliver and maintain the offering."
              example="Rent, salaries, inventory, technology and marketing."
              color="orange"
            />
            <InfoCard
              icon={Settings}
              title="Key Activities"
              description="The important tasks the business must perform to operate successfully."
              example="Manufacturing, delivery, software development or customer service."
              color="indigo"
            />
            <InfoCard
              icon={Building2}
              title="Key Resources"
              description="The assets, people, knowledge, technology and facilities needed to operate."
              example="Equipment, employees, software, brand and working capital."
              color="amber"
            />
            <InfoCard
              icon={Handshake}
              title="Key Partnerships"
              description="External suppliers, distributors, service providers or partners that help the business operate."
              example="A seller working with a logistics company for delivery."
              color="blue"
            />
          </div>
        </section>

        {/* Real-world examples */}
        <section className="mt-12" id="real-world-examples">
          <SectionHeading
            eyebrow="Connect The Concept To Reality"
            title="Real-World Business Model Examples"
            description="Look at familiar business situations to understand how the same basic idea can be organised in different ways."
          />

          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-blue-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                    <Store size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    A Local Grocery Store
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A familiar retail business serving nearby households.
                  </p>
                </div>
                <div className="p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Works
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        The shop buys products from distributors, stores
                        inventory and sells smaller quantities to local
                        customers.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Earns
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        It earns through the difference between selling prices
                        and purchase costs, while managing rent, wages,
                        electricity and stock losses.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Retail", "Direct Sales", "Local Customers"].map((tag) => (
                      <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-violet-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm">
                    <Monitor size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    A Software Platform
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A digital service that users access online.
                  </p>
                </div>
                <div className="p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Works
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        The company develops and maintains software, provides
                        online access and supports users through digital
                        channels.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Earns
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        It may charge subscriptions, offer paid upgrades or
                        provide custom services to business customers.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Digital Service", "Subscription", "Freemium"].map((tag) => (
                      <span key={tag} className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                        {tag}
                      </span>
                    ))}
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
                  <h3 className="text-lg font-semibold text-slate-900">
                    A Furniture Manufacturer
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A business that turns materials into finished products.
                  </p>
                </div>
                <div className="p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Works
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        It purchases materials, uses labour and machinery to
                        produce furniture, and manages storage and distribution.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Earns
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        It sells finished furniture to retailers, offices or
                        individual customers. Production costs and unsold
                        inventory affect its profitability.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Manufacturing", "Wholesale", "Direct Sales"].map((tag) => (
                      <span key={tag} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-[0.35fr_0.65fr]">
                <div className="flex flex-col justify-center bg-orange-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-700 shadow-sm">
                    <Truck size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    A Delivery Platform
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A platform connecting customers with service providers.
                  </p>
                </div>
                <div className="p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Works
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        Customers place orders through an application. The
                        platform coordinates participating businesses and
                        delivery providers.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        How It Earns
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        It may earn commissions, delivery charges or other
                        service fees. It must also manage technology,
                        customer support and delivery reliability.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Marketplace", "Commission", "Digital Platform"].map((tag) => (
                      <span key={tag} className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-semibold text-slate-900">
              What These Examples Teach Us
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              A grocery store, software platform, factory and delivery platform
              all create value differently. Their operating activities,
              customers, costs and payment arrangements are not the same.
              That is why choosing a business model requires understanding the
              actual business rather than copying a popular company's approach.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Costs and risks */}
        <section className="mt-12" id="costs-risks-and-limitations">
          <SectionHeading
            eyebrow="The Reality Behind The Model"
            title="Costs, Risks And Limitations Of Business Models"
            description="A model may look attractive from the outside but become difficult to operate when real expenses, customer behaviour and competition are considered."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard
              icon={Wallet}
              title="High Operating Costs"
              description="Rent, salaries, inventory, delivery, technology and marketing can consume a large part of revenue."
              example="A store may sell many products but struggle because rent and unsold inventory are expensive."
              color="orange"
            />
            <InfoCard
              icon={Users}
              title="Customer Acquisition"
              description="Attracting customers can require advertising, sales teams, promotions and ongoing support."
              example="A subscription service may spend heavily to acquire users who cancel after one month."
              color="blue"
            />
            <InfoCard
              icon={RefreshCw}
              title="Dependence On Repeat Purchases"
              description="Some businesses depend on customers returning regularly. Losing customers can reduce predictable income."
              example="A meal subscription business needs consistent customer satisfaction to retain subscribers."
              color="violet"
            />
            <InfoCard
              icon={Scale}
              title="Competition And Pricing"
              description="Competitors may offer similar products at lower prices, forcing the business to improve value or reduce margins."
              example="An online seller may find it difficult to compete only by offering discounts."
              color="rose"
            />
            <InfoCard
              icon={Truck}
              title="Supply And Delivery Problems"
              description="Late suppliers, damaged products and unreliable delivery can affect customer experience and operating costs."
              example="A business may receive orders but fail to fulfil them on time."
              color="emerald"
            />
            <InfoCard
              icon={ShieldCheck}
              title="Legal And Operational Requirements"
              description="Licences, taxes, consumer protection, data privacy and industry-specific rules may affect how the model operates."
              example="A food business must consider applicable food safety requirements."
              color="indigo"
            />
          </div>

          <div className="mt-6 rounded-xl border border-rose-100 bg-rose-50 p-5">
            <div className="flex items-center gap-2">
              <AlertCircle size={20} className="text-rose-700" />
              <h3 className="font-semibold text-slate-900">
                A Common Business Mistake
              </h3>
            </div>
            <p className="mt-2 leading-7 text-slate-700">
              Seeing a company earn money through subscriptions or online
              advertising does not mean the same approach will work for every
              new business. Existing companies may already have a large
              customer base, brand recognition, technology and financial
              resources. A new business must build those capabilities.
            </p>
          </div>
        </section>

        {/* Choosing a model */}
        <section className="mt-12" id="choosing-a-business-model">
          <SectionHeading
            eyebrow="From Understanding To Decision"
            title="How To Choose The Right Business Model"
            description="The right model depends on the problem you solve, the customers you serve, your resources and the way you can deliver value reliably."
          />

          <div className="space-y-4">
            {[
              {
                number: "01",
                title: "Understand The Customer",
                description:
                  "Identify who needs your product or service, what problem they face and whether they are willing to pay for a solution.",
                icon: Search,
                color: "bg-blue-100 text-blue-700",
              },
              {
                number: "02",
                title: "Decide What Value You Offer",
                description:
                  "Determine whether you are selling a physical product, digital product, service, access, convenience or a combination.",
                icon: Lightbulb,
                color: "bg-violet-100 text-violet-700",
              },
              {
                number: "03",
                title: "Select A Delivery Method",
                description:
                  "Consider a physical shop, direct selling, website, mobile application, distributors, partners or a marketplace.",
                icon: Truck,
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                number: "04",
                title: "Choose How You Will Earn",
                description:
                  "Compare direct sales, subscriptions, commissions, service fees, licensing or other suitable revenue sources.",
                icon: CircleDollarSign,
                color: "bg-orange-100 text-orange-700",
              },
              {
                number: "05",
                title: "Calculate The Costs",
                description:
                  "Estimate production, inventory, technology, marketing, staffing, delivery, maintenance and other operating expenses.",
                icon: Calculator,
                color: "bg-cyan-100 text-cyan-700",
              },
              {
                number: "06",
                title: "Test Before Expanding",
                description:
                  "Start with a manageable version, observe real customer behaviour and improve the model before investing heavily.",
                icon: TrendingUp,
                color: "bg-amber-100 text-amber-700",
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
                      {step.number}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${step.color}`}>
                        <Icon size={16} />
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Questions To Ask Before Selecting A Model
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Who exactly will pay for the product or service?",
                "What makes the offering useful or different?",
                "Can the business deliver consistently?",
                "How much money is needed to start and operate?",
                "Will customers purchase once or repeatedly?",
                "Can revenue cover costs at a realistic sales level?",
                "What happens if demand falls or expenses rise?",
                "Which legal and regulatory requirements apply?",
              ].map((question) => (
                <div key={question} className="flex gap-2 rounded-lg bg-white/80 p-3">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" />
                  <p className="text-sm leading-5 text-slate-700">{question}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practical visualization at the end */}
        <section className="mt-14" id="business-model-visualization">
          <SectionHeading
            eyebrow="Apply What You Have Learned"
            title="A Practical Business Model Decision"
            description="Imagine you want to start a small business selling homemade lunch boxes. How would you decide the way it should operate?"
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <BriefcaseBusiness size={23} />
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    Your Business Scenario
                  </p>
                  <h3 className="text-xl font-semibold">
                    Starting A Homemade Lunch Business
                  </h3>
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-50">
                You can prepare 30 lunch boxes each day. Nearby office workers
                need convenient meals, but you have limited starting capital.
                You must decide how to reach customers and earn enough to
                operate sustainably.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900">
                Build The Model Step By Step
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Users size={19} />
                    <p className="font-semibold">1. Customer</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Office workers who need convenient, reasonably priced
                    lunch during working hours.
                  </p>
                </div>

                <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                  <div className="flex items-center gap-2 text-violet-700">
                    <Package size={19} />
                    <p className="font-semibold">2. Value Offered</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Freshly prepared meals delivered at a predictable time,
                    with a simple menu and convenient ordering.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <Smartphone size={19} />
                    <p className="font-semibold">3. Delivery Channel</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Begin with direct orders through a simple online form or
                    messaging channel and deliver within a limited area.
                  </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                  <div className="flex items-center gap-2 text-orange-700">
                    <CircleDollarSign size={19} />
                    <p className="font-semibold">4. Revenue Method</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Charge per lunch box or offer a prepaid weekly meal plan
                    once regular demand is established.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <h4 className="font-semibold text-slate-900">
                  5. Check Whether The Numbers Work
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Before expanding, estimate ingredient costs, packaging,
                  cooking time, delivery, utilities and any other expenses.
                  Do not assume that every lunch box sold creates profit.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-white p-3">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Money In
                    </p>
                    <p className="mt-1 font-semibold text-emerald-700">
                      Customer Payments
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Money Out
                    </p>
                    <p className="mt-1 font-semibold text-orange-700">
                      Food, Packaging, Delivery
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      What Remains
                    </p>
                    <p className="mt-1 font-semibold text-blue-700">
                      Profit Or Loss
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-blue-700" />
                  <h4 className="font-semibold text-slate-900">
                    What Did You Just Create?
                  </h4>
                </div>
                <p className="mt-2 leading-7 text-slate-700">
                  You have outlined a simple business model: a defined customer
                  group, a useful offer, a delivery method, a payment approach
                  and a way to manage costs. You can test this arrangement on a
                  small scale before deciding whether to invest in a larger
                  kitchen, staff or delivery infrastructure.
                </p>
                <p className="mt-3 font-semibold text-blue-800">
                  That is the practical purpose of a business model: turning a
                  business idea into a system that can be tested, improved and
                  operated.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key takeaways */}
        <section className="mt-12" id="key-takeaways">
          <SectionHeading
            eyebrow="Remember The Essentials"
            title="Key Takeaways About Business Models"
            description="A useful business model is not simply a way to make sales. It is a connected system for creating value and operating sustainably."
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "A business model explains how a business creates, delivers and captures value.",
                "A business idea, business model and business plan are different concepts.",
                "Retail, manufacturing, subscription, marketplace and service models are common examples.",
                "A revenue model describes how the business receives money.",
                "Revenue and profit are not the same thing.",
                "One business can combine several operating and revenue models.",
                "Costs, customer demand, competition and delivery affect sustainability.",
                "A model should be tested against real customer behaviour before major expansion.",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-white p-4">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" />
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