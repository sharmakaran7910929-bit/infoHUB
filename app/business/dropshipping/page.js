
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Boxes,
  Calculator,
  CheckCircle2,
  CircleAlert,
  Clock,
  CreditCard,
  Headphones,
  Package,
  PackageCheck,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  Truck,
  UserRound,
  Wallet,
  XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "What Is Dropshipping? How It Works, Costs, Risks & Examples | PriceTag HUB",
  description:
    "Understand how dropshipping works, how sellers earn money without holding inventory, real-world examples, profit calculations, supplier responsibilities, hidden costs, and common risks.",
};

const learningTopics = [
  { id: "meaning", label: "What Dropshipping Means" },
  { id: "process", label: "How The Order Process Works" },
  { id: "models", label: "Different Dropshipping Models" },
  { id: "example", label: "A Realistic Business Example" },
  { id: "profit", label: "Costs, Revenue And Profit" },
  { id: "responsibilities", label: "Seller And Supplier Responsibilities" },
  { id: "risks", label: "Risks And Practical Limitations" },
  { id: "start", label: "How To Evaluate An Opportunity" },
];

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
      {children && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {children}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    orange: "border-orange-200 bg-orange-50 text-orange-700",
    purple: "border-purple-200 bg-purple-50 text-purple-700",
    rose: "border-rose-200 bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function StepCard({ number, icon: Icon, title, children, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
    green: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Step {number}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{children}</p>
        </div>
      </div>
    </div>
  );
}

function ModelCard({ icon: Icon, title, description, example, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
    green: "bg-emerald-100 text-emerald-700",
    rose: "bg-rose-100 text-rose-700",
    cyan: "bg-cyan-100 text-cyan-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
          Example
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-700">{example}</p>
      </div>
    </div>
  );
}

