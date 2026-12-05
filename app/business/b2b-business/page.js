
import {
  Building2,
  Factory,
  Store,
  Package,
  Truck,
  Users,
  Handshake,
  ShoppingCart,
  Monitor,
  BriefcaseBusiness,
  TrendingUp,
  CircleDollarSign,
  FileText,
  Search,
  Target,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Globe,
  Repeat,
  Clock,
  Boxes,
  Calculator,
  Network,
  ChartNoAxesCombined,
  MessageSquare,
  ClipboardCheck,
  AlertTriangle,
  Laptop,
  Headphones,
  Wallet,
  Rocket,
  Building,
  Scale,
  ChartBar,
  Settings,
  UserCheck,
  ArrowDown,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "B2B Business: Meaning, Models, Examples & How It Works | PriceTag HUB",
  description:
    "Learn what B2B business means, explore business-to-business models, real-world examples, sales strategies, revenue methods, challenges, and how to start a B2B company.",
};

const topics = [
  ["meaning", "What Is B2B Business?"],
  ["examples", "Real-World Examples"],
  ["models", "Types Of B2B Models"],
  ["comparison", "B2B Vs B2C Vs D2C"],
  ["operations", "How B2B Operations Work"],
  ["revenue", "Revenue And Profit"],
  ["sales", "B2B Sales Strategy"],
  ["advantages", "Business Advantages"],
  ["challenges", "Challenges And Risks"],
  ["starting", "Starting A B2B Business"],
  ["visualization", "Practical Business Visualization"],
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    cyan: "bg-cyan-50 text-cyan-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-base font-bold text-slate-900">
        {title}
      </h3>
      <div className="text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function Step({ number, title, description, icon: Icon, color }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={22} />
      </div>
      <p className="mb-1 text-xs font-bold text-blue-600">
        STEP {number}
      </p>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function B2BBusinessPage() {
  return (
    <main className="min-h-screen bg-white text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* HERO */}

        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-9 sm:px-9 sm:py-12">
          <div className="grid items-center gap-9 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <BriefcaseBusiness size={15} />
                BUSINESS & COMMERCE
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                B2B Business:
                <span className="text-blue-600">
                  {" "}How Companies Do Business With Other Companies
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Why does a manufacturer sell thousands of components
                to another company instead of individual customers?
                How do software providers, wholesalers, suppliers,
                and service agencies build businesses around other
                businesses? Understand the commercial model that
                connects companies across industries.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <Building2 className="mr-2 inline text-blue-600" size={16} />
                  Business Models
                </span>
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <ChartNoAxesCombined className="mr-2 inline text-green-600" size={16} />
                  Commercial Strategy
                </span>
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <Network className="mr-2 inline text-purple-600" size={16} />
                  Business Networks
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}

            <div className="rounded-2xl border border-white bg-white/85 p-5 shadow-sm">
              <h3 className="mb-5 text-center text-sm font-bold text-slate-800">
                A Connected Business Economy
              </h3>

              <div className="flex items-center justify-center gap-3">
                <div className="flex flex-1 flex-col items-center rounded-2xl bg-blue-100 p-4 text-center">
                  <div className="rounded-xl bg-blue-600 p-3 text-white">
                    <Factory size={27} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-blue-950">
                    Supplier
                  </p>
                  <p className="text-xs text-blue-800">
                    Business A
                  </p>
                </div>

                <div className="flex flex-col items-center text-blue-600">
                  <ArrowRight size={25} />
                  <span className="my-1 text-[10px] font-bold">
                    TRADE
                  </span>
                  <ArrowRight size={25} />
                </div>

                <div className="flex flex-1 flex-col items-center rounded-2xl bg-purple-100 p-4 text-center">
                  <div className="rounded-xl bg-purple-600 p-3 text-white">
                    <Building2 size={27} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-purple-950">
                    Buyer
                  </p>
                  <p className="text-xs text-purple-800">
                    Business B
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 p-4">
                <div className="flex items-center justify-between text-center">
                  <div>
                    <Package className="mx-auto text-blue-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Products</p>
                  </div>
                  <div>
                    <Handshake className="mx-auto text-purple-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Agreements</p>
                  </div>
                  <div>
                    <CircleDollarSign className="mx-auto text-green-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Payments</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Businesses depend on other businesses to operate,
                produce, distribute, and grow.
              </p>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}

        <nav className="my-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <ClipboardCheck size={21} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            A guided path from the basic concept to practical
            business decision-making.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map(([id, title], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 text-sm text-slate-700 transition-colors hover:text-blue-600"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>
                {title}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-14">

          {/* 1. MEANING */}

          <section id="meaning" className="scroll-mt-24">
            <SectionTitle
              eyebrow="THE CORE CONCEPT"
              title="What Is A B2B Business?"
              description="B2B stands for Business-to-Business. It is a commercial model in which one business sells products or services to another business rather than selling directly to individual consumers."
            />

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <Lightbulb size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Consider A Simple Situation
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    A furniture factory needs wood, screws, paint,
                    machinery, and packaging. It purchases these
                    requirements from different suppliers.
                    Those suppliers are serving a business customer,
                    making their transactions B2B.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The purchasing company may use the purchased item
              internally, transform it into another product, or
              resell it. What matters is the identity of the direct
              customer: another business.
            </p>
          </section>

          {/* 2. EXAMPLES */}
<AdSlot />
          <section id="examples" className="scroll-mt-24">
            <SectionTitle
              eyebrow="EVERYDAY COMMERCE"
              title="Real-World B2B Business Examples"
              description="B2B transactions happen across nearly every industry. These examples show the different kinds of needs companies pay other companies to fulfil."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Factory} title="Automobile Industry" color="blue">
                A vehicle manufacturer purchases tyres, batteries,
                electronic components, glass, and seats from specialized
                component manufacturers.
              </InfoCard>

              <InfoCard icon={Truck} title="Transportation" color="orange">
                A retail chain hires a logistics company to move
                inventory between warehouses and stores.
              </InfoCard>

              <InfoCard icon={Monitor} title="Technology Industry" color="purple">
                A bank purchases enterprise software and cloud
                infrastructure to support its digital operations.
              </InfoCard>

              <InfoCard icon={Headphones} title="Professional Services" color="cyan">
                A company hires an external agency for recruitment,
                accounting, legal support, or cybersecurity services.
              </InfoCard>

              <InfoCard icon={Package} title="Food Industry" color="green">
                A restaurant purchases vegetables, cooking oil,
                packaging, and ingredients from commercial suppliers.
              </InfoCard>

              <InfoCard icon={ShoppingCart} title="Retail Industry" color="rose">
                A supermarket buys products from manufacturers
                and distributors to stock its shelves.
              </InfoCard>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">
                Recognizable B2B Companies
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Companies such as{" "}
                <a href="https://www.salesforce.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:underline">
                  Salesforce
                </a>
                {" "}provide business software,{" "}
                <a href="https://aws.amazon.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:underline">
                  Amazon Web Services
                </a>
                {" "}provides cloud infrastructure, and{" "}
                <a href="https://www.alibaba.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:underline">
                  Alibaba.com
                </a>
                {" "}connects business buyers and suppliers through
                a B2B marketplace.
              </p>
            </div>
          </section>

          {/* 3. BUSINESS MODELS */}

          <section id="models" className="scroll-mt-24">
            <SectionTitle
              eyebrow="STRUCTURE AND DELIVERY"
              title="Types Of B2B Business Models"
              description="B2B companies can organize their operations in different ways depending on what they offer and how they reach their customers."
            />

            <div className="space-y-4">

              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Factory className="text-blue-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    1. Manufacturing Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A company produces goods using raw materials,
                  machinery, and labour, then supplies finished
                  products or components to other businesses.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-white p-4 text-xs font-bold">
                  <span className="rounded-lg bg-blue-100 px-3 py-2 text-blue-800">
                    Raw Materials
                  </span>
                  <ArrowRight className="text-blue-500" size={17} />
                  <span className="rounded-lg bg-purple-100 px-3 py-2 text-purple-800">
                    Manufacturing
                  </span>
                  <ArrowRight className="text-blue-500" size={17} />
                  <span className="rounded-lg bg-green-100 px-3 py-2 text-green-800">
                    Business Buyers
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Boxes className="text-purple-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    2. Wholesale And Distribution Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A wholesaler purchases goods in bulk and distributes
                  them to retailers or other commercial buyers.
                  Distributors may also manage storage, transportation,
                  and regional supply networks.
                </p>
                <div className="mt-4 rounded-xl bg-white p-4 text-center">
                  <div className="inline-block rounded-lg bg-purple-100 px-4 py-2 text-xs font-bold text-purple-800">
                    Large Inventory
                  </div>
                  <ArrowDown className="mx-auto my-2 text-purple-500" />
                  <div className="grid grid-cols-3 gap-2">
                    {["Retailer A", "Retailer B", "Retailer C"].map((name) => (
                      <div key={name} className="rounded-lg bg-green-100 px-2 py-3 text-xs font-bold text-green-800">
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Laptop className="text-green-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    3. SaaS Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Software as a Service allows companies to access
                  software through the internet instead of purchasing
                  and maintaining every part of the software
                  infrastructure themselves.
                </p>
                <p className="mt-3 text-sm font-bold text-green-700">
                  Example: A company pays for cloud-based accounting
                  or customer relationship management software.
                </p>
              </div>

              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Globe className="text-orange-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    4. B2B Marketplace Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A digital platform brings multiple business buyers
                  and sellers together. The platform may earn revenue
                  through subscriptions, listing fees, transaction
                  commissions, or other services.
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5">
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="text-cyan-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    5. Business Services Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A specialized company provides expertise or
                  operational support to other organizations.
                  Common services include consulting, digital
                  marketing, recruitment, IT support, and auditing.
                </p>
              </div>
            </div>
          </section>

          {/* 4. COMPARISON */}
<AdSlot />
          <section id="comparison" className="scroll-mt-24">
            <SectionTitle
              eyebrow="UNDERSTANDING CUSTOMER RELATIONSHIPS"
              title="B2B Vs B2C Vs D2C"
              description="These terms describe who a business sells to and how its products reach the final customer."
            />

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-slate-100 text-slate-900">
                  <tr>
                    <th className="p-4 font-bold">Factor</th>
                    <th className="p-4 font-bold text-blue-700">B2B</th>
                    <th className="p-4 font-bold text-purple-700">B2C</th>
                    <th className="p-4 font-bold text-green-700">D2C</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Full Form</td>
                    <td className="p-4">Business To Business</td>
                    <td className="p-4">Business To Consumer</td>
                    <td className="p-4">Direct To Consumer</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Direct Buyer</td>
                    <td className="p-4">Another Company</td>
                    <td className="p-4">Individual Consumer</td>
                    <td className="p-4">Individual Consumer</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Example</td>
                    <td className="p-4">A factory selling components</td>
                    <td className="p-4">A retailer selling products</td>
                    <td className="p-4">A brand selling through its own website</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Main Focus</td>
                    <td className="p-4">Business requirements</td>
                    <td className="p-4">Consumer needs</td>
                    <td className="p-4">Direct brand-to-consumer relationship</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Purchase Decision</td>
                    <td className="p-4">May involve multiple departments</td>
                    <td className="p-4">Often individual or household</td>
                    <td className="p-4">Usually individual or household</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-bold text-slate-900">
                Can A Company Use Multiple Models?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Yes. A manufacturer can sell bulk orders to distributors
                through B2B while offering individual products through
                its own website using D2C. The sales channel and direct
                customer determine the model.
              </p>
            </div>
          </section>

          {/* 5. OPERATIONS */}

          <section id="operations" className="scroll-mt-24">
            <SectionTitle
              eyebrow="BEHIND THE BUSINESS"
              title="How B2B Operations Work"
              description="A B2B company needs more than a product and a customer. Its internal departments coordinate to fulfil commercial commitments."
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <h3 className="mb-6 text-center font-bold text-slate-900">
                The Internal Business System
              </h3>

              <div className="mx-auto max-w-md rounded-2xl bg-slate-900 p-5 text-center text-white">
                <Building2 size={29} className="mx-auto text-blue-300" />
                <p className="mt-2 font-bold">B2B Company</p>
                <p className="mt-1 text-xs text-slate-300">
                  Coordinated business operations
                </p>
              </div>

              <div className="mx-auto h-8 w-px bg-slate-300" />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: Users,
                    title: "Sales",
                    desc: "Customer acquisition",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: Factory,
                    title: "Production",
                    desc: "Product creation",
                    color: "bg-purple-100 text-purple-700",
                  },
                  {
                    icon: Boxes,
                    title: "Inventory",
                    desc: "Stock management",
                    color: "bg-orange-100 text-orange-700",
                  },
                  {
                    icon: Truck,
                    title: "Logistics",
                    desc: "Delivery coordination",
                    color: "bg-cyan-100 text-cyan-700",
                  },
                  {
                    icon: Calculator,
                    title: "Finance",
                    desc: "Accounts and payments",
                    color: "bg-green-100 text-green-700",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Quality",
                    desc: "Product standards",
                    color: "bg-rose-100 text-rose-700",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-slate-200 p-4 text-center">
                    <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                      <item.icon size={21} />
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-5">
              <h3 className="font-bold text-slate-900">
                Why This Coordination Matters
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Imagine that the sales team accepts an order for
                10,000 units, but the inventory department has
                only 4,000 available. Without coordination,
                the company may miss its delivery commitment.
                Effective operations align customer commitments
                with the company's actual capacity.
              </p>
            </div>
          </section>

          {/* 6. REVENUE */}

          <section id="revenue" className="scroll-mt-24">
            <SectionTitle
              eyebrow="FINANCIAL STRUCTURE"
              title="How B2B Businesses Generate Revenue And Profit"
              description="Different B2B companies charge customers in different ways. Their pricing structure depends on the product, service, contract, and customer requirements."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Package} title="Product-Based Revenue" color="blue">
                Income from selling physical products, equipment,
                components, or raw materials.
              </InfoCard>
              <InfoCard icon={Repeat} title="Subscription Revenue" color="purple">
                Recurring payments for continued access to software
                or services.
              </InfoCard>
              <InfoCard icon={FileText} title="Contract Revenue" color="green">
                Payments agreed for a defined period, project,
                supply arrangement, or service commitment.
              </InfoCard>
              <InfoCard icon={CircleDollarSign} title="Commission Revenue" color="orange">
                Earnings from facilitating transactions or
                connecting business buyers and sellers.
              </InfoCard>
              <InfoCard icon={Clock} title="Usage-Based Revenue" color="cyan">
                Charges calculated according to actual usage,
                such as cloud storage or computing resources.
              </InfoCard>
              <InfoCard icon={BriefcaseBusiness} title="Project-Based Revenue" color="rose">
                Fees for completing a defined business project
                or specialized assignment.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Calculator className="text-green-600" size={22} />
                Understand The Difference Between Revenue And Profit
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Suppose a wholesaler purchases 1,000 products
                and sells all of them.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">Purchase Price</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">₹100</p>
                  <p className="text-xs text-slate-500">Per Unit</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">Selling Price</p>
                  <p className="mt-2 text-xl font-bold text-blue-700">₹130</p>
                  <p className="text-xs text-slate-500">Per Unit</p>
                </div>
                <div className="col-span-2 rounded-xl bg-white p-4 sm:col-span-1">
                  <p className="text-xs text-slate-500">Quantity</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">1,000</p>
                  <p className="text-xs text-slate-500">Units</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-white p-4">
                  <span className="text-sm text-slate-600">Total Revenue</span>
                  <span className="font-bold text-slate-900">₹1,30,000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white p-4">
                  <span className="text-sm text-slate-600">Purchase Cost</span>
                  <span className="font-bold text-slate-900">₹1,00,000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-green-100 p-4">
                  <span className="text-sm font-bold text-green-900">
                    Gross Profit
                  </span>
                  <span className="text-xl font-bold text-green-800">
                    ₹30,000
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                The ₹30,000 is gross profit before other expenses.
                Transportation, employee salaries, storage, rent,
                interest, taxes, and other operating costs affect
                the final net profit.
              </p>
            </div>
          </section>

          {/* 7. SALES STRATEGY */}
<AdSlot />
          <section id="sales" className="scroll-mt-24">
            <SectionTitle
              eyebrow="CUSTOMER ACQUISITION"
              title="B2B Sales Strategy: Finding The Right Buyers"
              description="A successful B2B sales strategy focuses on identifying suitable companies, understanding their purchasing priorities, and presenting a convincing commercial offer."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Target} title="Define Your Ideal Customer" color="blue">
                Specify the industry, company size, location,
                operating requirements, and budget of the
                businesses most likely to need your offering.
              </InfoCard>

              <InfoCard icon={Search} title="Research Potential Buyers" color="purple">
                Study company websites, industry directories,
                business networks, procurement portals, and
                relevant trade events.
              </InfoCard>

              <InfoCard icon={MessageSquare} title="Present A Relevant Offer" color="orange">
                Explain how your product solves a particular
                business problem. Avoid presenting unrelated
                features that do not matter to the buyer.
              </InfoCard>

              <InfoCard icon={Scale} title="Support The Purchase Decision" color="green">
                Provide specifications, product samples,
                demonstrations, pricing details, references,
                and relevant commercial documentation.
              </InfoCard>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <h3 className="font-bold text-slate-900">
                Who Actually Approves A B2B Purchase?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A purchase may involve several people. A technical
                manager may evaluate suitability, a procurement
                manager may compare suppliers, a finance manager
                may review the budget, and senior management may
                approve the final decision.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ["Technical Team", Monitor],
                  ["Procurement", ShoppingCart],
                  ["Finance", Wallet],
                  ["Management", Building2],
                ].map(([name, Icon]) => (
                  <div key={name} className="rounded-xl bg-white p-3 text-center">
                    <Icon size={22} className="mx-auto text-blue-600" />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. ADVANTAGES */}

          <section id="advantages" className="scroll-mt-24">
            <SectionTitle
              eyebrow="POTENTIAL BENEFITS"
              title="Advantages Of The B2B Business Model"
              description="The model can provide commercial benefits when a company has a competitive offering and manages its customer relationships and operations effectively."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Repeat} title="Predictable Demand Opportunities" color="green">
                Industries that regularly consume supplies
                can create opportunities for recurring business.
              </InfoCard>

              <InfoCard icon={ChartNoAxesCombined} title="Specialization" color="blue">
                Companies can develop expertise in a narrow
                industry and serve customers with specific needs.
              </InfoCard>

              <InfoCard icon={TrendingUp} title="Business Expansion" color="purple">
                Successful products and processes can be
                extended to new regions, industries, and
                customer segments.
              </InfoCard>

              <InfoCard icon={Handshake} title="Long-Term Contracts" color="orange">
                Certain industries offer opportunities to
                secure longer-term supply or service agreements.
              </InfoCard>
            </div>
          </section>

          {/* 9. CHALLENGES */}

          <section id="challenges" className="scroll-mt-24">
            <SectionTitle
              eyebrow="BUSINESS RISKS"
              title="Challenges And Risks In B2B Business"
              description="Commercial relationships can create opportunities, but they also introduce financial, operational, and competitive risks."
            />

            <div className="space-y-4">
              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Clock className="text-orange-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Long Decision-Making Periods
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Large purchases may require technical evaluation,
                  management approval, budget allocation, and
                  contract review. This can delay sales conversion.
                </p>
              </div>

              <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-red-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Credit And Cash-Flow Risk
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Customers may request payment after delivery.
                  Late payments can leave a supplier struggling
                  to pay employees, manufacturers, or transporters.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Users className="text-purple-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Customer Concentration
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A company heavily dependent on a small number
                  of large buyers can suffer serious revenue losses
                  if one major customer leaves.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <div className="flex items-center gap-3">
                  <ChartBar className="text-blue-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Competitive Pricing Pressure
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Buyers may compare multiple suppliers and negotiate
                  aggressively. Reducing prices without controlling
                  costs can damage profitability.
                </p>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50/50 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-green-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Quality And Compliance Requirements
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Certain industries require product certifications,
                  quality checks, safety standards, contractual
                  obligations, and regulatory compliance.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
              <h3 className="font-bold">
                An Important Financial Reality
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                A business can report high sales but still face
                financial difficulty. Profitability and cash
                availability must be managed separately.
              </p>
            </div>
          </section>

          {/* 10. STARTING */}

          <section id="starting" className="scroll-mt-24">
            <SectionTitle
              eyebrow="BUSINESS DEVELOPMENT"
              title="How To Start A B2B Business"
              description="Starting a B2B company begins with identifying a genuine commercial need and developing a solution that businesses are willing to purchase."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Step
                number="01"
                title="Choose An Industry"
                description="Study a sector such as manufacturing, retail, healthcare, technology, or logistics."
                icon={Building}
                color="bg-blue-100 text-blue-700"
              />
              <Step
                number="02"
                title="Find A Market Problem"
                description="Identify an operational difficulty or unmet requirement that businesses experience."
                icon={Search}
                color="bg-purple-100 text-purple-700"
              />
              <Step
                number="03"
                title="Develop Your Offering"
                description="Create a product or service that addresses the identified requirement."
                icon={Rocket}
                color="bg-orange-100 text-orange-700"
              />
              <Step
                number="04"
                title="Validate Demand"
                description="Speak with potential buyers and determine whether they are willing to pay."
                icon={UserCheck}
                color="bg-green-100 text-green-700"
              />
              <Step
                number="05"
                title="Plan The Finances"
                description="Estimate investment, operating expenses, pricing, working capital, and expected margins."
                icon={Calculator}
                color="bg-cyan-100 text-cyan-700"
              />
              <Step
                number="06"
                title="Launch And Improve"
                description="Start with a manageable customer base, measure performance, and improve the offering."
                icon={TrendingUp}
                color="bg-rose-100 text-rose-700"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Lightbulb size={22} className="text-blue-600" />
                A Low-Investment Business Idea
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Consider offering website maintenance to small
                businesses. You could focus on local retailers,
                clinics, or service companies that need technical
                support but do not want to employ a full-time
                development team.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white p-3 text-center">
                  <Monitor className="mx-auto text-blue-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Website Care
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center">
                  <ShieldCheck className="mx-auto text-green-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Security
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center">
                  <Settings className="mx-auto text-purple-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Maintenance
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 11. FINAL VISUALIZATION */}
<AdSlot />
          <section id="visualization" className="scroll-mt-24">
            <SectionTitle
              eyebrow="APPLY WHAT YOU LEARNED"
              title="A Practical B2B Business Decision"
              description="Imagine you own a small manufacturing company. Two retailers approach you with different purchase requirements. Examine the offers and understand the business factors that influence a sound decision."
            />

            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-8">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <Factory size={26} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Business Case Study
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    Two Orders, Two Different Opportunities
                  </h3>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-5">
                <p className="text-sm leading-7 text-slate-600">
                  Your company manufactures cardboard boxes.
                  Production capacity and available cash are limited.
                  Two retailers have approached you with different
                  order quantities, prices, and payment terms.
                  Although both orders generate revenue, their
                  financial and operational implications are different.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                {/* OFFER A */}

                <div className="rounded-2xl border border-blue-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      OFFER A
                    </span>
                    <Store size={23} className="text-blue-600" />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-900">
                    Small Retailer
                  </h4>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Quantity</span>
                      <strong className="text-slate-900">1,000 boxes</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Price Per Box</span>
                      <strong className="text-slate-900">₹18</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment</span>
                      <strong className="text-green-700">Advance</strong>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-blue-50 p-3">
                    <p className="text-xs text-blue-700">Order Value</p>
                    <p className="text-xl font-bold text-blue-800">
                      ₹18,000
                    </p>
                  </div>
                </div>

                {/* OFFER B */}

                <div className="rounded-2xl border border-purple-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                      OFFER B
                    </span>
                    <Building2 size={23} className="text-purple-600" />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-900">
                    Large Retailer
                  </h4>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Quantity</span>
                      <strong className="text-slate-900">5,000 boxes</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Price Per Box</span>
                      <strong className="text-slate-900">₹15</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment</span>
                      <strong className="text-orange-700">60 Days Credit</strong>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-purple-50 p-3">
                    <p className="text-xs text-purple-700">Order Value</p>
                    <p className="text-xl font-bold text-purple-800">
                      ₹75,000
                    </p>
                  </div>
                </div>
              </div>

              {/* ORDER VALUE COMPARISON */}

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2">
                  <ChartNoAxesCombined size={21} className="text-blue-600" />
                  <h4 className="font-bold text-slate-900">
                    Comparing Order Values
                  </h4>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium text-slate-600">
                        Offer A
                      </span>
                      <strong className="text-slate-900">₹18,000</strong>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[24%] rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium text-slate-600">
                        Offer B
                      </span>
                      <strong className="text-slate-900">₹75,000</strong>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-full rounded-full bg-purple-500" />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-6 text-slate-500">
                  Offer B has a higher total order value, but the
                  comparison does not show production costs, profit,
                  or the risk of delayed payment.
                </p>
              </div>

              {/* BUSINESS DECISION FACTORS */}

              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
                <h4 className="flex items-center gap-2 font-bold text-slate-900">
                  <ClipboardCheck size={21} className="text-blue-600" />
                  What Should The Business Owner Evaluate?
                </h4>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">

                  <div className="rounded-xl bg-blue-50 p-4">
                    <div className="flex items-center gap-2">
                      <Factory size={20} className="text-blue-600" />
                      <h5 className="font-bold text-slate-900">
                        Production Capacity
                      </h5>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Can the factory manufacture the required
                      quantity without delaying other orders?
                    </p>
                  </div>

                  <div className="rounded-xl bg-green-50 p-4">
                    <div className="flex items-center gap-2">
                      <Calculator size={20} className="text-green-600" />
                      <h5 className="font-bold text-slate-900">
                        Profit Margin
                      </h5>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      After material, labour, packaging, and
                      production expenses, which offer provides
                      a suitable margin?
                    </p>
                  </div>

                  <div className="rounded-xl bg-orange-50 p-4">
                    <div className="flex items-center gap-2">
                      <Clock size={20} className="text-orange-600" />
                      <h5 className="font-bold text-slate-900">
                        Payment Risk
                      </h5>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Can the company safely wait 60 days for
                      payment, and is the buyer creditworthy?
                    </p>
                  </div>

                  <div className="rounded-xl bg-purple-50 p-4">
                    <div className="flex items-center gap-2">
                      <Wallet size={20} className="text-purple-600" />
                      <h5 className="font-bold text-slate-900">
                        Working Capital
                      </h5>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Does the business have enough cash to purchase
                      raw materials, pay workers, and complete the
                      order before receiving payment?
                    </p>
                  </div>
                </div>
              </div>

              {/* POSSIBLE BUSINESS OUTCOMES */}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={21} className="text-blue-700" />
                    <h4 className="font-bold text-blue-950">
                      When Offer A May Be Suitable
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-blue-900">
                    If cash availability is limited, production
                    capacity is restricted, or the company wants
                    to minimize payment risk, the smaller advance-paid
                    order may be a more manageable opportunity.
                  </p>
                </div>

                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={21} className="text-purple-700" />
                    <h4 className="font-bold text-purple-950">
                      When Offer B May Be Suitable
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-purple-900">
                    If production capacity, working capital, and
                    customer creditworthiness are strong, the
                    larger order may provide an opportunity to
                    increase sales and serve a major customer.
                  </p>
                </div>
              </div>

              {/* FINAL LESSON */}

              <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-2">
                  <Lightbulb size={22} className="text-yellow-300" />
                  <h4 className="font-bold">
                    The Business Lesson
                  </h4>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  A larger order does not automatically mean a better
                  business opportunity. A good business decision
                  considers revenue, costs, production capacity,
                  payment conditions, and financial risk together.
                </p>
              </div>

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
