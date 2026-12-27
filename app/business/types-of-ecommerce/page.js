
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowLeftRight,
  Building2,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Globe,
  Handshake,
  Landmark,
  Laptop,
  Package,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  Users,
  User,
  Wallet,
  Warehouse,
  Factory,
  Network,
  BadgeCheck,
  ChartNoAxesCombined,
  FileText,
  CreditCard,
  Headphones,
  Boxes,
  Tag,
  Globe2,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Types Of E-Commerce With Examples: B2B, B2C, C2C, C2B And More | PriceTag HUB",
  description:
    "Learn the different types of e-commerce with practical business examples. Understand B2B, B2C, C2C, C2B, B2G, G2B, G2C, D2C and marketplace models, how they work and their differences.",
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
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}
      >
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
      <ShieldCheck className="mt-1 shrink-0 text-amber-700" size={21} />
      <div>
        <h3 className="font-bold text-slate-950">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700">{children}</p>
      </div>
    </div>
  </div>
);

const ModelCard = ({
  id,
  code,
  title,
  subtitle,
  seller,
  buyer,
  icon: Icon,
  color = "blue",
  example,
  explanation,
  process,
  advantages,
  challenge,
  suitable,
}) => {
  const colors = {
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      border: "border-blue-200",
      soft: "bg-blue-50",
      badge: "bg-blue-700",
    },
    purple: {
      bg: "bg-purple-100",
      text: "text-purple-700",
      border: "border-purple-200",
      soft: "bg-purple-50",
      badge: "bg-purple-700",
    },
    green: {
      bg: "bg-emerald-100",
      text: "text-emerald-700",
      border: "border-emerald-200",
      soft: "bg-emerald-50",
      badge: "bg-emerald-700",
    },
    amber: {
      bg: "bg-amber-100",
      text: "text-amber-700",
      border: "border-amber-200",
      soft: "bg-amber-50",
      badge: "bg-amber-600",
    },
    rose: {
      bg: "bg-rose-100",
      text: "text-rose-700",
      border: "border-rose-200",
      soft: "bg-rose-50",
      badge: "bg-rose-700",
    },
    cyan: {
      bg: "bg-cyan-100",
      text: "text-cyan-700",
      border: "border-cyan-200",
      soft: "bg-cyan-50",
      badge: "bg-cyan-700",
    },
  };

  const c = colors[color];

  return (
    <article
      id={id}
      className={`scroll-mt-24 overflow-hidden rounded-3xl border ${c.border} bg-white`}
    >
      <div className={`${c.soft} border-b ${c.border} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`rounded-2xl bg-white p-3 ${c.text}`}>
              <Icon size={27} />
            </div>
            <div>
              <p className={`text-sm font-bold uppercase tracking-wider ${c.text}`}>
                {code}
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">
                {title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
            </div>
          </div>
          <span className={`${c.badge} rounded-full px-3 py-1.5 text-xs font-bold text-white`}>
            {code}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="rounded-xl border border-white bg-white p-3 text-center">
            <p className="text-xs text-slate-500">Seller</p>
            <p className="mt-1 text-sm font-bold text-slate-950">{seller}</p>
          </div>
          <ArrowRight className={c.text} size={21} />
          <div className="rounded-xl border border-white bg-white p-3 text-center">
            <p className="text-xs text-slate-500">Buyer</p>
            <p className="mt-1 text-sm font-bold text-slate-950">{buyer}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <h4 className="font-bold text-slate-950">How It Works</h4>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {explanation}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Real-World Example
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            {example}
          </p>
        </div>

        <div>
          <h4 className="font-bold text-slate-950">Typical Transaction Flow</h4>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {process.map((item, index) => (
              <div key={item} className="flex items-center gap-2">
                <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800">
                  {item}
                </span>
                {index !== process.length - 1 && (
                  <ArrowRight size={14} className="text-slate-400" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-emerald-700">
              <CheckCircle2 size={17} />
              Business Opportunity
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {advantages}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-amber-700">
              <ShieldCheck size={17} />
              Practical Challenge
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {challenge}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-600">
            <span className="font-bold text-slate-900">Suitable for: </span>
            {suitable}
          </p>
        </div>
      </div>
    </article>
  );
};

const ComparisonRow = ({ name, seller, buyer, example }) => (
  <tr className="border-b border-slate-200 last:border-0">
    <td className="px-4 py-4 font-bold text-slate-950">{name}</td>
    <td className="px-4 py-4 text-slate-600">{seller}</td>
    <td className="px-4 py-4 text-slate-600">{buyer}</td>
    <td className="px-4 py-4 text-slate-600">{example}</td>
  </tr>
);

export default function TypesOfEcommercePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
              <Network size={16} />
              BUSINESS & COMMERCE
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Types Of <span className="text-blue-700">E-Commerce</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Not every online transaction works the same way. A
              manufacturer selling bulk goods to a retailer operates
              differently from a customer selling a used phone to another
              individual. These relationships define the different types
              of e-commerce.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Explore each model through real business situations,
              transaction flows, practical opportunities and the challenges
              that sellers and buyers must manage.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Business To Business
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Business To Consumer
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-4 py-2 font-bold text-slate-700">
                Consumer Transactions
              </span>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-blue-200 bg-white p-5 shadow-xl shadow-blue-900/10 sm:p-7">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Understand The Participants
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  Who Is Selling To Whom?
                </h2>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Building2 size={25} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-950">Business</p>
                    <p className="text-xs text-slate-500">Company or seller</p>
                  </div>
                  <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-700">
                    B
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-3 text-center">
                    <Users className="mx-auto text-purple-700" size={23} />
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Consumer
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Individual</p>
                    <span className="mt-2 inline-block rounded-md bg-white px-2 py-1 text-xs font-bold text-purple-700">
                      C
                    </span>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                    <Landmark className="mx-auto text-emerald-700" size={23} />
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Government
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Public authority</p>
                    <span className="mt-2 inline-block rounded-md bg-white px-2 py-1 text-xs font-bold text-emerald-700">
                      G
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                      <ArrowLeftRight size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-950">
                        Different Transaction Relationships
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        B2B · B2C · C2C · C2B · B2G · G2C
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 p-3 text-center text-sm font-bold text-white">
                  The Participants Determine The Model
                </div>
              </div>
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
              Navigate the major transaction models and understand where
              each one fits in the real economy.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {[
              ["#understanding-models", "How E-Commerce Models Are Classified"],
              ["#b2b", "Business To Business (B2B)"],
              ["#b2c", "Business To Consumer (B2C)"],
              ["#c2c", "Consumer To Consumer (C2C)"],
              ["#c2b", "Consumer To Business (C2B)"],
              ["#b2g", "Business To Government (B2G)"],
              ["#g2b", "Government To Business (G2B)"],
              ["#g2c", "Government To Consumer (G2C)"],
              ["#d2c", "Direct To Consumer (D2C)"],
              ["#marketplace", "Marketplace-Based E-Commerce"],
              ["#comparison", "Comparison Of E-Commerce Models"],
              ["#choosing-model", "Choosing A Suitable Business Model"],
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
        {/* CLASSIFICATION */}
        <section className="mb-16">
          <SectionHeading
            id="understanding-models"
            eyebrow="01 · THE BASIS OF CLASSIFICATION"
            title="How Are Types Of E-Commerce Classified?"
          >
            E-commerce models are mainly classified by identifying the
            parties participating in a transaction. The letters describe
            who is providing the product, service or commercial value
            and who is receiving it.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Building2} title="B = Business" color="blue">
              A company, manufacturer, retailer, service provider or
              another commercial organization.
            </InfoCard>
            <InfoCard icon={Users} title="C = Consumer" color="purple">
              An individual acting as a buyer, seller or service provider
              in a commercial transaction.
            </InfoCard>
            <InfoCard icon={Landmark} title="G = Government" color="green">
              A government department, public authority or public-sector
              organization participating in digital transactions.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-3xl border border-blue-200 bg-blue-50 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-950">
              Read The Transaction Code
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              The first letter identifies the seller or initiating party
              in the model, while the second identifies the receiving
              party. For example, B2C means Business to Consumer.
            </p>

            <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="rounded-2xl border border-blue-200 bg-white p-4 text-center">
                <Building2 className="mx-auto text-blue-700" size={26} />
                <p className="mt-2 font-bold text-slate-950">B</p>
                <p className="text-xs text-slate-500">Business</p>
              </div>
              <div className="text-center">
                <ArrowRight className="mx-auto text-blue-700" size={23} />
                <span className="mt-1 block text-xs font-bold text-blue-700">
                  Sells To
                </span>
              </div>
              <div className="rounded-2xl border border-purple-200 bg-white p-4 text-center">
                <Users className="mx-auto text-purple-700" size={26} />
                <p className="mt-2 font-bold text-slate-950">C</p>
                <p className="text-xs text-slate-500">Consumer</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm font-bold text-blue-800">
              B2C = Business To Consumer
            </p>
          </div>

          <RealityBox title="The Model Describes The Relationship, Not Just The Website">
            Two businesses may use the same e-commerce platform but operate
            different models. A retailer selling to an individual is B2C,
            while a manufacturer selling bulk supplies to that retailer
            is B2B. The transaction participants matter more than the
            appearance of the website.
          </RealityBox>
        </section>
<AdSlot />
        {/* B2B */}
        <section className="mb-12">
          <SectionHeading
            id="b2b"
            eyebrow="02 · BUSINESS TRANSACTIONS"
            title="1. Business To Business (B2B) E-Commerce"
          >
            B2B e-commerce occurs when one business sells products or
            services to another business through digital channels.
            Transactions often involve bulk orders, repeat purchasing,
            quotations, negotiated prices and longer business relationships.
          </SectionHeading>

          <ModelCard
            code="B2B"
            title="Business To Business"
            subtitle="One business supplies another business"
            seller="Manufacturer"
            buyer="Retailer"
            icon={Factory}
            color="blue"
            explanation="A manufacturer, wholesaler or service provider offers products or services to another company. The buyer may purchase inventory for resale, raw materials for production or services needed for business operations. Orders can be placed through a supplier portal, business marketplace or electronic procurement system."
            example="A furniture manufacturer operates an online ordering portal. Furniture retailers log in, check product catalogues, view business-specific prices and order 50 tables for their stores. The manufacturer confirms the order, prepares the goods and dispatches them to the retailer."
            process={["Supplier Catalogue", "Business Order", "Invoice", "Bulk Delivery"]}
            advantages="Repeat orders, larger transaction values and long-term supplier relationships can make business purchasing more predictable."
            challenge="Business buyers may demand credit periods, negotiated prices, quality checks and reliable delivery schedules. A delayed shipment can interrupt the buyer's operations."
            suitable="Manufacturers, wholesalers, distributors, business service providers and companies purchasing operational supplies."
          />
        </section>

        {/* B2C */}
        <section className="mb-12">
          <SectionHeading
            id="b2c"
            eyebrow="03 · DIRECT CUSTOMER SALES"
            title="2. Business To Consumer (B2C) E-Commerce"
          >
            B2C e-commerce happens when a business sells products or services
            directly to individual customers through an online store,
            mobile application or other digital sales channel.
          </SectionHeading>

          <ModelCard
            code="B2C"
            title="Business To Consumer"
            subtitle="A business sells to an individual customer"
            seller="Online Retailer"
            buyer="Individual"
            icon={ShoppingBag}
            color="purple"
            explanation="The business displays its products or services online. Individual customers browse available options, compare prices, place orders and choose a payment method. The business handles customer communication, order processing, delivery and after-sales support."
            example="A customer visits an online electronics store and orders wireless headphones. The store confirms the order, checks inventory, receives or verifies payment, packs the headphones and arranges delivery to the customer's address."
            process={["Browse Products", "Place Order", "Payment", "Home Delivery"]}
            advantages="A business can reach many individual customers, display its catalogue continuously and use customer feedback to improve its products and services."
            challenge="Customer acquisition, advertising costs, returns, delivery expenses and price competition can make profitability difficult."
            suitable="Retail stores, fashion brands, electronics sellers, grocery businesses, subscription providers and online service companies."
          />
        </section>

        {/* C2C */}
        <section className="mb-12">
          <SectionHeading
            id="c2c"
            eyebrow="04 · INDIVIDUAL-TO-INDIVIDUAL SALES"
            title="3. Consumer To Consumer (C2C) E-Commerce"
          >
            C2C e-commerce occurs when one individual sells a product
            or service to another individual through an online platform.
            The platform often helps users discover listings, communicate
            and complete transactions.
          </SectionHeading>

          <ModelCard
            code="C2C"
            title="Consumer To Consumer"
            subtitle="One individual sells to another individual"
            seller="Individual Seller"
            buyer="Individual Buyer"
            icon={Users}
            color="green"
            explanation="An individual creates a listing for a product or service. Another individual discovers the listing, contacts the seller, discusses the price and completes the purchase. A marketplace may provide messaging, payment assistance, seller profiles or dispute-handling facilities."
            example="A student wants to sell a used laptop after upgrading to a new one. The student lists the laptop on a resale marketplace with photographs, specifications and an asking price. Another person contacts the seller, checks its condition and purchases it."
            process={["Create Listing", "Buyer Inquiry", "Agree On Price", "Complete Sale"]}
            advantages="Individuals can sell unwanted products, recover some of their purchase value and find buyers without operating a traditional retail business."
            challenge="Product condition may be misrepresented, sellers may be difficult to verify and buyers can face payment or delivery fraud. Platform protection also varies."
            suitable="Used products, collectibles, second-hand electronics, furniture, personal belongings and peer-to-peer services."
          />
        </section>

        {/* C2B */}
        <section className="mb-12">
          <SectionHeading
            id="c2b"
            eyebrow="05 · INDIVIDUALS PROVIDING BUSINESS VALUE"
            title="4. Consumer To Business (C2B) E-Commerce"
          >
            C2B e-commerce occurs when an individual offers a product,
            service, content or other commercial value to a business.
            Here, the individual acts as the seller or service provider
            and the company becomes the buyer.
          </SectionHeading>

          <ModelCard
            code="C2B"
            title="Consumer To Business"
            subtitle="An individual provides value to a company"
            seller="Individual Creator"
            buyer="Business"
            icon={BriefcaseBusiness}
            color="amber"
            explanation="An individual offers skills, creative work, professional services, digital assets or other value that a company is willing to purchase. The transaction may happen through freelance platforms, licensing marketplaces or direct online agreements."
            example="A graphic designer creates product illustrations and lists their services on a freelance marketplace. A small publishing company discovers the designer, agrees on a project price and purchases the design service through the platform."
            process={["Offer Service", "Business Request", "Agree On Terms", "Deliver Work"]}
            advantages="Individuals can reach business clients, work with organizations beyond their local area and earn from specialized skills or creative assets."
            challenge="Finding consistent clients, proving expertise, negotiating fair rates and managing revisions or delayed payments can be difficult."
            suitable="Freelancers, photographers, designers, writers, consultants, creators and individuals licensing digital content."
          />
        </section>

        {/* B2G */}
        <section className="mb-12">
          <SectionHeading
            id="b2g"
            eyebrow="06 · BUSINESS AND PUBLIC PROCUREMENT"
            title="5. Business To Government (B2G) E-Commerce"
          >
            B2G e-commerce involves businesses supplying products or
            services to government departments and public authorities
            through digital procurement, tendering and purchasing systems.
          </SectionHeading>

          <ModelCard
            code="B2G"
            title="Business To Government"
            subtitle="A company supplies a government organization"
            seller="Business Supplier"
            buyer="Government Department"
            icon={Landmark}
            color="cyan"
            explanation="Government organizations publish procurement requirements, invite eligible suppliers and evaluate submitted offers through digital systems. A business may register, submit a quotation or tender, meet qualification requirements and fulfil the awarded contract."
            example="A government school department needs computers for several schools. It publishes a procurement requirement through an official purchasing portal. Eligible technology suppliers submit bids, and the selected supplier delivers the equipment according to the contract."
            process={["Tender Published", "Supplier Bids", "Evaluation", "Contract Delivery"]}
            advantages="Digital procurement can make opportunities more accessible to registered suppliers and create a documented purchasing process."
            challenge="Businesses must meet eligibility conditions, technical specifications, documentation, pricing requirements and contract deadlines. Winning a tender is not guaranteed."
            suitable="IT companies, infrastructure contractors, equipment suppliers, consulting firms and companies providing public-sector services."
          />
        </section>

        {/* G2B */}
        <section className="mb-12">
          <SectionHeading
            id="g2b"
            eyebrow="07 · DIGITAL GOVERNMENT SERVICES FOR BUSINESSES"
            title="6. Government To Business (G2B) E-Commerce"
          >
            G2B describes digital interactions in which government
            organizations provide services, information, approvals or
            facilities to businesses through online systems. It is broader
            than ordinary product selling and is commonly discussed
            alongside digital government services.
          </SectionHeading>

          <ModelCard
            code="G2B"
            title="Government To Business"
            subtitle="A public authority provides digital services to a business"
            seller="Government"
            buyer="Business"
            icon={Building2}
            color="rose"
            explanation="Businesses use government portals to complete registrations, submit statutory information, apply for licences, pay applicable fees and access official services. These interactions reduce the need for some paper-based or in-person processes."
            example="A newly established manufacturing company uses an official government portal to apply for a required business registration, submit documents, track its application and receive updates online."
            process={["Access Portal", "Submit Details", "Verification", "Service Or Approval"]}
            advantages="Online services can save administrative time, improve application tracking and make official business information easier to access."
            challenge="Requirements can vary by department and jurisdiction. Incorrect documentation, eligibility issues or portal problems can delay applications."
            suitable="Companies applying for licences, registrations, tax services, compliance facilities and government-related business support."
          />
          <RealityBox title="G2B Is Not Always A Commercial Sale">
            A business paying a government fee or applying for an approval
            is participating in a digital government interaction. The
            relationship is often grouped under G2B, but it should not be
            confused with a normal online retail purchase.
          </RealityBox>
        </section>

        {/* G2C */}
        <section className="mb-12">
          <SectionHeading
            id="g2c"
            eyebrow="08 · DIGITAL PUBLIC SERVICES"
            title="7. Government To Consumer (G2C) E-Commerce"
          >
            G2C refers to government organizations providing digital
            services directly to citizens or individuals. It is often
            treated as part of electronic government rather than
            conventional commercial e-commerce.
          </SectionHeading>

          <ModelCard
            code="G2C"
            title="Government To Consumer"
            subtitle="Government provides a digital service to an individual"
            seller="Government"
            buyer="Citizen"
            icon={Landmark}
            color="green"
            explanation="Individuals access government websites or applications to request services, submit information, make applicable payments, check application status or obtain official documents. The government acts as the service provider."
            example="A citizen applies online for an official certificate through a government service portal. The applicant fills in the required details, uploads supporting documents, pays any applicable fee and tracks the application."
            process={["Open Portal", "Submit Application", "Verification", "Receive Service"]}
            advantages="Citizens can access certain public services without repeatedly visiting government offices, and digital status tracking can improve convenience."
            challenge="Digital access, language barriers, technical issues, identity verification and document requirements may make services difficult for some users."
            suitable="Online certificates, public-service applications, utility-related services, official document requests and government information services."
          />
        </section>

        {/* D2C */}
        <section className="mb-12">
          <SectionHeading
            id="d2c"
            eyebrow="09 · BRAND-OWNED SALES CHANNELS"
            title="8. Direct To Consumer (D2C) E-Commerce"
          >
            D2C is a business approach in which a brand sells directly
            to end customers instead of depending entirely on traditional
            intermediaries such as distributors and retailers. It is
            generally considered a direct-sales approach within B2C
            e-commerce rather than a completely separate participant category.
          </SectionHeading>

          <ModelCard
            code="D2C"
            title="Direct To Consumer"
            subtitle="A brand sells directly to its end customer"
            seller="Brand / Manufacturer"
            buyer="Individual Customer"
            icon={Store}
            color="purple"
            explanation="A brand operates its own website or application and sells directly to customers. It can manage product presentation, customer communication, pricing, order information and the relationship after the sale. The brand may still use external warehouses and delivery partners."
            example="A skincare manufacturer launches its own online store. Customers purchase products directly from the brand, receive order confirmations and get product support from the brand's customer service team."
            process={["Brand Website", "Direct Order", "Brand Fulfilment", "Customer Relationship"]}
            advantages="The brand gains greater control over its online customer experience, product presentation and direct customer feedback."
            challenge="The brand must attract customers, manage fulfilment, handle support and build trust without relying entirely on a retailer's existing customer base."
            suitable="Manufacturers, emerging consumer brands, skincare companies, clothing labels and businesses building a direct customer relationship."
          />

          <div className="mt-5 rounded-2xl border border-purple-200 bg-purple-50 p-5">
            <h3 className="font-bold text-slate-950">
              D2C And B2C: What Is The Difference?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              B2C describes a business selling to an individual consumer.
              D2C focuses on the brand's direct route to that consumer,
              often through its own sales channel. Therefore, D2C is
              commonly a form of B2C, not a completely unrelated model.
            </p>
          </div>
        </section>
<AdSlot />
        {/* MARKETPLACE */}
        <section className="mb-16">
          <SectionHeading
            id="marketplace"
            eyebrow="10 · HOW ONLINE SELLERS REACH BUYERS"
            title="9. Marketplace-Based E-Commerce"
          >
            An online marketplace is a digital platform that brings
            multiple sellers and buyers together. It provides a shared
            place where products or services can be discovered and
            transactions can be facilitated.
          </SectionHeading>

          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700">
                  <Store size={25} />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  How A Marketplace Operates
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  ["Multiple Sellers", "Different businesses or individuals list their products."],
                  ["Shared Platform", "The marketplace displays listings and helps buyers discover products."],
                  ["Customer Order", "A buyer selects a listing and places an order."],
                  ["Seller Fulfilment", "The seller or an approved fulfilment partner processes delivery."],
                ].map(([title, description], index) => (
                  <div key={title} className="flex items-start gap-3 rounded-xl bg-white p-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-950">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                  <Network size={25} />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  A Practical Example
                </h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Imagine a customer searching for a study desk on a large
                online marketplace. The platform shows products from
                several sellers, allowing the customer to compare prices,
                ratings, delivery estimates and product descriptions.
                The customer chooses one seller and places an order.
              </p>

              <div className="mt-5 rounded-2xl bg-purple-50 p-4">
                <p className="text-sm font-bold text-purple-800">
                  What Does The Marketplace Do?
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  It provides the digital environment, product discovery,
                  order coordination and possibly payment or dispute
                  services. Depending on its business arrangement,
                  it may charge sellers commissions, subscription fees
                  or other platform charges.
                </p>
              </div>

              <RealityBox title="A Marketplace Is Not The Same As A Transaction Model">
                A marketplace is a sales platform or channel, not a
                separate seller-to-buyer relationship code. A business
                selling to an individual through a marketplace can still
                be B2C. An individual selling a used item to another
                individual through the same platform can be C2C.
              </RealityBox>
            </div>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="mb-16">
          <SectionHeading
            id="comparison"
            eyebrow="11 · QUICK COMPARISON"
            title="Compare The Different E-Commerce Models"
          >
            This comparison helps identify each model by looking at
            the participating parties and the kind of transaction involved.
          </SectionHeading>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-4 font-bold text-slate-950">Model</th>
                  <th className="px-4 py-4 font-bold text-slate-950">Seller / Provider</th>
                  <th className="px-4 py-4 font-bold text-slate-950">Buyer / Receiver</th>
                  <th className="px-4 py-4 font-bold text-slate-950">Example</th>
                </tr>
              </thead>
              <tbody>
                <ComparisonRow name="B2B" seller="Business" buyer="Business" example="Manufacturer to retailer" />
                <ComparisonRow name="B2C" seller="Business" buyer="Consumer" example="Online retail store" />
                <ComparisonRow name="C2C" seller="Consumer" buyer="Consumer" example="Used phone sale" />
                <ComparisonRow name="C2B" seller="Consumer" buyer="Business" example="Freelancer to company" />
                <ComparisonRow name="B2G" seller="Business" buyer="Government" example="Supplier to department" />
                <ComparisonRow name="G2B" seller="Government" buyer="Business" example="Online business registration" />
                <ComparisonRow name="G2C" seller="Government" buyer="Consumer" example="Online public certificate service" />
                <ComparisonRow name="D2C" seller="Brand" buyer="Consumer" example="Brand's own online store" />
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Note: D2C describes a direct-sales approach, while marketplace
            describes a platform or channel. They are not separate
            participant categories in the same way as B2B or C2C.
          </p>
        </section>

        {/* CHOOSING */}
        <section className="mb-16">
          <SectionHeading
            id="choosing-model"
            eyebrow="12 · APPLYING THE CONCEPT"
            title="How Does A Business Choose An E-Commerce Model?"
          >
            The appropriate model depends on what the business sells,
            who its intended buyers are, how transactions are handled
            and what resources it can manage.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Factory} title="Selling In Bulk To Retailers" color="blue">
              A manufacturer may use B2B because its main customers
              are wholesalers, distributors and retailers.
            </InfoCard>
            <InfoCard icon={ShoppingBag} title="Selling To Individual Buyers" color="purple">
              A clothing store may use B2C through its online store
              or a marketplace.
            </InfoCard>
            <InfoCard icon={User} title="Selling Personal Items" color="green">
              An individual may use C2C to sell used furniture,
              electronics or personal belongings.
            </InfoCard>
            <InfoCard icon={BriefcaseBusiness} title="Providing Professional Skills" color="amber">
              A designer or consultant may use C2B to provide
              services to companies.
            </InfoCard>
            <InfoCard icon={Landmark} title="Supplying Public Organizations" color="cyan">
              A qualified supplier may participate in B2G procurement
              to fulfil public-sector requirements.
            </InfoCard>
            <InfoCard icon={Globe} title="Building A Direct Brand" color="rose">
              A manufacturer may adopt D2C to develop its own online
              sales channel and customer relationship.
            </InfoCard>
          </div>

          <RealityBox title="One Business Can Use More Than One Model">
            A manufacturer may sell bulk products to retailers through
            B2B transactions while also selling individual products
            through its own website using D2C. It may also list products
            on a third-party marketplace. These approaches can coexist
            as part of the same business strategy.
          </RealityBox>
        </section>
<AdSlot />
        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="scroll-mt-24">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              PUTTING IT INTO PRACTICE
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Imagine You Are Starting An Online Furniture Business
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              You manufacture wooden furniture and want to expand your
              business online. Your next decision is not simply which
              website to build. You must decide who you want to sell to
              and how you will reach those buyers.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white sm:p-8">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest text-blue-300">
                  BUSINESS MODEL DECISION
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  One Furniture Business. Different Buyers.
                </h3>
              </div>
              <div className="rounded-xl bg-white/10 p-3 text-blue-200">
                <Factory size={27} />
              </div>
            </div>

            {/* BUSINESS */}
            <div className="mx-auto max-w-sm rounded-2xl border border-blue-300/30 bg-blue-500/15 p-5 text-center">
              <Factory className="mx-auto mb-3 text-blue-300" size={29} />
              <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Your Business
              </p>
              <h4 className="mt-1 text-lg font-bold text-white">
                Furniture Manufacturer
              </h4>
              <p className="mt-2 text-sm text-blue-100">
                You produce tables, chairs and cupboards.
              </p>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown className="text-blue-300" size={25} />
            </div>

            {/* BUYER OPTIONS */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4">
                <div className="flex items-center gap-3">
                  <Building2 className="text-blue-300" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase text-blue-300">
                      Option 01 · B2B
                    </p>
                    <h4 className="font-bold text-white">
                      Supply Furniture To Retailers
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  A furniture shop orders 40 tables from you for resale.
                </p>
                <p className="mt-3 rounded-xl bg-white/10 p-3 text-sm font-bold text-white">
                  Your Action: Create a business catalogue, offer bulk
                  pricing and coordinate wholesale delivery.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-300/20 bg-purple-400/10 p-4">
                <div className="flex items-center gap-3">
                  <Users className="text-purple-300" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase text-purple-300">
                      Option 02 · B2C
                    </p>
                    <h4 className="font-bold text-white">
                      Sell Directly To Customers
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  A family orders a dining table through your online store.
                </p>
                <p className="mt-3 rounded-xl bg-white/10 p-3 text-sm font-bold text-white">
                  Your Action: Display product details, manage individual
                  orders and arrange home delivery.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
                <div className="flex items-center gap-3">
                  <Globe2 className="text-emerald-300" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase text-emerald-300">
                      Option 03 · D2C
                    </p>
                    <h4 className="font-bold text-white">
                      Build Your Own Brand Store
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Customers discover and purchase furniture directly
                  from your brand's website.
                </p>
                <p className="mt-3 rounded-xl bg-white/10 p-3 text-sm font-bold text-white">
                  Your Action: Build brand recognition, manage direct
                  orders and maintain customer relationships.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
                <div className="flex items-center gap-3">
                  <Landmark className="text-amber-300" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase text-amber-300">
                      Option 04 · B2G
                    </p>
                    <h4 className="font-bold text-white">
                      Supply Furniture To Government
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  A government department needs desks and chairs for
                  a public office.
                </p>
                <p className="mt-3 rounded-xl bg-white/10 p-3 text-sm font-bold text-white">
                  Your Action: Review tender requirements, submit an
                  eligible bid and fulfil the awarded contract.
                </p>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown className="text-blue-300" size={25} />
            </div>

            <div className="rounded-2xl border border-emerald-300/30 bg-emerald-400/15 p-5 text-center">
              <CheckCircle2
                className="mx-auto mb-3 text-emerald-300"
                size={29}
              />
              <h4 className="font-bold text-white">
                Choose The Model That Matches Your Customers
              </h4>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                You can serve retailers, individual buyers and public
                organizations through different channels. The right
                arrangement depends on your production capacity, pricing,
                delivery capabilities and business objectives.
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-white/5 p-4">
              <p className="text-sm leading-6 text-blue-100">
                <span className="font-bold text-white">
                  The practical lesson:
                </span>{" "}
                E-commerce models help a business understand who it is
                serving and how commercial transactions are structured.
                Choosing the model is a business decision, not just
                a website-design decision.
              </p>
            </div>
          </div>
        </section>

    
      </div>
    </main>
  );
}
