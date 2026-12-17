
import {
  Factory,
  Store,
  BriefcaseBusiness,
  Building2,
  Users,
  Wallet,
  TrendingUp,
  ShieldCheck,
  BadgeCheck,
  Landmark,
  FileCheck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  IndianRupee,
  ChartNoAxesCombined,
  Boxes,
  Truck,
  ShoppingBag,
  Laptop,
  Handshake,
  Banknote,
  ClipboardCheck,
  Scale,
  Globe,
  CircleHelp,
  Target,
  FileText,
  Coins,
  Settings,
  Clock,
  Network,
  UserRound,
  Gavel,
  Search,
  FactoryIcon,Eye
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is MSME? Meaning, Types, Limits, Registration & Benefits",
  description:
    "Understand MSME in India, its meaning, Micro Small and Medium categories, revised 2025 investment and turnover limits, Udyam Registration, government benefits and real-world business examples.",
  keywords: [
    "what is MSME",
    "MSME meaning",
    "MSME full form",
    "types of MSME",
    "micro small medium enterprise",
    "MSME classification 2025",
    "MSME investment and turnover limit",
    "Udyam registration",
    "MSME benefits in India",
    "small business registration India",
  ],
  alternates: {
    canonical: "/business/what-is-msme",
  },
};

const topics = [
  ["meaning", "What Is MSME?"],
  ["types", "Three Types of MSMEs"],
  ["classification", "Classification Limits"],
  ["criteria", "How Classification Works"],
  ["examples", "Real Business Examples"],
  ["registration", "Udyam Registration"],
  ["benefits", "Benefits and Opportunities"],
  ["finance", "Finance and Government Support"],
  ["payments", "Delayed Payment Protection"],
  ["reality", "Common Misunderstandings"],
  ["challenges", "Challenges of MSMEs"],
  ["visualization", "A Real-Life Business Situation"],
];

function SectionHeading({ icon: Icon, eyebrow, children }) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-700">
        <Icon size={17} />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    green: "bg-emerald-50 text-emerald-700",
    orange: "bg-orange-50 text-orange-700",
    cyan: "bg-cyan-50 text-cyan-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={22} />
      </div>
      <h3 className="mb-2 font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function Note({ children, type = "info" }) {
  const styles = {
    info: "border-blue-200 bg-blue-50",
    warning: "border-amber-200 bg-amber-50",
    reality: "border-purple-200 bg-purple-50",
    success: "border-emerald-200 bg-emerald-50",
  };

  const icons = {
    info: Lightbulb,
    warning: AlertTriangle,
    reality: CircleHelp,
    success: CheckCircle2,
  };

  const Icon = icons[type];

  return (
    <div className={`my-6 flex gap-3 rounded-xl border p-4 ${styles[type]}`}>
      <Icon className="mt-1 shrink-0 text-slate-700" size={19} />
      <div className="text-sm leading-7 text-slate-700">
        {children}
      </div>
    </div>
  );
}