export default function DropshippingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-800">
              <ShoppingBag size={16} />
              Business Models & E-Commerce
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Dropshipping:
              <span className="block text-blue-700">
                How It Works, Costs
              </span>
              <span className="block">And Real Business Examples</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Can you sell products online without storing them yourself?
              Dropshipping makes this possible by allowing a supplier to
              dispatch products directly to your customers. Understand the
              complete business model, where the money goes, what the seller
              actually does, and why a sale does not always mean a profit.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-blue-200 bg-white px-3 py-2 text-slate-700">
                <strong>Focus:</strong> Order Fulfilment
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-3 py-2 text-slate-700">
                <strong>Level:</strong> Beginner Friendly
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-3 py-2 text-slate-700">
                <strong>Includes:</strong> Profit & Risk
              </span>
            </div>
          </div>

          {/* Hero diagram */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-xl shadow-blue-900/5 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-bold text-slate-800">
                  The Basic Dropshipping Model
                </p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  No Seller Inventory
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <UserRound size={25} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">Customer</p>
                    <p className="text-xs text-slate-500">
                      Places an online order
                    </p>
                  </div>
                  <ShoppingCart className="text-blue-700" size={21} />
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                    <ArrowDown size={16} />
                    Order details
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-purple-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Store size={25} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">Online Seller</p>
                    <p className="text-xs text-slate-500">
                      Manages sale and customer
                    </p>
                  </div>
                  <ArrowLeftRight className="text-purple-700" size={21} />
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-700">
                    <ArrowDown size={16} />
                    Purchase request
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-orange-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Boxes size={25} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">Supplier</p>
                    <p className="text-xs text-slate-500">
                      Packs and dispatches product
                    </p>
                  </div>
                  <Truck className="text-orange-700" size={21} />
                </div>

                <div className="rounded-xl border border-dashed border-emerald-300 bg-emerald-50 p-3 text-center">
                  <p className="text-sm font-bold text-emerald-800">
                    Supplier Ships Directly To Customer
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    The seller coordinates the sale; the supplier fulfils it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning guide: hidden on small screens */}
      <section className="hidden border-b border-slate-200 bg-white md:block">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-950">
              What You Will Understand
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Use this guide to jump directly to any part of the topic.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>
                <span className="font-bold">{topic.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

 <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
  <div className="mx-auto w-full max-w-4xl space-y-16">

          {/* Meaning */}
          <section id="meaning" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Understanding The Concept"
              title="What Is Dropshipping?"
            >
              Dropshipping is an e-commerce fulfilment model in which an online
              seller accepts customer orders but does not keep the products in
              their own inventory. Instead, the seller purchases the product
              from a supplier, who ships it directly to the customer.
            </SectionHeading>

            <p className="leading-8 text-slate-600">
              In a conventional retail business, a shop generally buys stock
              before selling it. The retailer stores the products, manages
              inventory and arranges delivery. In dropshipping, the seller
              does not normally purchase and store each product in advance.
              The supplier holds the stock and fulfils orders when they arrive.
            </p>

            <div className="my-7 grid gap-4 md:grid-cols-2">
              <InfoCard icon={WarehouseIcon} title="Traditional Retail" color="orange">
                A retailer purchases products, stores them, lists them for
                sale, and manages the dispatch process after receiving an
                order.
              </InfoCard>
              <InfoCard icon={Truck} title="Dropshipping" color="blue">
                A seller lists products for sale, receives an order, and
                arranges for a supplier to ship the product directly to the
                customer.
              </InfoCard>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-blue-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    The Important Distinction
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Dropshipping removes the need for the seller to physically
                    hold the stock in the usual arrangement. It does not remove
                    the seller's responsibility for the customer experience,
                    accurate product information, order management, refunds,
                    or resolving complaints.
                  </p>
                </div>
              </div>
            </div>
          </section>
<AdSlot />
          {/* Process */}
          <section id="process" className="scroll-mt-24">
            <SectionHeading
              eyebrow="From Click To Delivery"
              title="How Does The Dropshipping Process Work?"
            >
              The customer usually interacts with the online seller, while the
              supplier handles the physical product. The two sides must
              coordinate properly for the order to reach the customer.
            </SectionHeading>

            <div className="grid gap-4 sm:grid-cols-2">
              <StepCard
                number="01"
                icon={ShoppingBag}
                title="Product Is Listed"
                color="blue"
              >
                The seller selects products from a supplier and displays them
                on an online store or marketplace with a selling price,
                description and delivery information.
              </StepCard>

              <StepCard
                number="02"
                icon={CreditCard}
                title="Customer Places An Order"
                color="purple"
              >
                A customer chooses a product and pays through the seller's
                checkout process. The seller receives the order details.
              </StepCard>

              <StepCard
                number="03"
                icon={Wallet}
                title="Seller Orders From Supplier"
                color="orange"
              >
                The seller sends the order details to the supplier and pays
                the agreed product and fulfilment cost, according to their
                arrangement.
              </StepCard>

              <StepCard
                number="04"
                icon={PackageCheck}
                title="Supplier Packs And Dispatches"
                color="green"
              >
                The supplier prepares the product and sends it to the
                customer's delivery address. Tracking information should be
                shared with the seller.
              </StepCard>

              <StepCard
                number="05"
                icon={Truck}
                title="Customer Receives The Product"
                color="blue"
              >
                The parcel reaches the customer. Delivery quality and timing
                depend heavily on the supplier and shipping arrangement.
              </StepCard>

              <StepCard
                number="06"
                icon={Headphones}
                title="Seller Handles The Experience"
                color="purple"
              >
                The seller communicates with the customer, handles questions,
                and coordinates returns, refunds or replacements when
                required.
              </StepCard>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-900">
                Follow The Money And The Product
              </h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-white p-4">
                  <p className="mb-3 text-sm font-bold text-blue-800">
                    Money Movement
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="rounded-lg bg-blue-100 px-3 py-2 font-bold text-blue-800">
                      Customer
                    </span>
                    <ArrowRight size={17} className="text-slate-400" />
                    <span className="rounded-lg bg-purple-100 px-3 py-2 font-bold text-purple-800">
                      Seller
                    </span>
                    <ArrowRight size={17} className="text-slate-400" />
                    <span className="rounded-lg bg-orange-100 px-3 py-2 font-bold text-orange-800">
                      Supplier
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    The seller receives the customer's payment and pays the
                    supplier and other applicable costs.
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4">
                  <p className="mb-3 text-sm font-bold text-emerald-800">
                    Product Movement
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="rounded-lg bg-orange-100 px-3 py-2 font-bold text-orange-800">
                      Supplier
                    </span>
                    <ArrowRight size={17} className="text-slate-400" />
                    <span className="rounded-lg bg-blue-100 px-3 py-2 font-bold text-blue-800">
                      Customer
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    The product normally travels directly from the supplier to
                    the customer, rather than through the seller's storage.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Models */}
          <section id="models" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Business Approaches"
              title="Different Dropshipping Models"
            >
              Sellers can organise their stores around different product
              categories and customer groups. These are practical approaches
              to operating a dropshipping store, rather than completely
              separate fulfilment systems.
            </SectionHeading>

            <div className="grid gap-4 sm:grid-cols-2">
              <ModelCard
                icon={ShoppingBag}
                title="General Store"
                color="blue"
                description="A store that offers products from several unrelated categories. It can test different product ideas, but building a clear brand identity may be harder."
                example="One online store lists kitchen accessories, phone stands, home organisers and fitness accessories."
              />
              <ModelCard
                icon={Search}
                title="Niche Store"
                color="purple"
                description="A store focused on a particular interest, customer group or product category. Its marketing can speak more directly to a defined audience."
                example="A store focuses on home gardening products such as planters, watering accessories and small gardening tools."
              />
              <ModelCard
                icon={Package}
                title="Single-Product Store"
                color="orange"
                description="A store built mainly around one product or a closely related product range. The seller concentrates the product page, advertising and customer education around that offer."
                example="A store promotes one adjustable laptop stand with different colour options."
              />
              <ModelCard
                icon={RefreshCw}
                title="Print-On-Demand"
                color="green"
                description="A customer orders a customised design, and a production partner prints it on a product and ships it. Items are generally produced after an order rather than stocked in advance."
                example="A customer orders a T-shirt with a selected design; the printing partner produces and dispatches it."
              />
              <ModelCard
                icon={Truck}
                title="Domestic Supplier"
                color="cyan"
                description="The seller works with suppliers located in the same country or market as the customers. This can make communication and delivery coordination easier, although performance still depends on the supplier."
                example="An Indian online seller works with an Indian wholesaler who dispatches home accessories to customers across the country."
              />
              <ModelCard
                icon={Boxes}
                title="International Supplier"
                color="rose"
                description="The seller sources products from suppliers in another country. Product selection may be wider, but customs, duties, delivery times and cross-border returns need careful evaluation."
                example="A seller targets customers in one country while sourcing selected products from a supplier located abroad."
              />
            </div>

            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <div className="flex gap-3">
                <CircleAlert className="mt-1 shrink-0 text-orange-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Do Not Confuse A Store Type With A Fulfilment Model
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    A niche store describes what the seller focuses on. Print-on-demand
                    describes a production and fulfilment arrangement. A marketplace
                    describes a platform where buyers and sellers meet. These terms
                    describe different parts of an e-commerce business and are not
                    interchangeable.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Example */}
          <section id="example" className="scroll-mt-24">
            <SectionHeading
              eyebrow="A Practical Business Situation"
              title="A Realistic Dropshipping Example"
            >
              Imagine that a person starts an online store selling desk
              accessories. Instead of buying 100 laptop stands and storing
              them at home, the seller partners with a wholesaler who already
              has the products.
            </SectionHeading>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-5 text-white sm:p-7">
                <p className="text-sm font-bold text-blue-100">
                  Example: An Online Laptop Stand Store
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  One Order, Two Businesses
                </h3>
                <p className="mt-2 text-sm leading-6 text-blue-50">
                  The store owner manages the sale. The wholesaler manages
                  the physical dispatch.
                </p>
              </div>

              <div className="grid gap-0 md:grid-cols-2">
                <div className="border-b border-slate-200 p-5 md:border-b-0 md:border-r">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <Store size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">The Seller</p>
                      <p className="text-xs text-slate-500">
                        Online store owner
                      </p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Creates the product listing.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Attracts customers through marketing.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Receives the customer's order.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Pays the supplier and tracks delivery.
                    </li>
                  </ul>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                      <Boxes size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">The Supplier</p>
                      <p className="text-xs text-slate-500">
                        Product wholesaler
                      </p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Keeps the laptop stands in stock.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Receives the seller's order details.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Packs the ordered product.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      Dispatches it to the customer's address.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
                  <div className="rounded-xl bg-blue-100 px-4 py-3 text-sm font-bold text-blue-800">
                    Customer orders from the store
                  </div>
                  <ArrowRight className="hidden text-slate-400 sm:block" />
                  <ArrowDown className="text-slate-400 sm:hidden" />
                  <div className="rounded-xl bg-orange-100 px-4 py-3 text-sm font-bold text-orange-800">
                    Supplier dispatches the stand
                  </div>
                  <ArrowRight className="hidden text-slate-400 sm:block" />
                  <ArrowDown className="text-slate-400 sm:hidden" />
                  <div className="rounded-xl bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-800">
                    Customer receives it
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 leading-8 text-slate-600">
              Notice what the seller has actually done: selected a product,
              built a sales channel, attracted a customer, coordinated the
              supplier and managed the order. The seller has not avoided
              running a business. The seller has changed how inventory and
              delivery are handled.
            </p>
          </section>
