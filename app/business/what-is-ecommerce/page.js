
import Link from "next/link";
import {
    User,CalendarDays,BookOpen,
  ShoppingCart,
  Store,
  Globe,
  Smartphone,
  Package,
  CreditCard,
  Truck,
  ShieldCheck,
  Search,
  ClipboardList,
  Boxes,
  BarChart3,
  Users,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  AlertTriangle,
  Wallet,
  Headphones,
  RefreshCw,
  Building2,
  Laptop,
  Tag,
  MapPin,
  Clock,
  TrendingUp,
  Receipt,
  Warehouse,
  MessageCircle,
  Banknote,
  LockKeyhole,
  CircleHelp,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is E-Commerce? How Online Buying And Selling Works | PriceTag HUB",
  description:
    "Understand what e-commerce is, how online buying and selling works, its business models, payment and delivery process, real-world applications, benefits, risks and practical challenges.",
};

const SectionHeading = ({ eyebrow, title, children, id }) => (
  <div id={id} className="mb-6 scroll-mt-24">
    {eyebrow && (
      <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
      {title}
    </h2>
    {children && (
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
        {children}
      </p>
    )}
  </div>
);

const InfoCard = ({ icon: Icon, title, children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    purple: "bg-purple-100 text-purple-700",
    rose: "bg-rose-100 text-rose-700",
    cyan: "bg-cyan-100 text-cyan-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{children}</p>
    </div>
  );
};

const RealityBox = ({ title, children }) => (
  <div className="my-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
    <div className="flex items-start gap-3">
      <AlertTriangle className="mt-1 shrink-0 text-amber-700" size={21} />
      <div>
        <h3 className="font-bold text-slate-950">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700">{children}</p>
      </div>
    </div>
  </div>
);

const FlowCard = ({ icon: Icon, step, title, description, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    amber: "bg-amber-100 text-amber-700",
    green: "bg-emerald-100 text-emerald-700",
    rose: "bg-rose-100 text-rose-700",
    cyan: "bg-cyan-100 text-cyan-700",
  };

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}>
          <Icon size={22} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Step {step}
          </p>
          <h3 className="font-bold text-slate-950">{title}</h3>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
};

export default function EcommercePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
              <Globe size={16} />
              BUSINESS & COMMERCE
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              What Is{" "}
              <span className="text-blue-700">E-Commerce?</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Buying and selling have moved beyond physical shops. Today,
              customers can discover products, place orders, make payments
              and arrange delivery through websites and mobile applications.
              This is the world of electronic commerce.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Understand how an online business actually operates, what
              happens after a customer clicks Buy Now, and what a business
              must manage to turn online orders into successful transactions.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Online Transactions
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Digital Payments
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Order Fulfilment
              </span>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-blue-200 bg-white p-5 shadow-xl shadow-blue-900/10 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    A Digital Shopping Experience
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-slate-950">
                    From Click To Delivery
                  </h2>
                </div>
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <ShoppingCart size={26} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Smartphone size={23} />
                  </div>
                  <p className="font-bold text-slate-950">Customer</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Browses products online
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50 p-4">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Store size={23} />
                  </div>
                  <p className="font-bold text-slate-950">Online Store</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Displays products and prices
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <CreditCard size={23} />
                  </div>
                  <p className="font-bold text-slate-950">Payment</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Processes the transaction
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Truck size={23} />
                  </div>
                  <p className="font-bold text-slate-950">Delivery</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Moves the order to the buyer
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-center text-sm font-bold text-white">
                <CheckCircle2 size={18} />
                A Connected Online Transaction
              </div>
            </div>

            <div className="absolute -right-3 -top-4 hidden rounded-xl border border-blue-100 bg-white p-3 text-blue-700 shadow-lg sm:block">
              <Globe size={25} />
            </div>
            <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-emerald-100 bg-white p-3 text-emerald-700 shadow-lg sm:block">
              <Package size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND */}
      <section className="hidden border-b border-slate-200 bg-white md:block">
        <div className="mx-auto max-w-6xl px-6 py-9">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              YOUR LEARNING GUIDE
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-950">
              What You Will Understand
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Explore the important parts of e-commerce and how they connect
              in a real business.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {[
              ["#meaning", "Meaning And Basic Concept"],
              ["#how-it-works", "How E-Commerce Works"],
              ["#business-models", "Main Business Models"],
              ["#components", "Essential Business Components"],
              ["#real-world", "Real-World Applications"],
              ["#benefits", "Business Benefits"],
              ["#challenges", "Challenges And Limitations"],
              ["#trust", "Customer Trust And Safety"],
              ["#visualization", "Practical Business Situation"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-sm text-slate-700 transition hover:text-blue-700"
              >
                <ArrowRight size={15} className="shrink-0 text-blue-600" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        {/* MEANING */}
        <section className="mb-16">
          <SectionHeading
            id="meaning"
            eyebrow="01 · UNDERSTANDING THE CONCEPT"
            title="What Does E-Commerce Actually Mean?"
          >
            E-commerce, short for electronic commerce, refers to buying and
            selling goods or services through electronic networks, mainly
            the internet. It allows businesses and customers to conduct
            commercial transactions without requiring both parties to meet
            physically at a shop.
          </SectionHeading>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700">
                  <ShoppingCart size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  A Simple Business Example
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-700">
                Imagine a customer wants to purchase a pair of shoes. Instead
                of visiting a shopping complex, the customer opens an online
                store, checks available designs and sizes, places an order
                and completes payment. The seller receives the order and
                arranges dispatch.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-700">
                The commercial transaction takes place through digital
                systems, even though the physical shoes may still travel
                from a warehouse to the customer's home.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-950">
                What Makes It E-Commerce?
              </h3>
              <div className="mt-4 space-y-4">
                {[
                  [Globe, "Digital interaction", "The buyer and seller interact through an online platform."],
                  [Receipt, "Electronic transaction", "The order and commercial details are recorded digitally."],
                  [CreditCard, "Digital transaction support", "Payment may be completed electronically or through an available payment option."],
                  [Package, "Order fulfilment", "The seller provides the purchased product or service."],
                ].map(([Icon, title, description]) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-blue-700">
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <RealityBox title="Does E-Commerce Always Mean Online Payment?">
            No. An online order can sometimes be paid for through cash on
            delivery or another offline arrangement. The defining feature is
            the electronic commercial interaction and ordering process, not
            necessarily the payment method alone.
          </RealityBox>
        </section>
<AdSlot/>
        {/* HOW IT WORKS */}
        <section className="mb-16">
          <SectionHeading
            id="how-it-works"
            eyebrow="02 · THE TRANSACTION JOURNEY"
            title="How Does E-Commerce Work?"
          >
            An online purchase involves several connected activities.
            A customer sees a product, places an order, and the business
            coordinates payment, stock handling and delivery.
          </SectionHeading>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-blue-700">
                  FOLLOW ONE ONLINE ORDER
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-950">
                  From Product Discovery To Customer
                </h3>
              </div>
              <div className="rounded-xl bg-white p-3 text-blue-700">
                <RefreshCw size={23} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <FlowCard
                step="01"
                icon={Search}
                color="blue"
                title="Product Discovery"
                description="The customer finds a product through a search engine, advertisement, marketplace or online store."
              />
              <FlowCard
                step="02"
                icon={ShoppingCart}
                color="purple"
                title="Order Placement"
                description="The customer selects the product, confirms quantity and address, and submits the order."
              />
              <FlowCard
                step="03"
                icon={CreditCard}
                color="amber"
                title="Payment Processing"
                description="The selected payment method is processed, or a cash-on-delivery order is recorded."
              />
              <FlowCard
                step="04"
                icon={Boxes}
                color="cyan"
                title="Order Verification"
                description="The business checks the order, product availability, customer details and fulfilment requirements."
              />
              <FlowCard
                step="05"
                icon={Warehouse}
                color="rose"
                title="Packing And Dispatch"
                description="The product is picked from available stock, packed and handed over to a delivery partner or fulfilment service."
              />
              <FlowCard
                step="06"
                icon={Truck}
                color="green"
                title="Delivery And Completion"
                description="The order reaches the customer. The business updates its order records and handles any follow-up support."
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <CircleHelp className="mt-1 shrink-0 text-blue-700" size={21} />
                <div>
                  <p className="font-bold text-slate-950">
                    What Happens If Something Goes Wrong?
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    If payment fails, stock is unavailable, the address is
                    incorrect or delivery is delayed, the business must
                    investigate the issue and communicate with the customer.
                    An online order is not automatically a successful sale
                    just because someone clicked the purchase button.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS MODELS */}
        <section className="mb-16">
          <SectionHeading
            id="business-models"
            eyebrow="03 · WHO IS TRANSACTING?"
            title="Main E-Commerce Business Models"
          >
            E-commerce models describe the parties involved in an online
            commercial transaction. The relationship changes depending
            on whether a business sells to a customer, another business
            or an individual.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={Building2} title="B2B" color="blue">
              Business to Business. A manufacturer sells products in bulk
              to a wholesaler or retailer through an online ordering system.
            </InfoCard>
            <InfoCard icon={Users} title="B2C" color="purple">
              Business to Consumer. An online clothing store sells directly
              to an individual customer.
            </InfoCard>
            <InfoCard icon={User} title="C2C" color="green">
              Consumer to Consumer. One individual sells a used product
              to another through an online marketplace.
            </InfoCard>
            <InfoCard icon={Laptop} title="C2B" color="amber">
              Consumer to Business. An individual provides a service,
              design or other commercial value to a business.
            </InfoCard>
          </div>

          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold text-slate-950">
                  Explore All Types Of E-Commerce
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Learn about these and other e-commerce models, their
                  differences and practical business examples in detail.
                </p>
              </div>
              <Link
                href="/business/types-of-ecommerce"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Explore E-Commerce Types
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* COMPONENTS */}
        <section className="mb-16">
          <SectionHeading
            id="components"
            eyebrow="04 · WHAT A BUSINESS NEEDS"
            title="Essential Components Of An E-Commerce Business"
          >
            An online business is more than a website with product pictures.
            It needs a connected set of systems and people to manage the
            customer's journey and the business operations behind it.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Store} title="Online Storefront" color="blue">
              The website or application where customers view products,
              compare options, check prices and place orders.
            </InfoCard>
            <InfoCard icon={Package} title="Product Catalogue" color="purple">
              Product names, descriptions, images, prices, variants and
              availability information that help customers make a choice.
            </InfoCard>
            <InfoCard icon={ShoppingCart} title="Shopping Cart And Checkout" color="amber">
              The system that records selected products, calculates the
              order amount and collects delivery details.
            </InfoCard>
            <InfoCard icon={CreditCard} title="Payment System" color="green">
              Payment gateways and other payment arrangements help
              businesses receive and process customer payments.
            </InfoCard>
            <InfoCard icon={Warehouse} title="Inventory Management" color="cyan">
              Stock records help the business know what is available,
              what needs replenishment and where products are stored.
            </InfoCard>
            <InfoCard icon={Truck} title="Delivery And Fulfilment" color="rose">
              Packaging, dispatch, transportation, tracking and delivery
              bring the purchased product to the customer.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Security And Privacy" color="green">
              Secure systems and responsible data handling help protect
              customer accounts, payment information and personal details.
            </InfoCard>
            <InfoCard icon={Headphones} title="Customer Support" color="blue">
              Support teams handle product questions, order problems,
              complaints, returns and refund requests.
            </InfoCard>
            <InfoCard icon={BarChart3} title="Business Analytics" color="purple">
              Sales, order and customer information helps managers
              understand performance and identify operational problems.
            </InfoCard>
          </div>

          <RealityBox title="A Good Website Cannot Fix Poor Operations">
            A business may have an attractive website and receive many orders,
            but it can still disappoint customers if stock records are
            inaccurate, packing is delayed or support is unresponsive.
            The systems behind the storefront matter just as much as
            the shopping experience customers see.
          </RealityBox>
        </section>
<AdSlot />
        {/* REAL WORLD */}
        <section className="mb-16">
          <SectionHeading
            id="real-world"
            eyebrow="05 · BEYOND THE DEFINITION"
            title="Where Can You See E-Commerce In Real Life?"
          >
            E-commerce is used in many industries. The product or service
            changes, but the underlying idea remains the same: commercial
            activities are conducted through digital channels.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <ShoppingCart size={23} />
                </div>
                <h3 className="font-bold text-slate-950">
                  Physical Products
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                A customer orders groceries, furniture, clothing or
                electronics online. The seller manages stock, packing
                and physical delivery.
              </p>
              <p className="mt-3 text-sm font-bold text-blue-700">
                Example: Ordering a refrigerator from an online retailer.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                  <Laptop size={23} />
                </div>
                <h3 className="font-bold text-slate-950">
                  Digital Products
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                A customer purchases an e-book, software licence, online
                course or downloadable design. Delivery can happen
                electronically.
              </p>
              <p className="mt-3 text-sm font-bold text-purple-700">
                Example: Purchasing and downloading an e-book.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                  <CalendarDays size={23} />
                </div>
                <h3 className="font-bold text-slate-950">
                  Online Services
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Customers book appointments, purchase subscriptions,
                reserve services or pay for professional assistance
                through online platforms.
              </p>
              <p className="mt-3 text-sm font-bold text-emerald-700">
                Example: Booking an online consultation.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                  <Building2 size={23} />
                </div>
                <h3 className="font-bold text-slate-950">
                  Business Procurement
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                A company orders raw materials, office supplies or
                equipment from another business through an online
                purchasing portal.
              </p>
              <p className="mt-3 text-sm font-bold text-amber-700">
                Example: A restaurant ordering packaging supplies online.
              </p>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mb-16">
          <SectionHeading
            id="benefits"
            eyebrow="06 · BUSINESS OPPORTUNITIES"
            title="How Can E-Commerce Benefit A Business?"
          >
            Online commerce can create opportunities that may be difficult
            for a small physical-only business to access. However, the
            actual benefit depends on its products, customers, costs
            and operational capabilities.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Globe} title="Wider Market Reach" color="blue">
              A business can make its products discoverable to customers
              outside its immediate neighbourhood, subject to delivery
              coverage and local requirements.
            </InfoCard>
            <InfoCard icon={Clock} title="Convenient Shopping" color="purple">
              Customers can browse and place orders without visiting
              a physical store during its opening hours.
            </InfoCard>
            <InfoCard icon={BarChart3} title="Measurable Performance" color="green">
              Online systems can record visits, orders, conversion rates,
              customer behaviour and product performance.
            </InfoCard>
            <InfoCard icon={Users} title="Customer Insights" color="amber">
              Order patterns and customer feedback can help a business
              understand preferences and improve its offerings.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Process Automation" color="cyan">
              Order confirmations, payment updates and delivery
              notifications can be automated to reduce repetitive work.
            </InfoCard>
            <InfoCard icon={Building2} title="Flexible Business Models" color="rose">
              Businesses can sell directly, use marketplaces, offer
              subscriptions or combine online and physical operations.
            </InfoCard>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="mb-16">
          <SectionHeading
            id="challenges"
            eyebrow="07 · THE BUSINESS REALITY"
            title="Challenges And Limitations Of E-Commerce"
          >
            Selling online creates opportunities, but it also introduces
            operational and commercial problems. A business must plan
            for these before depending heavily on online sales.
          </SectionHeading>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid gap-0 md:grid-cols-2">
              {[
                {
                  icon: Tag,
                  title: "Strong Price Competition",
                  issue: "Customers can compare prices across several sellers within minutes.",
                  response: "Compete through product quality, reliable service, useful information and customer experience rather than price alone.",
                },
                {
                  icon: Truck,
                  title: "Delivery Costs And Delays",
                  issue: "Transportation, packaging and failed deliveries can reduce profit and customer satisfaction.",
                  response: "Set realistic delivery promises, monitor shipping performance and calculate the full fulfilment cost.",
                },
                {
                  icon: Boxes,
                  title: "Inventory Problems",
                  issue: "A product may appear available online even though the actual stock has run out.",
                  response: "Keep stock records updated and coordinate online orders with warehouse or store inventory.",
                },
                {
                  icon: ShieldCheck,
                  title: "Fraud And Security Risks",
                  issue: "Fake orders, phishing, account misuse and payment disputes can affect customers and sellers.",
                  response: "Use trusted payment providers, secure accounts, verify suspicious orders and protect customer information.",
                },
                {
                  icon: MessageCircle,
                  title: "Customer Trust",
                  issue: "Customers cannot physically inspect a product before purchasing it online.",
                  response: "Provide accurate images, clear specifications, transparent policies and responsive support.",
                },
                {
                  icon: Wallet,
                  title: "Operating Expenses",
                  issue: "Advertising, platform charges, payment fees, returns and technology costs can reduce margins.",
                  response: "Track costs per order and measure actual profit instead of judging performance only by sales revenue.",
                },
              ].map(({ icon: Icon, title, issue, response }, index) => (
                <div
                  key={title}
                  className={`p-5 sm:p-6 ${index % 2 === 0 ? "bg-slate-50" : "bg-white"} ${index < 4 ? "border-b border-slate-200" : ""} ${index % 2 === 0 ? "md:border-r md:border-slate-200" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700">
                      <Icon size={21} />
                    </div>
                    <h3 className="font-bold text-slate-950">{title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    <span className="font-bold text-slate-800">The challenge: </span>
                    {issue}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    <span className="font-bold text-emerald-700">Business response: </span>
                    {response}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <RealityBox title="More Orders Do Not Always Mean More Profit">
            Suppose an online store receives 500 orders in a month. Its
            revenue may look impressive, but advertising, shipping,
            payment charges, packaging, returns and product costs must
            also be considered. A business should evaluate its actual
            contribution and profit per order before increasing sales
            at any cost.
          </RealityBox>
        </section>

        {/* TRUST */}
        <section className="mb-16">
          <SectionHeading
            id="trust"
            eyebrow="08 · THE CUSTOMER'S PERSPECTIVE"
            title="Why Trust Matters In E-Commerce"
          >
            Online customers often make purchasing decisions without
            meeting the seller or physically examining the product.
            Trust therefore influences whether they place an order,
            complete payment and return for another purchase.
          </SectionHeading>

          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white">
              <div className="mb-5 inline-flex rounded-xl bg-white/15 p-3 text-blue-100">
                <ShieldCheck size={30} />
              </div>
              <h3 className="text-2xl font-bold">
                Trust Is Part Of The Shopping Experience
              </h3>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                A customer may leave a website if the business appears
                unreliable, even when the product and price are attractive.
                Clear information and dependable service help reduce
                uncertainty.
              </p>
            </div>

            <div className="space-y-3">
              {[
                [LockKeyhole, "Secure Checkout", "Use secure payment processes and protect sensitive customer information."],
                [ClipboardList, "Clear Product Details", "Show accurate specifications, sizes, images, prices and availability."],
                [Receipt, "Transparent Policies", "Explain delivery charges, cancellation, returns and refund conditions."],
                [Headphones, "Responsive Support", "Make it possible for customers to get help when orders or products create problems."],
              ].map(([Icon, title, description]) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
<AdSlot />
        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="scroll-mt-24">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              PUTTING IT INTO PRACTICE
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Imagine You Are Running A Small Online Store
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              You sell home appliances through your website. One morning,
              a customer places an order for a mixer. But the warehouse,
              payment system and delivery process do not always work
              perfectly together. Your job is to coordinate the entire order.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white sm:p-8">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest text-blue-300">
                  YOUR ONLINE BUSINESS
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  One Customer Order. Several Business Decisions.
                </h3>
              </div>
              <div className="rounded-xl bg-white/10 p-3 text-blue-200">
                <Store size={27} />
              </div>
            </div>

            {/* CUSTOMER ORDER */}
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-400/15 p-3 text-blue-300">
                    <ShoppingCart size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                      New Online Order
                    </p>
                    <h4 className="mt-1 font-bold text-white">
                      Customer Orders A Mixer
                    </h4>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                  Order Received
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                The customer selects a mixer on your website, enters the
                delivery address and submits the order.
              </p>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown className="text-blue-300" size={24} />
            </div>

            {/* BUSINESS ACTIONS */}
            <div className="space-y-3">
              <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-amber-300/15 p-3 text-amber-300">
                    <Warehouse size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Situation 01 · Stock Is Unavailable
                    </p>
                    <h4 className="mt-1 font-bold text-white">
                      The Website Shows Stock, But The Godown Has None
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-blue-100">
                      You check the inventory records, confirm the shortage
                      and contact the purchasing team to arrange
                      replenishment. You also update product availability
                      to prevent further incorrect orders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-purple-300/20 bg-purple-400/10 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-purple-300/15 p-3 text-purple-300">
                    <CreditCard size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-300">
                      Situation 02 · Payment Failed
                    </p>
                    <h4 className="mt-1 font-bold text-white">
                      The Customer's Payment Is Not Confirmed
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-blue-100">
                      You check the payment status with the payment
                      provider before treating the order as paid.
                      If the transaction failed, you inform the customer
                      and provide a safe way to retry.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-cyan-300/15 p-3 text-cyan-300">
                    <Truck size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Situation 03 · Delivery Delay
                    </p>
                    <h4 className="mt-1 font-bold text-white">
                      The Courier Has Not Delivered The Order
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-blue-100">
                      You check the tracking information, contact the
                      delivery partner if necessary and update the
                      customer about the revised delivery status.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown className="text-blue-300" size={24} />
            </div>

            {/* RESULT */}
            <div className="rounded-2xl border border-emerald-300/30 bg-emerald-400/15 p-5 text-center">
              <CheckCircle2
                className="mx-auto mb-3 text-emerald-300"
                size={29}
              />
              <h4 className="font-bold text-white">
                A Better Managed Customer Experience
              </h4>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                You coordinate stock, payment verification and delivery
                instead of treating the website as the entire business.
                The customer receives accurate information and the order
                is managed responsibly.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl bg-white/5 p-4">
              <BarChart3 className="mt-1 shrink-0 text-blue-300" size={21} />
              <p className="text-sm leading-6 text-blue-100">
                <span className="font-bold text-white">
                  The practical lesson:
                </span>{" "}
                E-commerce is not simply putting products on a website.
                It is the coordination of digital transactions and the
                business operations required to fulfil customer orders.
              </p>
            </div>
          </div>
        </section>

        {/* RELATED TOPIC */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <BookOpen size={23} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Continue Learning
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Want to understand how different parties participate in
                online commerce? Explore the dedicated guide to the types
                of e-commerce.
              </p>
              <Link
                href="/business/types-of-ecommerce"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Types Of E-Commerce
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