function StepCard({ number, icon: Icon, title, description, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
      <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
        <Icon size={23} />
      </div>
      <span className="text-xs font-bold text-blue-600">{number}</span>
      <h3 className="mt-1 text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default function WhatIsMSMEPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-9 lg:p-12">
          <div className="grid items-center gap-9 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Factory size={15} />
                BUSINESS & ECONOMY
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                What Is{" "}
                <span className="text-blue-700">MSME?</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                Behind the products we use, shops we visit and services
                we depend on are millions of smaller businesses.
                MSME is the framework through which India recognises
                and supports Micro, Small and Medium Enterprises.
                Understand how these businesses are classified,
                how they operate and why their recognition matters.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">Micro</p>
                  <p className="text-xs text-slate-500">Small-scale operations</p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">Small</p>
                  <p className="text-xs text-slate-500">Growing enterprises</p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
                  <p className="text-xl font-bold text-blue-700">Medium</p>
                  <p className="text-xs text-slate-500">Larger enterprises</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Indian framework: Micro, Small and Medium Enterprises
                Development Act, 2006. Classification limits revised
                with effect from 1 April 2025.
              </p>
            </div>

            {/* HERO DIAGRAM */}
            <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  India's Business Ecosystem
                </h2>
                <Network size={20} className="text-blue-600" />
              </div>

              <div className="mx-auto max-w-[190px] rounded-2xl bg-blue-700 p-4 text-center text-white shadow-lg">
                <Building2 size={30} className="mx-auto mb-2" />
                <p className="font-bold">MSME Sector</p>
                <p className="mt-1 text-xs text-blue-100">
                  Business ecosystem
                </p>
              </div>

              <div className="mx-auto h-8 w-0.5 bg-blue-200" />

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-blue-50 p-3 text-center">
                  <Store className="mx-auto mb-2 text-blue-700" size={22} />
                  <p className="text-xs font-bold text-slate-800">Micro</p>
                </div>
                <div className="rounded-xl bg-purple-50 p-3 text-center">
                  <Factory className="mx-auto mb-2 text-purple-700" size={22} />
                  <p className="text-xs font-bold text-slate-800">Small</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3 text-center">
                  <Building2 className="mx-auto mb-2 text-emerald-700" size={22} />
                  <p className="text-xs font-bold text-slate-800">Medium</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center">
                <p className="text-sm font-bold text-blue-800">
                  Production · Services · Employment
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Different business sizes contributing to the economy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mt-7 hidden rounded-2xl border border-slate-200 bg-white p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <Target size={19} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            A structured learning guide to understand the MSME ecosystem.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map(([id, label], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{label}</span>
                <ArrowUpRight size={14} className="ml-auto shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 1 */}
        <section id="meaning" className="scroll-mt-24 py-12">
          <SectionHeading icon={Building2} eyebrow="01 · THE BASIC IDEA">
            What Is MSME?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            MSME stands for <strong>Micro, Small and Medium Enterprises</strong>.
            It is a category used by the Indian government to identify
            and classify eligible enterprises according to their
            investment in plant and machinery or equipment and their
            annual turnover.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            These enterprises operate across manufacturing, services
            and other permitted business activities. They may include
            a neighbourhood manufacturer, a furniture workshop,
            a software service provider, a food-processing unit
            or a growing industrial business.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-2">
            <InfoCard icon={Factory} title="Manufacturing Businesses" color="blue">
              Enterprises that make or process physical products,
              such as garments, furniture, machinery parts,
              packaged food and electrical components.
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="Service Businesses" color="purple">
              Enterprises that provide services, such as IT support,
              consultancy, repair, design, logistics and professional
              business services.
            </InfoCard>
          </div>

          <Note>
            MSME is not a particular type of company. A qualifying
            enterprise may operate as a proprietorship, partnership,
            LLP or company, depending on its legal structure and
            applicable eligibility requirements.
          </Note>
        </section>
<AdSlot/>
        {/* SECTION 2 */}
        <section id="types" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Boxes} eyebrow="02 · THREE CATEGORIES">
            What Are the Three Types of MSMEs?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            The MSME framework divides eligible enterprises into
            three categories. These categories help distinguish
            different levels of business investment and turnover.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Store size={24} />
              </div>
              <h3 className="text-xl font-bold text-blue-900">
                Micro Enterprise
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The smallest category under the MSME classification.
                It may include a local workshop, small food-processing
                business, tailoring unit or independent service provider.
              </p>
              <div className="mt-4 rounded-xl bg-white p-3">
                <p className="text-xs text-slate-500">Investment limit</p>
                <p className="font-bold text-blue-700">₹2.5 crore</p>
                <p className="mt-2 text-xs text-slate-500">Turnover limit</p>
                <p className="font-bold text-blue-700">₹10 crore</p>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 text-white">
                <Factory size={24} />
              </div>
              <h3 className="text-xl font-bold text-purple-900">
                Small Enterprise
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A business with greater operational capacity, such as
                a growing manufacturing unit, regional packaging
                company or established service provider.
              </p>
              <div className="mt-4 rounded-xl bg-white p-3">
                <p className="text-xs text-slate-500">Investment limit</p>
                <p className="font-bold text-purple-700">₹25 crore</p>
                <p className="mt-2 text-xs text-slate-500">Turnover limit</p>
                <p className="font-bold text-purple-700">₹100 crore</p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Building2 size={24} />
              </div>
              <h3 className="text-xl font-bold text-emerald-900">
                Medium Enterprise
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A comparatively larger enterprise with substantial
                production, equipment, employees or service operations
                that remains within the prescribed medium limits.
              </p>
              <div className="mt-4 rounded-xl bg-white p-3">
                <p className="text-xs text-slate-500">Investment limit</p>
                <p className="font-bold text-emerald-700">₹125 crore</p>
                <p className="mt-2 text-xs text-slate-500">Turnover limit</p>
                <p className="font-bold text-emerald-700">₹500 crore</p>
              </div>
            </div>
          </div>

          <Note type="reality">
            A medium enterprise can be a substantial industrial or
            service business. MSME does not necessarily mean a tiny
            shop or a business with only a few employees.
          </Note>
        </section>

        {/* SECTION 3 */}
        <section id="classification" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={ChartNoAxesCombined} eyebrow="03 · OFFICIAL LIMITS">
            MSME Classification Limits in India
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            The Government of India revised the classification
            thresholds in 2025. The revised limits became effective
            on 1 April 2025 and apply to both manufacturing and
            service enterprises.
          </p>

          <div className="my-7 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Category</th>
                  <th className="p-4 font-bold">Investment</th>
                  <th className="p-4 font-bold">Annual Turnover</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="bg-blue-50/60">
                  <td className="p-4 font-bold text-blue-800">Micro</td>
                  <td className="p-4">Not more than ₹2.5 crore</td>
                  <td className="p-4">Not more than ₹10 crore</td>
                </tr>
                <tr className="bg-purple-50/60">
                  <td className="p-4 font-bold text-purple-800">Small</td>
                  <td className="p-4">Not more than ₹25 crore</td>
                  <td className="p-4">Not more than ₹100 crore</td>
                </tr>
                <tr className="bg-emerald-50/60">
                  <td className="p-4 font-bold text-emerald-800">Medium</td>
                  <td className="p-4">Not more than ₹125 crore</td>
                  <td className="p-4">Not more than ₹500 crore</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-900">
              Why Were the Limits Revised?
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              As businesses grow, they need to purchase more machinery,
              employ additional people and increase production.
              Earlier limits could make growing enterprises move
              out of MSME classification relatively quickly.
              Higher thresholds allow more room for business expansion
              while remaining within the MSME framework.
            </p>
          </div>
        </section>

        {/* SECTION 4 */}
        <section id="criteria" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Scale} eyebrow="04 · HOW CLASSIFICATION WORKS">
            How Are Businesses Classified as MSMEs?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            The government uses a composite classification system.
            This means investment and annual turnover are considered
            together. Meeting only one limit is not enough to determine
            the category.
          </p>

          <div className="my-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="mb-5 font-bold text-slate-900">
              Two Factors Determine the Category
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Settings size={22} />
                </div>
                <h4 className="font-bold text-slate-900">
                  1. Investment
                </h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Investment in plant and machinery or equipment,
                  calculated under the prescribed government rules.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-white p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <IndianRupee size={22} />
                </div>
                <h4 className="font-bold text-slate-900">
                  2. Annual Turnover
                </h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The enterprise's turnover calculated under
                  the applicable MSME classification rules.
                </p>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowRight className="rotate-90 text-blue-600" size={24} />
            </div>

            <div className="rounded-2xl bg-blue-700 p-5 text-center text-white">
              <ChartNoAxesCombined className="mx-auto mb-2" size={26} />
              <h4 className="font-bold">Combined Assessment</h4>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                Both figures are considered to identify the applicable
                MSME category.
              </p>
            </div>
          </div>

          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Understand It With a Business Example
          </h3>

          <div className="rounded-2xl border border-slate-200 p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-xs text-slate-500">Business investment</p>
                <p className="mt-2 text-xl font-bold text-blue-700">
                  ₹1.5 Cr
                </p>
              </div>
              <div className="rounded-xl bg-purple-50 p-4">
                <p className="text-xs text-slate-500">Annual turnover</p>
                <p className="mt-2 text-xl font-bold text-purple-700">
                  ₹8 Cr
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={19} />
                <p className="font-bold">Within Micro Limits</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Both figures are within the micro-enterprise limits.
                Assuming the figures are correctly determined under
                the applicable rules, this enterprise falls within
                the micro category.
              </p>
            </div>
          </div>

          <Note type="warning">
            Crossing the ceiling for either investment or turnover
            moves an enterprise into the next higher category.
            Moving down to a lower category requires falling below
            the relevant limits for both criteria. The rules also
            aggregate investment and turnover for units associated
            with the same PAN, as prescribed.
          </Note>

          <div className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">
              Important Calculation Details
            </h3>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={17} />
                Investment is assessed using the prescribed plant,
                machinery and equipment calculation rules.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={17} />
                Export turnover is excluded when calculating turnover
                for MSME classification.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={17} />
                Multiple GSTINs associated with the same PAN are
                considered together under the prescribed aggregation rules.
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 5 */}
        <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Factory} eyebrow="05 · EVERYDAY BUSINESS">
            Real-World Examples of MSMEs
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            MSMEs are not limited to factories. They are present in
            everyday economic activity, from manufacturing products
            to delivering services to other businesses.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={ShoppingBag} title="Clothing Manufacturer" color="blue">
              A unit producing uniforms, shirts or garments and
              supplying them to retailers and wholesalers.
            </InfoCard>

            <InfoCard icon={Laptop} title="IT Services Company" color="purple">
              A small software development team building websites,
              business applications and digital systems.
            </InfoCard>

            <InfoCard icon={Boxes} title="Food Processing Unit" color="orange">
              A business producing packaged spices, snacks,
              bakery products or processed foods.
            </InfoCard>

            <InfoCard icon={Truck} title="Logistics Business" color="green">
              A transport or delivery service supporting local
              manufacturers and distributors.
            </InfoCard>

            <InfoCard icon={Settings} title="Machine Workshop" color="cyan">
              A workshop manufacturing machine components,
              repairing equipment or providing fabrication services.
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="Consultancy Firm" color="rose">
              An eligible service enterprise offering accounting,
              design, technical or business consultancy.
            </InfoCard>
          </div>

          <Note>
            These are illustrative business examples, not automatic
            MSME classifications. Each enterprise must satisfy
            the applicable investment and turnover requirements.
          </Note>
        </section>