<AdSlot />
          {/* Profit */}
          <section id="profit" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Follow The Numbers"
              title="How Does A Dropshipping Business Make Money?"
            >
              The seller earns money when the amount collected from the
              customer is greater than the combined cost of sourcing,
              fulfilment, selling and operating the business.
            </SectionHeading>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Calculator size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950">
                    Illustrative Order Calculation
                  </h3>
                  <p className="text-sm text-slate-500">
                    Example figures only, not typical or guaranteed margins
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-blue-50 p-4">
                  <span className="text-sm font-bold text-slate-700">
                    Customer pays
                  </span>
                  <span className="text-lg font-bold text-blue-800">
                    ₹1,500
                  </span>
                </div>

                <div className="space-y-3 px-2 py-2">
                  {[
                    ["Supplier product cost", "₹800"],
                    ["Shipping and fulfilment", "₹100"],
                    ["Advertising cost per order", "₹200"],
                    ["Payment and platform costs", "₹50"],
                    ["Returns and other cost allowance", "₹100"],
                  ].map(([label, amount]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-slate-600">{label}</span>
                      <span className="font-bold text-slate-800">{amount}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-xl bg-rose-50 p-4">
                  <span className="text-sm font-bold text-rose-800">
                    Total estimated costs
                  </span>
                  <span className="text-lg font-bold text-rose-800">
                    ₹1,250
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                  <div>
                    <p className="text-sm font-bold text-emerald-800">
                      Estimated contribution
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">
                      Before any remaining overheads and applicable taxes
                    </p>
                  </div>
                  <span className="text-2xl font-bold text-emerald-800">
                    ₹250
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                Although the customer paid ₹1,500, the seller does not keep
                the full amount. After the listed costs, only ₹250 remains
                in this illustration. Actual profit can be lower or even
                negative if advertising becomes more expensive, orders are
                returned, or supplier charges increase.
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <InfoCard icon={Banknote} title="Revenue Is Not Profit" color="green">
                Revenue is the money received from sales. Profit is what
                remains after the relevant costs and expenses are deducted.
                A store with many orders can still lose money.
              </InfoCard>
              <InfoCard icon={Calculator} title="Calculate Before Advertising" color="orange">
                Estimate product cost, shipping, marketing, platform fees,
                payment charges, refunds and other expenses before deciding
                how much you can afford to spend to acquire a customer.
              </InfoCard>
            </div>
          </section>

          {/* Responsibilities */}
          <section id="responsibilities" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Who Controls What?"
              title="Seller Responsibilities Vs Supplier Responsibilities"
            >
              The supplier handles the physical fulfilment in a typical
              arrangement, but the seller remains the business the customer
              chose to buy from. This distinction matters when something goes
              wrong.
            </SectionHeading>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid grid-cols-2 bg-slate-900 text-white">
                <div className="p-4">
                  <p className="font-bold">Seller</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Customer-facing business
                  </p>
                </div>
                <div className="border-l border-slate-700 p-4">
                  <p className="font-bold">Supplier</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Product and fulfilment partner
                  </p>
                </div>
              </div>

              {[
                ["Store and product listings", "Product availability and stock"],
                ["Pricing and marketing", "Picking and packing products"],
                ["Order coordination", "Dispatch and shipping handover"],
                ["Customer communication", "Providing tracking information"],
                ["Refund and complaint coordination", "Handling agreed supplier returns"],
                ["Legal and consumer obligations", "Product quality and accurate fulfilment"],
              ].map(([seller, supplier], index) => (
                <div
                  key={seller}
                  className={`grid grid-cols-2 text-sm ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50"
                  }`}
                >
                  <div className="p-4 leading-6 text-slate-700">{seller}</div>
                  <div className="border-l border-slate-200 p-4 leading-6 text-slate-700">
                    {supplier}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex gap-3">
                <ShieldCheck size={22} className="mt-1 shrink-0 text-blue-700" />
                <div>
                  <h3 className="font-bold text-slate-900">
                    A Supplier Agreement Matters
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Before accepting orders, sellers should clarify stock
                    updates, dispatch timelines, packaging, tracking,
                    defective products, return conditions, refunds and
                    responsibility for shipping errors. A verbal promise is
                    not a substitute for clear, documented terms.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Risks */}
          <section id="risks" className="scroll-mt-24">
            <SectionHeading
              eyebrow="The Reality Behind The Model"
              title="Risks And Practical Limitations Of Dropshipping"
            >
              Not holding inventory can reduce one type of business expense,
              but it also means the seller depends on another business for
              stock and fulfilment. These dependencies can directly affect
              customer trust and profitability.
            </SectionHeading>

            <div className="space-y-4">
              <div className="rounded-2xl border border-rose-200 bg-white p-5">
                <div className="flex gap-3">
                  <Boxes className="mt-1 shrink-0 text-rose-700" size={22} />
                  <div>
                    <h3 className="font-bold text-slate-950">
                      1. Supplier Stock Can Run Out
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      A product may still appear available in the seller's
                      store even after the supplier has sold the remaining
                      stock. The seller may then need to cancel the order,
                      offer an alternative or arrange a refund.
                    </p>
                    <p className="mt-2 text-sm font-bold text-rose-700">
                      Practical response: Get regular stock updates and
                      avoid relying on outdated inventory information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-orange-200 bg-white p-5">
                <div className="flex gap-3">
                  <Clock className="mt-1 shrink-0 text-orange-700" size={22} />
                  <div>
                    <h3 className="font-bold text-slate-950">
                      2. Delivery Can Be Delayed
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      The seller may not control warehouse processing,
                      courier collection, customs clearance or last-mile
                      delivery. International sourcing can introduce
                      additional uncertainty.
                    </p>
                    <p className="mt-2 text-sm font-bold text-orange-700">
                      Practical response: Check actual delivery performance
                      and communicate realistic delivery estimates.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-purple-200 bg-white p-5">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-1 shrink-0 text-purple-700" size={22} />
                  <div>
                    <h3 className="font-bold text-slate-950">
                      3. Product Quality May Be Inconsistent
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Product photographs can look impressive while the
                      delivered item has different materials, dimensions,
                      finishing or packaging. The seller may never see the
                      individual parcel before the customer receives it.
                    </p>
                    <p className="mt-2 text-sm font-bold text-purple-700">
                      Practical response: Order and inspect samples before
                      promoting a product at scale.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-white p-5">
                <div className="flex gap-3">
                  <Wallet className="mt-1 shrink-0 text-blue-700" size={22} />
                  <div>
                    <h3 className="font-bold text-slate-950">
                      4. Advertising Can Consume The Margin
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      A seller may spend heavily to attract customers. If
                      advertising costs rise or too few visitors purchase,
                      the store can lose money even when the product itself
                      has a reasonable markup.
                    </p>
                    <p className="mt-2 text-sm font-bold text-blue-700">
                      Practical response: Track the actual cost of acquiring
                      each completed, non-refunded order.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-white p-5">
                <div className="flex gap-3">
                  <RefreshCw className="mt-1 shrink-0 text-emerald-700" size={22} />
                  <div>
                    <h3 className="font-bold text-slate-950">
                      5. Returns And Refunds Can Be Difficult
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      A customer may return a damaged, unsuitable or
                      incorrectly described product. The seller must still
                      resolve the customer's issue, even when the supplier
                      controls the return address or inspection process.
                    </p>
                    <p className="mt-2 text-sm font-bold text-emerald-700">
                      Practical response: Understand the return process
                      before listing the product.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-300 bg-slate-100 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-950">
                The Reality: Low Inventory Does Not Mean Low Responsibility
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Dropshipping can reduce the need to purchase stock in advance,
                but it does not automatically eliminate the need for working
                capital. Sellers may need money for advertising, supplier
                payments, refunds, platform charges and delayed payment
                settlements. They also need to maintain customer trust when
                the supplier makes a mistake.
              </p>
            </div>
          </section>

          {/* Evaluation */}
          <section id="start" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Before Starting"
              title="How To Evaluate A Dropshipping Opportunity"
            >
              Instead of choosing a product simply because it is trending,
              examine whether you can source it reliably, sell it at a
              sustainable price and provide a satisfactory customer
              experience.
            </SectionHeading>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Search} title="Research Real Demand" color="blue">
                Look for a clear customer need. Understand competing products,
                the intended audience and whether buyers have a reason to
                choose your offer.
              </InfoCard>
              <InfoCard icon={BadgeCheck} title="Verify The Supplier" color="green">
                Check business details, product samples, stock reliability,
                dispatch practices, communication and documented return
                conditions.
              </InfoCard>
              <InfoCard icon={Calculator} title="Calculate All Costs" color="orange">
                Include sourcing, delivery, marketing, payment processing,
                platform fees, refunds and operating expenses. Do not use
                the selling price minus product cost as your final profit.
              </InfoCard>
              <InfoCard icon={Headphones} title="Plan Customer Support" color="purple">
                Decide how you will answer product questions, share tracking
                updates, manage complaints and resolve delivery or quality
                problems.
              </InfoCard>
            </div>

            <div className="mt-7 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
              <h3 className="text-xl font-bold text-slate-950">
                Is Dropshipping Suitable For Every Business?
              </h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={20} />
                    <h4 className="font-bold">It May Suit You If</h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    <li>• You want to test product demand without holding large quantities of stock.</li>
                    <li>• You can find a reliable supplier with clear terms.</li>
                    <li>• You understand online marketing and customer service.</li>
                    <li>• Your pricing leaves room for all business costs.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-rose-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-rose-700">
                    <XCircle size={20} />
                    <h4 className="font-bold">It May Not Suit You If</h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    <li>• You expect guaranteed or effortless income.</li>
                    <li>• You cannot verify the supplier's product quality.</li>
                    <li>• Your margin cannot absorb delivery and return costs.</li>
                    <li>• You cannot manage customer complaints and delays.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-950">
                Legal, Tax And Platform Considerations
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Dropshipping is a fulfilment arrangement, not an exemption
                from business rules. Sellers should check the consumer
                protection requirements, invoicing, applicable GST and other
                tax obligations, product-specific restrictions, import rules
                and marketplace policies that apply to their location and
                business structure. Requirements can differ depending on
                where the seller and customer are located. Obtain
                jurisdiction-specific professional advice before operating.
              </p>
            </div>
          </section>
<AdSlot />
          {/* Final visualization */}
          <section className="scroll-mt-24" id="visualization">
            <SectionHeading
              eyebrow="Apply What You Learned"
              title="You Have Received Your First Dropshipping Order. What Now?"
            >
              Imagine that a customer has just paid ₹1,500 for a laptop stand.
              Your supplier says the product is available, but you discover
              that the latest stock has a different design and dispatch may
              take longer than advertised. This is where business judgement
              matters.
            </SectionHeading>

            <div className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-lg shadow-blue-900/5">
              <div className="bg-gradient-to-r from-slate-950 to-blue-900 p-5 text-white sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <ShoppingCart size={23} />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">
                      Your Online Store
                    </p>
                    <h3 className="text-xl font-bold">
                      Order #DT-1048
                    </h3>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/10 p-4">
                    <p className="text-xs text-blue-200">Customer Payment</p>
                    <p className="mt-1 text-2xl font-bold">₹1,500</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4">
                    <p className="text-xs text-blue-200">Supplier Cost</p>
                    <p className="mt-1 text-2xl font-bold">₹800</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <CircleAlert size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950">
                      A Problem Appears
                    </h4>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      The supplier cannot guarantee the exact product shown
                      in your listing. You must decide whether to send the
                      alternative, wait for confirmed stock, or arrange a
                      cancellation and refund.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h4 className="font-bold text-slate-950">
                    A Responsible Seller's Decision
                  </h4>
                  <div className="mt-4 space-y-3">
                    {[
                      "Contact the supplier and confirm the actual product and dispatch date.",
                      "Compare the confirmed product with the description shown to the customer.",
                      "Inform the customer honestly if the product or delivery time has changed.",
                      "Offer an acceptable alternative or arrange a refund if the original order cannot be fulfilled as promised.",
                    ].map((item, index) => (
                      <div key={item} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                          {index + 1}
                        </span>
                        <p className="text-sm leading-6 text-slate-600">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <ShieldCheck size={21} />
                    <h4 className="font-bold">The Business Lesson</h4>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    A successful dropshipping business is not simply about
                    forwarding orders to suppliers. It is about making
                    accurate promises, checking fulfilment, managing costs
                    and protecting customer trust—even when the seller does
                    not physically handle the product.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Closing */}
          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-950">
              Final Understanding
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Dropshipping allows an online seller to sell products without
              normally keeping physical inventory. A supplier stores, packs
              and dispatches the products, while the seller focuses on
              product selection, marketing, pricing, order coordination and
              customer relationships.
            </p>
            <p className="mt-3 leading-8 text-slate-600">
              Its main advantage is the ability to test and operate a product
              business without purchasing large quantities of stock in
              advance. Its main challenge is dependence on suppliers and the
              need to maintain profitability while still delivering a
              reliable customer experience. The model works best when the
              seller treats it as a real business—not as a guaranteed
              passive-income opportunity.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

function WarehouseIcon(props) {
  return <Boxes {...props} />;
}
