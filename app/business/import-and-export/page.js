
import {Handshake,Clock,CircleDollarSign,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Boxes,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Container,
  FileCheck,
  FileText,
  Globe,
  Globe2,
  Landmark,
  Lightbulb,
  MapPin,
  Package,
  PackageCheck,
  Plane,
  Scale,
  Search,
  ShieldAlert,
  Ship,
  ShoppingCart,
  Store,
  Target,
  Truck,
  Wallet,
  Warehouse,
} from "lucide-react";

export const metadata = {
  title: "What Are Import and Export? Meaning, Process, Documents & Real Examples",
  description:
    "Understand import and export, how international trade works, import and export procedures, customs clearance, shipping documents, duties, payment methods, risks and practical business examples.",
};

const learningTopics = [
  { id: "import-export-meaning", label: "Meaning of Import and Export" },
  { id: "how-international-trade-works", label: "How International Trade Works" },
  { id: "types-of-import-export", label: "Types of Import and Export" },
  { id: "import-export-process", label: "Import and Export Process" },
  { id: "trade-documents", label: "Important Trade Documents" },
  { id: "customs-and-duties", label: "Customs, Duties and Regulations" },
  { id: "shipping-and-payment", label: "Shipping, Costs and Payments" },
  { id: "real-world-examples", label: "Real-World Business Examples" },
  { id: "risks-and-challenges", label: "Risks and Challenges" },
  { id: "import-export-business", label: "Starting an Import-Export Business" },
  { id: "import-export-visualization", label: "Practical Decision Visualization" },
];

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
          {number}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-base leading-7 text-slate-600">{subtitle}</p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    violet: "bg-violet-50 border-violet-200 text-violet-700",
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
    amber: "bg-amber-50 border-amber-200 text-amber-700",
    rose: "bg-rose-50 border-rose-200 text-rose-700",
    cyan: "bg-cyan-50 border-cyan-200 text-cyan-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function RealityBox({ title = "The Business Reality", children, type = "info" }) {
  const styles = {
    info: "border-blue-300 bg-blue-50",
    warning: "border-amber-300 bg-amber-50",
    success: "border-emerald-300 bg-emerald-50",
  };

  const Icon =
    type === "warning"
      ? ShieldAlert
      : type === "success"
        ? CheckCircle2
        : Lightbulb;

  return (
    <div className={`my-7 rounded-2xl border-l-4 p-5 ${styles[type]}`}>
      <div className="mb-2 flex items-center gap-2">
        <Icon size={19} className="text-slate-700" />
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function FlowCard({ icon: Icon, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    violet: "bg-violet-100 text-violet-700 border-violet-200",
    emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
    amber: "bg-amber-100 text-amber-700 border-amber-200",
    cyan: "bg-cyan-100 text-cyan-700 border-cyan-200",
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border ${colors[color]}`}>
        <Icon size={23} />
      </div>
      <p className="font-bold text-slate-900">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    emerald: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}>
        <span className="font-bold">{number}</span>
      </div>
      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

export default function ImportExportPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* One centered parent contains the complete page */}
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-10 sm:px-9 sm:py-14 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                <Globe2 size={16} />
                International Trade & Global Business
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                What Are{" "}
                <span className="text-blue-700">Import and Export?</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
                Products do not always reach customers from businesses located
                in their own country. Companies buy goods from international
                suppliers and sell products to customers across borders.
                Discover how import and export work, what businesses must
                arrange, and what can go wrong when goods move between countries.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  Global Trade
                </span>
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  International Shipping
                </span>
                <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-slate-700">
                  Cross-Border Business
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-xl shadow-blue-900/10 backdrop-blur sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <p className="font-bold text-slate-900">Trade Across Borders</p>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                    Global Exchange
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Warehouse size={25} />
                    </div>
                    <p className="mt-3 font-bold text-slate-900">Country A</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Product Supplier
                    </p>
                  </div>

                  <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Store size={25} />
                    </div>
                    <p className="mt-3 font-bold text-slate-900">Country B</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Overseas Buyer
                    </p>
                  </div>
                </div>

                <div className="my-5 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-emerald-200" />
                  <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                    <Package size={15} />
                    Goods
                    <ArrowRight size={14} />
                  </div>
                  <div className="h-px flex-1 bg-violet-200" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center">
                    <Truck className="mx-auto text-blue-700" size={22} />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Export
                    </p>
                    <p className="text-xs text-slate-500">Goods sent abroad</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-center">
                    <ShoppingCart className="mx-auto text-amber-700" size={22} />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Import
                    </p>
                    <p className="text-xs text-slate-500">Goods received</p>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  The same shipment is an export for the seller's country and
                  an import for the buyer's country.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* On-Page Learning Guide */}
        <section className="mx-auto mt-8 hidden max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block lg:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                What You Will Understand
              </h2>
              <p className="text-sm text-slate-500">
                Explore the important concepts behind international trade.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-start gap-2 rounded-lg py-1 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="mt-0.5 text-xs font-bold text-blue-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="border-b border-transparent group-hover:border-blue-300">
                  {topic.label}
                </span>
                <ArrowUpRight
                  size={14}
                  className="mt-0.5 shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </section>

        {/* Main Article */}
        <div className="mx-auto mt-12 max-w-4xl">
          <article className="space-y-16">

            {/* 1. Meaning */}
            <section id="import-export-meaning" className="scroll-mt-8">
              <SectionHeading
                number="01"
                title="What Do Import and Export Mean?"
                subtitle="Two directions of trade that connect businesses and customers across countries."
              />

              <p className="text-base leading-8 text-slate-700">
                <strong>Import</strong> means buying or bringing goods or
                services from another country into your own country.
                <strong> Export</strong> means selling or sending goods or
                services from your country to buyers in another country.
                Together, these activities form an important part of
                international trade.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={PackageCheck} title="Import" color="blue">
                  A business in India purchases specialised machinery from a
                  manufacturer in Germany. From India's perspective, the
                  machinery is an import.
                </InfoCard>
                <InfoCard icon={Globe} title="Export" color="emerald">
                  An Indian manufacturer sells finished textiles to a buyer
                  in France. From India's perspective, those textiles are
                  exports.
                </InfoCard>
              </div>

              <div className="my-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="mb-5 font-bold text-slate-900">
                  One Trade, Two Perspectives
                </h3>
                <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <Globe2 className="mx-auto text-emerald-700" size={27} />
                    <p className="mt-2 font-bold text-slate-900">Selling Country</p>
                    <p className="mt-1 text-sm text-emerald-800">Exports Goods</p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-blue-600">
                    <ArrowRight size={21} className="hidden sm:block" />
                    <ArrowDown size={21} className="sm:hidden" />
                    <span className="text-xs font-bold">Shipment</span>
                    <ArrowRight size={21} className="hidden sm:block" />
                  </div>
                  <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4 text-center">
                    <Building2 className="mx-auto text-violet-700" size={27} />
                    <p className="mt-2 font-bold text-slate-900">Buying Country</p>
                    <p className="mt-1 text-sm text-violet-800">Imports Goods</p>
                  </div>
                </div>
              </div>

              <RealityBox>
                Import and export are defined from the perspective of a
                particular country. A shipment does not become only an import
                or only an export: it is normally both, viewed from the two
                countries involved.
              </RealityBox>
            </section>

            {/* 2. How trade works */}
            <section id="how-international-trade-works" className="scroll-mt-8">
              <SectionHeading
                number="02"
                title="How Does International Trade Work?"
                subtitle="A buyer and seller in different countries must coordinate products, money, transport and border requirements."
              />

              <p className="text-base leading-8 text-slate-700">
                International trade begins when a buyer finds a supplier
                abroad or a seller receives an order from an overseas customer.
                Both parties agree on the product, quantity, quality,
                price, delivery responsibilities and payment conditions.
                The goods are then prepared for shipment and moved through
                the relevant transport and customs processes.
              </p>

              <div className="my-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
                <h3 className="mb-6 text-center text-lg font-bold text-slate-900">
                  The Journey of an International Order
                </h3>

                <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-5 sm:gap-2">
                  <FlowCard
                    icon={Handshake}
                    title="Agreement"
                    description="Buyer and seller agree on terms."
                    color="violet"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={21} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={20} />
                  </div>
                  <FlowCard
                    icon={Package}
                    title="Preparation"
                    description="Goods are checked and packed."
                    color="amber"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={21} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={20} />
                  </div>
                  <FlowCard
                    icon={Ship}
                    title="Shipment"
                    description="Goods travel internationally."
                    color="blue"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={21} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={20} />
                  </div>
                  <FlowCard
                    icon={Landmark}
                    title="Customs"
                    description="Border requirements are completed."
                    color="violet"
                  />
                  <div className="flex justify-center text-blue-500 sm:hidden">
                    <ArrowDown size={21} />
                  </div>
                  <div className="hidden justify-center text-blue-500 sm:flex">
                    <ArrowRight size={20} />
                  </div>
                  <FlowCard
                    icon={Warehouse}
                    title="Delivery"
                    description="Goods reach the buyer."
                    color="emerald"
                  />
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                  The actual order of documentation, payment, customs and
                  transport activities depends on the contract and shipment.
                </p>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Example: An Indian Business Buys Machinery
              </h3>

              <p className="mt-3 text-base leading-8 text-slate-700">
                Imagine a food-processing company in India needs a specialised
                packaging machine that it cannot easily source locally. It
                contacts a manufacturer overseas, compares quotations,
                confirms technical specifications and agrees on a delivery
                arrangement. The overseas manufacturer prepares the machine,
                while the Indian buyer arranges the required import procedures
                and payment under their agreement.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                The transaction connects two businesses, but it also involves
                banks, transport companies, customs authorities, insurers and
                possibly customs brokers or freight forwarders.
              </p>

              <RealityBox type="warning">
                International trade is not simply about sending a parcel
                abroad. Commercial shipments can involve product standards,
                declarations, duties, restrictions, insurance and specific
                delivery responsibilities.
              </RealityBox>
            </section>

            {/* 3. Types */}
            <section id="types-of-import-export" className="scroll-mt-8">
              <SectionHeading
                number="03"
                title="What Are the Types of Import and Export?"
                subtitle="International trade includes physical products as well as services."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Boxes} title="Goods Import" color="blue">
                  Buying physical products from another country, such as
                  machinery, electronic components, chemicals, raw materials
                  or finished consumer products.
                </InfoCard>
                <InfoCard icon={PackageCheck} title="Goods Export" color="emerald">
                  Selling physical products to foreign customers, such as
                  garments, processed foods, engineering products or
                  agricultural goods.
                </InfoCard>
                <InfoCard icon={Globe} title="Services Import" color="violet">
                  Purchasing services from foreign providers, such as certain
                  consulting, software, cloud-hosting or professional services.
                </InfoCard>
                <InfoCard icon={Banknote} title="Services Export" color="amber">
                  Supplying services to overseas clients, such as software
                  development, design, consulting, engineering or business
                  support.
                </InfoCard>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Direct and Indirect Trade
              </h3>

              <p className="mt-3 text-base leading-8 text-slate-700">
                A company may trade directly with a foreign buyer or supplier,
                managing the commercial relationship itself. Alternatively,
                it may work through intermediaries such as export agents,
                trading houses, distributors or import specialists. These
                intermediaries can help with market access, sourcing,
                negotiations and local distribution.
              </p>

              <RealityBox>
                Import and export are not limited to large factories.
                Small businesses can also participate through specialised
                products, online business services, overseas distributors
                or contract manufacturing. However, the legal and operational
                requirements still depend on the product, service and countries.
              </RealityBox>
            </section>

            {/* 4. Process */}
            <section id="import-export-process" className="scroll-mt-8">
              <SectionHeading
                number="04"
                title="What Is the Import and Export Process?"
                subtitle="A practical sequence of activities businesses commonly need to manage."
              />

              <div className="space-y-4">
                <StepCard
                  number="01"
                  title="Find a Buyer or Supplier"
                  description="Identify a suitable overseas business. Verify its identity, business history, product capability, reputation and ability to fulfil the order."
                  color="blue"
                />
                <StepCard
                  number="02"
                  title="Agree on Product and Commercial Terms"
                  description="Confirm specifications, quantity, quality, price, currency, delivery schedule, payment method and responsibilities for freight, insurance and customs."
                  color="violet"
                />
                <StepCard
                  number="03"
                  title="Check Regulations and Product Requirements"
                  description="Determine whether the goods are restricted, regulated or subject to licences, certificates, technical standards or special declarations in either country."
                  color="amber"
                />
                <StepCard
                  number="04"
                  title="Prepare Goods and Documents"
                  description="Arrange manufacturing or procurement, packaging, labelling, inspection where required and preparation of the commercial and transport documents."
                  color="blue"
                />
                <StepCard
                  number="05"
                  title="Arrange Transport and Customs"
                  description="Coordinate the carrier or freight forwarder, complete export and import declarations, and meet applicable customs and border requirements."
                  color="emerald"
                />
                <StepCard
                  number="06"
                  title="Complete Payment and Delivery"
                  description="Follow the agreed payment conditions, complete delivery responsibilities, resolve any discrepancies and maintain transaction records."
                  color="violet"
                />
              </div>

              <RealityBox type="warning" title="The Process Is Not Always Linear">
                Some shipments require permits or inspections before dispatch.
                In other cases, documents are presented to a bank before
                payment is released. A delay in one requirement can affect
                the entire delivery schedule.
              </RealityBox>
            </section>

            {/* 5. Documents */}
            <section id="trade-documents" className="scroll-mt-8">
              <SectionHeading
                number="05"
                title="What Documents Are Used in Import and Export?"
                subtitle="Documents help establish what was sold, what was shipped and whether border requirements were met."
              />

              <p className="text-base leading-8 text-slate-700">
                International shipments require documents that communicate
                transaction details to buyers, sellers, carriers, banks and
                customs authorities. The exact set depends on the goods,
                destination, transport method, payment arrangement and
                applicable regulations.
              </p>

              <div className="my-7 space-y-4">
                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <FileText size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Commercial Invoice</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Records the seller, buyer, goods description, quantity,
                      agreed price, currency and other transaction details.
                      It is an important document for customs valuation and
                      commercial records.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <ClipboardCheck size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Packing List</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Describes how goods are packed, including package
                      counts, contents, weights and dimensions. It helps
                      identify and check the shipment.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                    <Ship size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Bill of Lading or Air Waybill</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Transport documents provide information about the
                      shipment and the carrier. A bill of lading is used in
                      sea transport, while an air waybill is used for air
                      cargo. Their legal functions are not identical.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <FileCheck size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Certificate of Origin</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Identifies the country in which the goods originate
                      under the relevant origin rules. It may be needed to
                      establish eligibility for a particular customs treatment.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Landmark size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Customs Declaration</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Provides required information about goods to customs
                      authorities, including classification, value, origin
                      and other details relevant to the declaration.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                    <ShieldAlert size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Insurance Certificate</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Provides evidence of cargo insurance where coverage
                      has been arranged. The policy terms determine which
                      losses and risks are covered.
                    </p>
                  </div>
                </div>
              </div>

              <RealityBox>
                Not every shipment requires every document listed here.
                Requirements can differ by country, product, trade agreement,
                transport method and transaction structure. Incorrect or
                inconsistent documents can delay clearance or create disputes.
              </RealityBox>
            </section>

            {/* 6. Customs */}
            <section id="customs-and-duties" className="scroll-mt-8">
              <SectionHeading
                number="06"
                title="What Are Customs Duties and Import Regulations?"
                subtitle="Governments regulate goods entering and leaving their borders."
              />

              <p className="text-base leading-8 text-slate-700">
                Customs authorities examine and process goods crossing
                international borders. They verify declarations, assess
                applicable duties and taxes, enforce restrictions and check
                whether required conditions have been fulfilled.
              </p>

              <div className="my-7 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Landmark} title="Customs Duty" color="blue">
                  A government charge that may apply when goods are imported.
                  The applicable rate depends on factors such as product
                  classification, customs value, origin and trade arrangements.
                </InfoCard>
                <InfoCard icon={Scale} title="Import Regulations" color="violet">
                  Rules may cover product safety, quality standards, licences,
                  labelling, environmental requirements and restricted goods.
                </InfoCard>
                <InfoCard icon={FileCheck} title="Product Classification" color="emerald">
                  Goods are classified using customs tariff systems such as
                  the Harmonized System. Classification helps determine the
                  applicable duties and regulatory requirements.
                </InfoCard>
                <InfoCard icon={ShieldAlert} title="Trade Restrictions" color="amber">
                  Certain products may be prohibited, restricted or subject
                  to special permissions, inspections or conditions.
                </InfoCard>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Example: Importing an Electronic Device
              </h3>

              <p className="mt-3 text-base leading-8 text-slate-700">
                An Indian retailer imports electronic devices from an
                overseas manufacturer. Before placing the order, it needs to
                check the product's correct customs classification, applicable
                duties and taxes, and whether any product-specific approvals
                or compliance requirements apply. The landed cost may be
                considerably higher than the supplier's quoted price.
              </p>

              <RealityBox type="warning">
                Paying a supplier does not automatically mean the goods can
                enter the destination country. Customs clearance and
                product-specific compliance are separate requirements.
              </RealityBox>
            </section>

            {/* 7. Shipping and payment */}
            <section id="shipping-and-payment" className="scroll-mt-8">
              <SectionHeading
                number="07"
                title="How Do Shipping, Costs and Payments Work?"
                subtitle="The quoted product price is only one part of an international transaction."
              />

              <h3 className="text-lg font-bold text-slate-900">
                Choosing a Transport Method
              </h3>

              <div className="my-5 grid gap-4 sm:grid-cols-3">
                <InfoCard icon={Ship} title="Sea Freight" color="blue">
                  Often suitable for large or heavy shipments. It can be
                  cost-effective per unit, but transit times may be longer.
                </InfoCard>
                <InfoCard icon={Plane} title="Air Freight" color="violet">
                  Useful for urgent, high-value or time-sensitive goods.
                  It is generally more expensive than sea freight.
                </InfoCard>
                <InfoCard icon={Truck} title="Road and Rail" color="emerald">
                  Important for regional and cross-border movement where
                  suitable land transport connections are available.
                </InfoCard>
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Understanding the Landed Cost
              </h3>

              <p className="mt-3 text-base leading-8 text-slate-700">
                A business importing goods must calculate the cost of getting
                the product to its intended destination, not just the amount
                paid to the foreign supplier. This is commonly assessed through
                a landed-cost calculation.
              </p>

              <div className="my-7 rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5 sm:p-7">
                <h3 className="mb-5 font-bold text-slate-900">
                  Illustrative Import Cost Calculation
                </h3>

                <div className="space-y-3">
                  {[
                    ["Supplier Price", "₹5,00,000", "bg-blue-500"],
                    ["International Freight", "₹40,000", "bg-violet-500"],
                    ["Insurance", "₹5,000", "bg-cyan-500"],
                    ["Illustrative Duty and Taxes", "₹1,05,000", "bg-amber-500"],
                    ["Port and Other Charges", "₹20,000", "bg-emerald-500"],
                  ].map(([label, amount, color]) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className={`h-3 w-3 shrink-0 rounded-sm ${color}`} />
                      <span className="flex-1 text-sm text-slate-700">{label}</span>
                      <span className="text-sm font-bold tabular-nums text-slate-900">
                        {amount}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-blue-200 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-900">Illustrative Total</span>
                    <span className="text-2xl font-bold text-blue-700">₹6,70,000</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Hypothetical figures for learning only. Actual duties,
                    taxes, valuation rules, freight, fees and recoverable tax
                    treatment vary by transaction.
                  </p>
                </div>
              </div>

              <p className="text-base leading-8 text-slate-700">
                If the importer buys 1,000 units, the illustrative landed cost
                is ₹670 per unit before any additional domestic handling,
                storage, financing, distribution or selling expenses. The
                business must consider these costs before deciding its selling
                price.
              </p>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Common International Payment Methods
              </h3>

              <div className="my-5 grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Wallet} title="Advance Payment" color="emerald">
                  The buyer pays before the seller dispatches the goods.
                  This protects the seller against non-payment but exposes
                  the buyer to delivery and supplier-performance risk.
                </InfoCard>
                <InfoCard icon={Banknote} title="Open Account" color="blue">
                  The seller ships goods and allows the buyer to pay later
                  under agreed credit terms. This can help buyers but creates
                  greater payment risk for sellers.
                </InfoCard>
                <InfoCard icon={Landmark} title="Letter of Credit" color="violet">
                  A bank undertakes to pay the seller when the specified
                  documentary conditions are met, subject to the credit terms.
                  It can reduce certain payment risks but requires careful
                  document compliance.
                </InfoCard>
                <InfoCard icon={Handshake} title="Documentary Collection" color="amber">
                  Banks handle documents and payment instructions, but do not
                  generally provide the same payment guarantee as a letter
                  of credit.
                </InfoCard>
              </div>

              <RealityBox>
                Payment methods distribute risk differently. Advance payment
                can be risky for a buyer, while open-account terms can be
                risky for a seller. Businesses should assess the trading
                partner, transaction value, country risk and bank arrangements.
              </RealityBox>
            </section>

            {/* 8. Examples */}
            <section id="real-world-examples" className="scroll-mt-8">
              <SectionHeading
                number="08"
                title="Real-World Examples of Import and Export"
                subtitle="See how international trade affects different kinds of businesses."
              />

              <div className="space-y-5">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <PackageCheck size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Example 1: An Indian Tea Exporter
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    A tea-processing company in India receives an order from
                    a distributor in another country. It checks the buyer's
                    requirements, prepares the tea, arranges packaging and
                    shipping, and completes the required export documentation.
                    The overseas distributor imports the tea and sells it
                    through its local distribution network.
                  </p>
                  <p className="mt-3 text-sm font-bold text-emerald-800">
                    Business insight: Exporting allows the producer to reach
                    customers beyond its domestic market.
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <Container size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Example 2: A Manufacturer Importing Components
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    An Indian electronics manufacturer purchases specialised
                    components from an overseas supplier because the required
                    specifications or supply capacity are not readily
                    available from its existing domestic suppliers. The
                    components are imported, checked and used in finished
                    products made for customers.
                  </p>
                  <p className="mt-3 text-sm font-bold text-blue-800">
                    Business insight: Imports can provide access to materials,
                    technology and production inputs that support domestic
                    manufacturing.
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Globe size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Example 3: A Software Services Exporter
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    A software development company in India builds an
                    application for a customer in another country. The
                    overseas customer pays for the service under the agreed
                    contract. This is an example of a service export, even
                    though no physical container or shipment of goods is
                    involved.
                  </p>
                  <p className="mt-3 text-sm font-bold text-violet-800">
                    Business insight: International trade also includes
                    services delivered digitally or through professional work.
                  </p>
                </div>
              </div>
            </section>

            {/* 9. Risks */}
            <section id="risks-and-challenges" className="scroll-mt-8">
              <SectionHeading
                number="09"
                title="What Are the Risks and Challenges in International Trade?"
                subtitle="A profitable order can become costly when a business overlooks international risks."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={Banknote} title="Currency Fluctuations" color="amber">
                  Exchange rates can change between the time a price is agreed
                  and the time payment is made. This can increase costs or
                  reduce the value of export revenue.
                </InfoCard>
                <InfoCard icon={Clock} title="Shipping Delays" color="blue">
                  Port congestion, weather, transport disruption, inspections
                  or documentation problems can delay deliveries.
                </InfoCard>
                <InfoCard icon={ShieldAlert} title="Supplier and Buyer Risk" color="rose">
                  A supplier may deliver defective goods, or a buyer may delay
                  or fail to make payment. Verification and suitable contracts
                  help reduce exposure.
                </InfoCard>
                <InfoCard icon={Scale} title="Regulatory Changes" color="violet">
                  New duties, restrictions, product standards or licensing
                  requirements can change whether a transaction remains
                  practical.
                </InfoCard>
                <InfoCard icon={Package} title="Damage and Loss" color="cyan">
                  Goods can be damaged, lost or mishandled during storage and
                  transport. Packaging, inspection and appropriate insurance
                  are important.
                </InfoCard>
                <InfoCard icon={CircleDollarSign} title="Unexpected Costs" color="emerald">
                  Port charges, storage, demurrage, documentation errors and
                  local delivery costs can reduce the expected profit.
                </InfoCard>
              </div>

              <RealityBox type="warning" title="A Large Order Does Not Guarantee a Large Profit">
                Imagine a seller receives an overseas order worth ₹10 lakh.
                If freight, packaging, insurance, duties borne by the seller,
                currency changes, financing and other costs are not calculated
                properly, the actual margin may be much lower than expected.
                In some cases, the transaction can even produce a loss.
              </RealityBox>
            </section>

            {/* 10. Starting a business */}
            <section id="import-export-business" className="scroll-mt-8">
              <SectionHeading
                number="10"
                title="How Can Someone Start an Import-Export Business?"
                subtitle="A practical starting point is to understand the product, market and compliance requirements before spending money."
              />

              <p className="text-base leading-8 text-slate-700">
                Starting an import-export business requires more than finding
                a product at a low price. A business owner must identify a
                real buyer or supply need, understand the regulations, calculate
                the complete transaction cost and establish reliable trading
                relationships.
              </p>

              <div className="my-7 space-y-4">
                <StepCard
                  number="01"
                  title="Choose a Product or Service"
                  description="Research customer demand, competition, product quality, sourcing options and whether the product or service can legally be traded."
                  color="blue"
                />
                <StepCard
                  number="02"
                  title="Research the Target Country"
                  description="Study customer expectations, market prices, product standards, import restrictions, duties and the practical costs of reaching buyers."
                  color="violet"
                />
                <StepCard
                  number="03"
                  title="Understand Registration and Compliance"
                  description="Check the business registration, tax, customs, trade authorisation and product-specific requirements applicable in your country and for your chosen trade."
                  color="amber"
                />
                <StepCard
                  number="04"
                  title="Verify Trading Partners"
                  description="Check supplier capability, buyer identity, references, payment history and contract terms before making a major commitment."
                  color="emerald"
                />
                <StepCard
                  number="05"
                  title="Calculate the Complete Cost"
                  description="Include product price, transport, insurance, duties, taxes, handling, financing, currency exposure and other transaction expenses."
                  color="blue"
                />
                <StepCard
                  number="06"
                  title="Arrange Logistics and Documentation"
                  description="Work with appropriate freight, customs and banking partners. Prepare the documents and delivery arrangements required for the transaction."
                  color="violet"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Important Considerations for Businesses in India
              </h3>

              <p className="mt-3 text-base leading-8 text-slate-700">
                Businesses operating in India should examine the applicable
                Directorate General of Foreign Trade (DGFT) requirements,
                including the Importer Exporter Code (IEC) where required,
                customs procedures, GST and product-specific rules. Depending
                on the goods, additional approvals or certificates may be
                necessary.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                The applicable requirements should be checked for the exact
                product, transaction and current rules before placing an
                order. A customs broker, freight forwarder, qualified
                accountant or trade professional may help with specialised
                requirements.
              </p>

              <RealityBox type="warning">
                Do not assume that every product can be imported or exported
                freely, or that one registration covers every requirement.
                Product restrictions, licences, standards and tax treatment
                can differ significantly.
              </RealityBox>
            </section>

            {/* 11. Visualization */}
            <section id="import-export-visualization" className="scroll-mt-8">
              <SectionHeading
                number="11"
                title="Practical Visualization: Should You Import This Product?"
                subtitle="Imagine you run a small business and receive an attractive offer from an overseas supplier."
              />

              <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white shadow-lg sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-blue-400/20 px-3 py-1.5 text-xs font-bold text-blue-200">
                      Business Decision Scenario
                    </span>
                    <h3 className="mt-4 text-2xl font-bold">
                      An Overseas Supplier Makes an Offer
                    </h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-200">
                    <Globe2 size={30} />
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
                  You operate a retail business. An overseas supplier offers
                  you 1,000 units of a product at a price that appears much
                  lower than the local market price. You are considering
                  importing the goods for resale.
                </p>

                <div className="my-7 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <Package className="mb-3 text-cyan-300" size={23} />
                    <p className="text-xs text-blue-200">Order Quantity</p>
                    <p className="mt-1 text-2xl font-bold">1,000 Units</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <Banknote className="mb-3 text-violet-300" size={23} />
                    <p className="text-xs text-blue-200">Supplier Offer</p>
                    <p className="mt-1 text-2xl font-bold">Low Price</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <ShoppingCart className="mb-3 text-emerald-300" size={23} />
                    <p className="text-xs text-blue-200">Your Objective</p>
                    <p className="mt-1 text-2xl font-bold">Earn Profit</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-bold text-white">
                    What Should You Check Before Confirming?
                  </h4>

                  <div className="mt-4 space-y-4">
                    {[
                      {
                        title: "Verify the Supplier",
                        text: "Is the supplier genuine? Can it demonstrate product quality, business identity and a reliable delivery record?",
                      },
                      {
                        title: "Calculate the Landed Cost",
                        text: "What will the goods actually cost after freight, insurance, customs duties, taxes and handling?",
                      },
                      {
                        title: "Check Product Rules",
                        text: "Are the goods permitted? Do they require licences, approvals, testing or specific labels?",
                      },
                      {
                        title: "Evaluate the Payment Risk",
                        text: "Is the payment method suitable? What protection do you have if the goods are not delivered or do not match the agreed specifications?",
                      },
                      {
                        title: "Confirm Customer Demand",
                        text: "Can you sell all 1,000 units at a price that covers your costs and produces a reasonable margin?",
                      },
                    ].map((item, index) => (
                      <div key={item.title} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-400/20 text-sm font-bold text-blue-200">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-bold text-white">{item.title}</p>
                          <p className="mt-1 text-sm leading-6 text-blue-100">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={22} />
                    <div>
                      <h4 className="font-bold text-white">The Better Business Decision</h4>
                      <p className="mt-2 text-sm leading-7 text-blue-100">
                        Do not place the order simply because the supplier
                        offers a low price. First verify the supplier, confirm
                        the legal requirements, calculate the complete landed
                        cost and assess whether real customers are likely to
                        buy the product. Proceed only when the commercial
                        opportunity and risks make sense.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-8 text-slate-700">
                The lesson is that international trade is a business decision
                involving several connected factors. A successful importer or
                exporter considers product quality, market demand, logistics,
                regulations, payments and profitability together.
              </p>
            </section>

            {/* Conclusion */}
            <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Lightbulb size={23} />
                </div>
                <h2 className="text-2xl font-bold text-slate-950">
                  Understanding the Bigger Picture
                </h2>
              </div>

              <p className="mt-5 text-base leading-8 text-slate-700">
                Import and export connect businesses, producers and consumers
                across national borders. Imports give businesses access to
                products, materials and services from other markets, while
                exports allow them to reach customers beyond their domestic
                economies.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-700">
                However, international trade involves more than buying and
                selling. Successful transactions depend on reliable partners,
                correct documentation, customs compliance, suitable logistics,
                secure payment arrangements and careful cost calculations.
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-blue-200 pt-5 text-sm font-bold text-blue-800">
                <ArrowRight size={17} />
                Global trade creates opportunities, but preparation and
                informed decisions make those opportunities practical.
              </div>
            </section>

          </article>
        </div>

       
      </div>
    </main>
  );
}