<AdSlot />
        {/* SECTION 6 */}
        <section id="registration" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={FileCheck} eyebrow="06 · FORMAL RECOGNITION">
            What Is Udyam Registration?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            Udyam Registration is the official online registration
            system through which eligible enterprises obtain formal
            MSME recognition from the Ministry of Micro, Small and
            Medium Enterprises.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Once registration is successfully completed, the
            enterprise receives a permanent Udyam Registration
            Number and an electronic Udyam Registration Certificate.
            Its classification can be updated based on relevant
            government data and the applicable rules.
          </p>

          <div className="my-7 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-7">
            <div className="mb-5 flex items-center gap-2">
              <BadgeCheck className="text-blue-700" size={22} />
              <h3 className="font-bold text-slate-900">
                How Udyam Registration Works
              </h3>
            </div>

            <div className="space-y-3">
              {[
                ["01", "Visit the official portal", "Use the Government of India's Udyam Registration website."],
                ["02", "Provide required details", "Complete the identity, business and other applicable information."],
                ["03", "Complete verification", "The system uses applicable Aadhaar, PAN and GST-linked information."],
                ["04", "Receive registration", "A successful application receives a permanent Udyam number and certificate."],
              ].map((step) => (
                <div key={step[0]} className="flex gap-4 rounded-xl bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
                    {step[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{step[1]}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {step[2]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={IndianRupee} title="Free Registration" color="green">
              The official Udyam Registration process is free of cost.
              No private intermediary is required to obtain the
              government registration.
            </InfoCard>

            <InfoCard icon={FileText} title="Paperless Process" color="blue">
              Registration is based on self-declaration and
              government-linked verification. Documents are not
              generally required to be uploaded during registration.
            </InfoCard>
          </div>

          <Note type="warning">
            Do not confuse Udyam Registration with GST registration,
            company incorporation, a trade licence or a general
            business licence. These are different registrations
            serving different legal purposes.
          </Note>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">
              Official Registration Website
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Always use the government portal rather than paying
              an unofficial website for basic Udyam registration.
            </p>
            <a
              href="https://udyamregistration.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Visit Udyam Registration <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* SECTION 7 */}
        <section id="benefits" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={ShieldCheck} eyebrow="07 · BUSINESS OPPORTUNITIES">
            What Are the Benefits of MSME Recognition?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            MSME recognition can help eligible businesses access
            government support programmes, institutional finance
            and specific legal protections. The exact benefits
            depend on the enterprise's category and the conditions
            of each scheme.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Landmark} title="Institutional Credit" color="blue">
              Registered enterprises may access relevant lending
              and priority-sector financing channels.
            </InfoCard>

            <InfoCard icon={Handshake} title="Government Procurement" color="purple">
              Eligible enterprises can participate in applicable
              public procurement opportunities and related schemes.
            </InfoCard>

            <InfoCard icon={Clock} title="Payment Protection" color="green">
              Eligible micro and small enterprises receive
              statutory protection against delayed payments.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Growth Support" color="orange">
              Various schemes support entrepreneurship,
              expansion, technology and capacity development.
            </InfoCard>

            <InfoCard icon={BadgeCheck} title="Certification Support" color="cyan">
              Certain programmes assist with quality certification,
              standards and productivity improvements.
            </InfoCard>

            <InfoCard icon={Globe} title="Market Development" color="rose">
              Eligible programmes may support exhibitions,
              marketing, exports and market access.
            </InfoCard>
          </div>

          <Note type="reality">
            An Udyam certificate is not a guarantee of a bank loan,
            government contract, subsidy or tax exemption.
            Each benefit has its own eligibility rules, application
            process and approval requirements.
          </Note>
        </section>

        {/* SECTION 8 */}
        <section id="finance" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Wallet} eyebrow="08 · FINANCING AND SUPPORT">
            How Do MSMEs Get Financial Support?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            A small business may have customers and orders but still
            struggle to purchase raw materials, maintain inventory
            or pay employees before receiving customer payments.
            This creates a working-capital requirement.
          </p>

          <div className="my-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="mb-5 font-bold text-slate-900">
              How Business Finance Supports Operations
            </h3>

            <div className="grid gap-3 sm:grid-cols-3">
              <StepCard
                number="01"
                icon={Banknote}
                title="Financial Support"
                description="Loan, credit facility or eligible scheme"
                color="bg-blue-100 text-blue-700"
              />
              <StepCard
                number="02"
                icon={Boxes}
                title="Business Needs"
                description="Raw materials, equipment and working capital"
                color="bg-purple-100 text-purple-700"
              />
              <StepCard
                number="03"
                icon={TrendingUp}
                title="Operations"
                description="Production, delivery and expansion"
                color="bg-emerald-100 text-emerald-700"
              />
            </div>
          </div>

          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Examples of Government Support Programmes
          </h3>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">
                Credit Guarantee Scheme for Micro and Small Enterprises
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The CGTMSE framework helps eligible lending institutions
                provide collateral-free or reduced-collateral credit
                facilities to eligible micro and small enterprises
                through a credit guarantee mechanism.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">
                Prime Minister's Employment Generation Programme
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                PMEGP is a credit-linked subsidy programme supporting
                eligible entrepreneurs in establishing new
                micro-enterprises in the non-farm sector.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">
                Public Procurement Support
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Government procurement policies provide specific
                opportunities and provisions for eligible MSEs
                participating in public procurement.
              </p>
            </div>
          </div>

          <Note type="warning">
            These programmes are not automatic cash payments.
            Loan eligibility, project viability, scheme guidelines,
            bank assessment and other conditions determine actual
            support.
          </Note>
        </section>

        {/* SECTION 9 */}
        <section id="payments" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Clock} eyebrow="09 · A PRACTICAL LEGAL PROTECTION">
            Why Is the 45-Day Payment Rule Important?
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            One major problem for smaller businesses is delayed
            payment from customers. A manufacturer may deliver
            products to a large buyer but wait weeks or months
            to receive the money.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Under the MSMED Act, 2006, eligible Micro and Small
            Enterprises have a statutory payment protection mechanism.
            Where payment terms are agreed in writing, the agreed
            period cannot exceed 45 days from acceptance or deemed
            acceptance. Without a written agreement, the statutory
            appointed-day rule generally applies after the prescribed
            15-day period.
          </p>

          <div className="my-7 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <Clock size={22} className="text-orange-700" />
              <h3 className="font-bold text-slate-900">
                An Example of Delayed Payment
              </h3>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">Business transaction</p>
                <p className="mt-1 font-bold text-slate-900">
                  A small manufacturer supplies goods worth ₹2 lakh.
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-orange-600" />
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">Payment obligation</p>
                <p className="mt-1 font-bold text-slate-900">
                  The buyer must comply with the applicable statutory
                  payment deadline.
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowRight className="rotate-90 text-orange-600" />
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">If payment is delayed</p>
                <p className="mt-1 font-bold text-slate-900">
                  The eligible supplier may pursue the statutory
                  delayed-payment remedy.
                </p>
              </div>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Eligible Micro and Small Enterprises can approach the
            Micro and Small Enterprises Facilitation Council through
            the prescribed process. The MSME Samadhaan portal provides
            a mechanism to submit and monitor delayed-payment cases.
          </p>

          <Note type="warning">
            This statutory 45-day protection applies to eligible
            Micro and Small Enterprises, not automatically to
            Medium Enterprises. Eligibility and the applicable
            legal procedure must be checked before relying on it.
          </Note>

          <a
            href="https://samadhaan.msme.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
          >
            Visit MSME Samadhaan <ArrowUpRight size={16} />
          </a>
        </section>
<AdSlot />
        {/* SECTION 10 */}
        <section id="reality" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Eye} eyebrow="10 · BEYOND THE DEFINITION">
            What People Often Get Wrong About MSMEs
          </SectionHeading>

          <div className="space-y-4">
            {[
              {
                wrong: "Every small shop is automatically an MSME.",
                right: "A business must satisfy the applicable classification criteria and registration or recognition requirements for the relevant benefit.",
              },
              {
                wrong: "MSME is a legal structure like a private limited company.",
                right: "MSME is an enterprise classification. A business may use different legal structures and still qualify.",
              },
              {
                wrong: "Udyam registration guarantees a business loan.",
                right: "Registration may help access eligible financing programmes, but lenders still assess the application.",
              },
              {
                wrong: "Only manufacturing factories can qualify.",
                right: "Eligible service enterprises are also covered under the MSME classification.",
              },
              {
                wrong: "A business remains Micro forever after registration.",
                right: "Classification can change when investment or turnover crosses the relevant limits.",
              },
              {
                wrong: "MSME registration means all government benefits are free.",
                right: "Benefits depend on specific schemes, conditions, approvals and available programme support.",
              },
            ].map((item, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex gap-2">
                  <CircleHelp className="mt-1 shrink-0 text-orange-600" size={18} />
                  <p className="font-bold text-slate-900">{item.wrong}</p>
                </div>
                <div className="flex gap-2 pl-6">
                  <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={17} />
                  <p className="text-sm leading-7 text-slate-600">{item.right}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 11 */}
        <section id="challenges" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={AlertTriangle} eyebrow="11 · BUSINESS REALITY">
            Challenges Faced by MSMEs
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            MSMEs play an important role in economic activity,
            but running a smaller enterprise is not always easy.
            Limited resources can make everyday business decisions
            more difficult.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Wallet} title="Limited Working Capital" color="blue">
              A business may receive orders but lack sufficient cash
              to purchase raw materials or pay employees before
              customer payments arrive.
            </InfoCard>

            <InfoCard icon={Clock} title="Delayed Customer Payments" color="orange">
              Late payments can disrupt cash flow, even when the
              enterprise is profitable on paper.
            </InfoCard>

            <InfoCard icon={Settings} title="Technology Limitations" color="purple">
              Older machinery and limited technology investment
              can reduce productivity and competitiveness.
            </InfoCard>

            <InfoCard icon={Users} title="Skilled Workforce" color="green">
              Finding and retaining skilled employees can be
              difficult for smaller businesses.
            </InfoCard>

            <InfoCard icon={Globe} title="Market Competition" color="cyan">
              Smaller enterprises compete with larger companies
              that may have stronger distribution and purchasing power.
            </InfoCard>

            <InfoCard icon={FileCheck} title="Compliance and Administration" color="rose">
              Taxation, accounting, registrations and regulatory
              requirements require time and proper management.
            </InfoCard>
          </div>

          <Note type="reality">
            Recognition under MSME rules can open doors, but it does
            not remove the fundamental challenges of running a business.
            Sustainable growth still depends on customers, cash flow,
            product quality, productivity and good management.
          </Note>
        </section>

        {/* SECTION 12 - FINAL VISUALIZATION */}
        <section id="visualization" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionHeading icon={Lightbulb} eyebrow="12 · APPLY YOUR UNDERSTANDING">
            A Real-Life Business Situation
          </SectionHeading>

          <p className="leading-8 text-slate-600">
            Imagine you operate a small furniture manufacturing
            workshop. You have a few employees, machinery and regular
            customers. Your business starts receiving larger orders,
            but you need additional equipment and working capital.
          </p>

          <div className="my-7 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-5 sm:p-8">
            <div className="mb-6">
              <span className="rounded-full bg-blue-700 px-3 py-1.5 text-xs font-bold text-white">
                YOUR BUSINESS SCENARIO
              </span>

              <h3 className="mt-4 text-xl font-bold text-slate-950 sm:text-2xl">
                Your Furniture Business Is Growing
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                You want to increase production, purchase machinery
                and supply furniture to more customers.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Factory size={22} />
                </div>
                <h4 className="font-bold text-slate-900">
                  Your Workshop
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Existing machines, employees, customer orders
                  and regular business expenses.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <TrendingUp size={22} />
                </div>
                <h4 className="font-bold text-slate-900">
                  Your Growth Needs
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Additional machinery, more raw materials,
                  working capital and new customers.
                </p>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowRight className="rotate-90 text-blue-600" size={23} />
            </div>

            <div className="rounded-2xl border border-blue-200 bg-white p-5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Search size={25} />
              </div>
              <h4 className="mt-3 text-center font-bold text-slate-900">
                Check Your MSME Classification
              </h4>
              <p className="mt-2 text-center text-sm leading-7 text-slate-600">
                You assess your investment and annual turnover
                under the applicable classification rules.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-center">
                  <Settings className="mx-auto mb-2 text-blue-700" size={20} />
                  <p className="text-xs font-bold text-slate-800">
                    Investment
                  </p>
                </div>
                <div className="rounded-xl bg-purple-50 p-3 text-center">
                  <IndianRupee className="mx-auto mb-2 text-purple-700" size={20} />
                  <p className="text-xs font-bold text-slate-800">
                    Turnover
                  </p>
                </div>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowRight className="rotate-90 text-blue-600" size={23} />
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <BadgeCheck size={26} />
              </div>
              <h4 className="mt-3 font-bold text-emerald-900">
                Obtain Udyam Registration
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                If eligible, you complete the official registration
                process and obtain your Udyam certificate.
              </p>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowRight className="rotate-90 text-blue-600" size={23} />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                <Landmark className="mx-auto mb-2 text-blue-700" size={22} />
                <p className="text-xs font-bold text-slate-900">
                  Finance
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Explore support
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                <ShieldCheck className="mx-auto mb-2 text-emerald-700" size={22} />
                <p className="text-xs font-bold text-slate-900">
                  Protection
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Eligible rights
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                <TrendingUp className="mx-auto mb-2 text-purple-700" size={22} />
                <p className="text-xs font-bold text-slate-900">
                  Growth
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Build capacity
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-slate-900 p-4 text-white">
              <p className="text-sm font-bold">
                What Has Changed?
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                You still have to make products, find customers,
                control expenses and deliver on time. But formal
                MSME recognition can give your eligible business
                access to additional institutional support and
                specific legal protections.
              </p>
            </div>
          </div>

          <Note type="success">
            The central lesson: MSME recognition does not create
            a successful business overnight. It provides an official
            classification and a pathway to support that can help
            an eligible enterprise grow more effectively.
          </Note>
        </section>

        {/* FINAL TAKEAWAY */}
        <section className="border-t border-slate-100 py-10">
          <div className="rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
            <div className="mb-4 flex items-center gap-2 text-blue-300">
              <BadgeCheck size={21} />
              <span className="text-sm font-bold">
                THE CENTRAL IDEA
              </span>
            </div>

            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
              Small Businesses Are Not Small Contributors.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300">
              MSMEs represent a wide range of enterprises that produce
              goods, deliver services, create employment and support
              economic activity. Their classification helps the
              government design targeted support while giving eligible
              businesses a formal route to institutional opportunities.
            </p>
          </div>
        </section>

        {/* OFFICIAL REFERENCES */}
        <section className="border-t border-slate-100 py-8">
          <div className="flex items-center gap-2">
            <Gavel size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">
              Official Sources and Further Reading
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            The classification, registration and legal provisions
            discussed here are based on Indian government and
            regulatory sources.
          </p>

          <div className="mt-4 space-y-3">
            <a
              href="https://msme.gov.in/ministry/about-us/details/Title=What's-MSME-IzMzITMtQWa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <Building2 size={18} />
                Ministry of MSME – What Is MSME?
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://udyamregistration.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <FileCheck size={18} />
                Official Udyam Registration Portal
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.rbi.org.in/CommonPerson/English/Scripts/FAQs.aspx?Id=966"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <Landmark size={18} />
                RBI – MSME Frequently Asked Questions
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://samadhaan.msme.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <Clock size={18} />
                MSME Samadhaan – Delayed Payment Portal
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.cgtmse.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm text-blue-700 transition hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} />
                CGTMSE – Credit Guarantee Scheme
              </span>
              <ArrowUpRight size={17} />
            </a>
          </div>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Educational information only. Scheme availability,
            eligibility and legal provisions may change. Consult
            the relevant government authority or a qualified
            professional before making business or financial decisions.
          </p>
        </section>

      </div>
    </main>
  );
}
