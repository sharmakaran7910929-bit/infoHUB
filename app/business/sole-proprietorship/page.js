
import {
  UserRound,
  Store,
  Wallet,
  ShieldAlert,
  FileText,
  Receipt,
  Scale,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  CircleDollarSign,
  Landmark,
  ClipboardList,
  BriefcaseBusiness,
  BadgeCheck,
  Lightbulb,
  Calculator,
  ShoppingBag,
  HandCoins,
  AlertTriangle,
  GitBranch,
  House,
  BookOpen,
  TrendingUp,
  XCircle,
  Clock,
  MapPin,
} from "lucide-react";
import AdSlot from '../../../components/AdSlot'

export const metadata = {
  title:
    "Sole Proprietorship | Meaning, Features, Benefits, Risks & Examples | PriceTag HUB",
  description:
    "Understand sole proprietorship through practical examples. Learn how ownership, profits, personal liability, taxation, registration and business decisions work.",
};

const learningTopics = [
  { id: "meaning", label: "Meaning And Basic Structure" },
  { id: "ownership", label: "Ownership And Control" },
  { id: "money", label: "Profits And Business Money" },
  { id: "liability", label: "Personal Liability" },
  { id: "features", label: "Key Features" },
  { id: "advantages", label: "Advantages And Limitations" },
  { id: "registration", label: "Starting A Proprietorship" },
  { id: "comparison", label: "Comparison With Other Structures" },
  { id: "suitable", label: "Who Should Choose It?" },
  { id: "visualization", label: "A Real-World Situation" },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="scroll-mt-24 space-y-2">
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl md:text-3xl font-bold leading-tight text-gray-950">
        {title}
      </h2>
      {description && (
        <p className="max-w-3xl text-base leading-7 text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-3">
      <div className="flex items-start gap-3">
        <div className={`rounded-xl border p-2.5 ${tones[tone]}`}>
          <Icon size={23} />
        </div>
        <h3 className="pt-1 text-lg font-bold text-gray-900">{title}</h3>
      </div>
      <div className="text-sm leading-7 text-gray-600">{children}</div>
    </div>
  );
}

function RealityNote({ children }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-1 shrink-0 text-amber-700" size={21} />
        <div className="text-sm leading-7 text-gray-700">{children}</div>
      </div>
    </div>
  );
}

function FlowStep({ icon: Icon, title, detail, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    amber: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="flex flex-1 flex-col items-center rounded-xl border border-gray-200 bg-white p-4 text-center">
      <div className={`mb-3 rounded-xl p-3 ${colors[color]}`}>
        <Icon size={25} />
      </div>
      <p className="font-bold text-gray-900">{title}</p>
      <p className="mt-1 text-xs leading-5 text-gray-500">{detail}</p>
    </div>
  );
}

export default function SoleProprietorshipPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-12 space-y-14">

        {/* Problem Intent And Main Hero */}

        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <BriefcaseBusiness size={15} />
                BUSINESS OWNERSHIP STRUCTURES
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                  Sole Proprietorship:
                  <span className="block text-blue-700">
                    One Owner, One Business
                  </span>
                </h1>
                <p className="max-w-2xl text-base leading-7 text-gray-700 md:text-lg">
                  Imagine opening a small grocery shop, running a tuition
                  service, or starting a home-based bakery. You make the
                  decisions, invest your money, serve customers and keep the
                  profits. This is the basic idea behind a sole proprietorship.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-white/80 p-4">
                <p className="text-sm font-bold text-gray-900">
                  The Important Question
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  If the business belongs to one person, does the law treat
                  that business as a separate entity from its owner? And what
                  happens if the business has debts or losses?
                </p>
              </div>
            </div>

            {/* Hero Iconic Diagram */}

            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-sm">
                <div className="mb-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    The Ownership Structure
                  </p>
                </div>

                <div className="mx-auto flex w-32 flex-col items-center rounded-2xl bg-blue-50 p-4">
                  <UserRound size={34} className="text-blue-700" />
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    One Owner
                  </p>
                  <p className="text-xs text-gray-500">An Individual</p>
                </div>

                <div className="flex justify-center py-2">
                  <div className="h-8 w-px bg-blue-300" />
                </div>

                <div className="mx-auto flex w-32 flex-col items-center rounded-2xl bg-indigo-50 p-4">
                  <Store size={34} className="text-indigo-700" />
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    Business
                  </p>
                  <p className="text-xs text-gray-500">Owned And Managed</p>
                </div>

                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-center">
                  <p className="text-xs font-bold text-amber-800">
                    Owner And Business Are Not Separate Legal Persons
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* On-Page Learning Guide */}

        <nav className="hidden rounded-2xl border border-gray-200 bg-gray-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-blue-700" />
            <h2 className="text-lg font-bold text-gray-900">
              What You Will Understand
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-center gap-2 text-sm text-gray-600 transition hover:text-blue-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                  {index + 1}
                </span>
                {topic.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Meaning */}

        <section className="space-y-6">
          <SectionHeading
            id="meaning"
            eyebrow="01 — Understand The Concept"
            title="What Is A Sole Proprietorship?"
            description="It is one of the simplest ways for an individual to own and operate a business."
          />

          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 text-sm leading-7 text-gray-700">
              <p>
                A <strong>sole proprietorship</strong> is a business owned,
                controlled and operated by one individual. That individual is
                known as the <strong>sole proprietor</strong>.
              </p>
              <p>
                The owner decides what to sell, how much to charge, whom to
                employ, how to spend the earnings and how the business should
                operate.
              </p>
              <p>
                The defining legal point is that the proprietor and the
                business are generally treated as one person in the eyes of
                the law. The business does not become a separate legal person
                merely because it uses a shop name or has a business bank
                account.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <p className="mb-4 text-sm font-bold text-blue-900">
                Think About A Local Grocery Shop
              </p>
              <div className="space-y-3">
                {[
                  ["Owner", "Ravi owns the shop."],
                  ["Decisions", "Ravi chooses products and prices."],
                  ["Income", "Ravi receives the business profits."],
                  ["Responsibility", "Ravi is personally responsible for business obligations."],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-white p-3">
                    <p className="text-xs font-bold text-blue-700">{label}</p>
                    <p className="mt-1 text-sm text-gray-700">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <p className="mb-4 text-center text-sm font-bold text-gray-900">
              The Basic Business Relationship
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <FlowStep
                icon={UserRound}
                title="Ravi"
                detail="The individual owner"
                color="blue"
              />
              <ArrowRight className="rotate-90 text-gray-400 sm:rotate-0" />
              <FlowStep
                icon={Store}
                title="Grocery Shop"
                detail="The business operated by Ravi"
                color="purple"
              />
              <ArrowRight className="rotate-90 text-gray-400 sm:rotate-0" />
              <FlowStep
                icon={Wallet}
                title="Business Results"
                detail="Profits and obligations belong to Ravi"
                color="green"
              />
            </div>
          </div>
        </section>

        {/* Ownership And Control */}
<AdSlot />
        <section className="space-y-6">
          <SectionHeading
            id="ownership"
            eyebrow="02 — Who Makes The Decisions?"
            title="Ownership And Control"
            description="The proprietor does not need to share ownership with another person. The business is directed by the individual who owns it."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={UserRound} title="One Person Owns The Business">
              The proprietor provides the initial resources and owns the
              business. They may use employees, accountants or outside
              professionals, but hiring someone does not make that person a
              co-owner.
            </InfoCard>

            <InfoCard icon={ClipboardList} title="The Owner Makes Key Decisions">
              The proprietor can decide business hours, products, prices,
              suppliers, customer service and future plans. There is no
              separate board of directors required for an ordinary
              proprietorship.
            </InfoCard>

            <InfoCard icon={HandCoins} title="The Owner Arranges The Capital">
              The business may be started using personal savings, a loan or
              other permitted sources of finance. The proprietor remains
              responsible for arranging and repaying the business borrowing.
            </InfoCard>

            <InfoCard icon={Users} title="Employees Are Not Co-Owners">
              A shopkeeper may employ two workers to handle customers and
              inventory. The workers help operate the business, but ownership
              remains with the proprietor unless a different legal
              arrangement is created.
            </InfoCard>
          </div>
        </section>

        {/* Profits And Money */}

        <section className="space-y-6">
          <SectionHeading
            id="money"
            eyebrow="03 — Follow The Money"
            title="Who Receives The Profits?"
            description="The proprietor is entitled to the business profits after business expenses and applicable taxes and obligations are accounted for."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <CircleDollarSign className="text-green-700" size={26} />
                <h3 className="text-lg font-bold text-gray-900">
                  An Illustrative Example
                </h3>
              </div>
              <p className="text-sm leading-6 text-gray-700">
                Suppose Ravi's grocery shop generates ₹80,000 in sales during
                a month.
              </p>

              <div className="space-y-3 rounded-xl bg-white p-4">
                {[
                  ["Monthly Sales", "₹80,000"],
                  ["Goods And Other Expenses", "₹60,000"],
                  ["Remaining Business Profit", "₹20,000"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`flex justify-between gap-3 text-sm ${
                      index === 2 ? "border-t border-gray-200 pt-3 font-bold" : ""
                    }`}
                  >
                    <span className="text-gray-600">{label}</span>
                    <span className={index === 2 ? "text-green-700" : "text-gray-900"}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-5 text-gray-500">
                Simplified illustration only. Actual profit calculations must
                include all relevant expenses, taxes and accounting
                adjustments.
              </p>
            </div>

            <div className="space-y-4 text-sm leading-7 text-gray-700">
              <p>
                Unlike a company with shareholders, a sole proprietorship does
                not distribute profits through shares or dividends. The owner
                is entitled to the business income.
              </p>
              <p>
                The proprietor may use the money for personal needs or keep it
                in the business to purchase more inventory, improve the shop
                or meet future expenses.
              </p>
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p className="font-bold text-gray-900">
                  Important Difference
                </p>
                <p className="mt-1">
                  ₹80,000 in sales is not ₹80,000 in earnings. Revenue,
                  expenses and profit are different things.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Personal Liability */}

        <section className="space-y-6">
          <SectionHeading
            id="liability"
            eyebrow="04 — Understand The Biggest Risk"
            title="Personal Liability: The Owner Bears The Risk"
            description="This is one of the most important differences between a sole proprietorship and a company or LLP."
          />

          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 md:p-7 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="text-rose-700" size={29} />
              <h3 className="text-xl font-bold text-gray-900">
                What Happens If The Business Cannot Pay Its Debts?
              </h3>
            </div>

            <p className="text-sm leading-7 text-gray-700">
              Because the proprietor and the business are not separate legal
              persons, the owner can be personally liable for business debts
              and obligations. This is commonly called
              <strong> unlimited personal liability</strong>.
            </p>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <Landmark className="mb-2 text-rose-700" size={24} />
                <p className="font-bold text-gray-900">Business Loan</p>
                <p className="mt-1 text-xs leading-5 text-gray-600">
                  The proprietor remains responsible for repayment.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <ShoppingBag className="mb-2 text-rose-700" size={24} />
                <p className="font-bold text-gray-900">Supplier Payments</p>
                <p className="mt-1 text-xs leading-5 text-gray-600">
                  Unpaid business obligations may become the owner's
                  responsibility.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <Scale className="mb-2 text-rose-700" size={24} />
                <p className="font-bold text-gray-900">Legal Claims</p>
                <p className="mt-1 text-xs leading-5 text-gray-600">
                  The proprietor may be personally exposed to valid claims
                  arising from the business.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-5">
              <p className="mb-3 font-bold text-gray-900">
                A Practical Situation
              </p>
              <p className="text-sm leading-7 text-gray-600">
                Ravi purchases ₹2 lakh worth of inventory on credit. His shop
                later struggles, and he cannot pay the supplier. The supplier
                may pursue the proprietor for the outstanding amount, subject
                to the applicable law and facts.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-5">
              <p className="mb-3 font-bold text-gray-900">
                Why This Matters
              </p>
              <p className="text-sm leading-7 text-gray-600">
                A separate business name, shop board or current account does
                not automatically protect the proprietor's personal assets.
                Business borrowing and commitments should therefore be made
                carefully.
              </p>
            </div>
          </div>

          <RealityNote>
            Unlimited liability does not mean that every personal asset is
            automatically taken whenever a business makes a loss. Recovery
            depends on the debt, legal proceedings, applicable protections and
            facts of the case. The important point is that a proprietorship
            does not provide the same separate-entity liability shield as an
            appropriately structured company or LLP.
          </RealityNote>
        </section>

        {/* Key Features */}
<AdSlot />
        <section className="space-y-6">
          <SectionHeading
            id="features"
            eyebrow="05 — Recognise The Structure"
            title="Key Features Of A Sole Proprietorship"
            description="These characteristics explain how the business operates and why it is often chosen for small, individually managed activities."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={UserRound} title="Single Ownership">
              One individual owns the business and has the ultimate
              responsibility for its operation.
            </InfoCard>

            <InfoCard icon={GitBranch} title="No Separate Legal Identity">
              The business is not legally separate from its proprietor merely
              because it operates under a trade name.
            </InfoCard>

            <InfoCard icon={Wallet} title="Owner Receives Profits">
              The proprietor is entitled to the business profits after
              expenses and applicable obligations.
            </InfoCard>

            <InfoCard icon={ShieldAlert} title="Unlimited Liability">
              The proprietor may be personally liable for business debts and
              obligations.
            </InfoCard>

            <InfoCard icon={Clock} title="Direct Management">
              The owner can make decisions without having to obtain approval
              from business partners or shareholders.
            </InfoCard>

            <InfoCard icon={XCircle} title="Limited Continuity">
              The business is closely connected to its owner. Death,
              incapacity or retirement can affect its continuation and may
              require legal and operational arrangements.
            </InfoCard>
          </div>
        </section>

        {/* Advantages And Limitations */}

        <section className="space-y-6">
          <SectionHeading
            id="advantages"
            eyebrow="06 — Look At Both Sides"
            title="Advantages And Limitations"
            description="A simple structure can be useful, but simplicity does not mean that every business should use it."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <div className="mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-green-700" size={24} />
                <h3 className="text-lg font-bold text-gray-900">
                  Advantages
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>
                  <strong>Easy to begin:</strong> There is generally no company
                  incorporation process for an ordinary proprietorship.
                </li>
                <li>
                  <strong>Direct control:</strong> The owner can make decisions
                  quickly.
                </li>
                <li>
                  <strong>Lower formal complexity:</strong> It usually has
                  fewer entity-level formalities than a company.
                </li>
                <li>
                  <strong>Direct access to profits:</strong> The proprietor
                  receives the business profits.
                </li>
                <li>
                  <strong>Flexible operation:</strong> The owner can adapt
                  products, prices and working methods as needed.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle className="text-rose-700" size={24} />
                <h3 className="text-lg font-bold text-gray-900">
                  Limitations
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>
                  <strong>Personal financial exposure:</strong> Business debts
                  can affect the proprietor personally.
                </li>
                <li>
                  <strong>Limited fundraising options:</strong> The
                  proprietorship cannot issue shares to investors.
                </li>
                <li>
                  <strong>Dependence on one person:</strong> Important
                  decisions and operations may depend heavily on the owner.
                </li>
                <li>
                  <strong>Business continuity concerns:</strong> The owner's
                  death or incapacity can disrupt the business.
                </li>
                <li>
                  <strong>Growth challenges:</strong> A larger operation may
                  need a different ownership or legal structure.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Registration And Starting */}

        <section className="space-y-6">
          <SectionHeading
            id="registration"
            eyebrow="07 — Practical Starting Point"
            title="How To Start A Sole Proprietorship In India"
            description="A proprietorship is not incorporated like a private limited company. However, the business may need registrations, licences and tax compliance depending on its activity and location."
          />

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-700" size={24} />
              <p className="text-sm leading-7 text-gray-700">
                Imagine opening a small clothing shop. You can operate it as
                a proprietorship, but you must still check the registrations
                and permissions that apply to that particular shop.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: UserRound,
                title: "1. Decide The Business Activity",
                detail:
                  "Choose what you will sell or which service you will provide. For example, a grocery shop, tailoring service or home-based bakery.",
              },
              {
                icon: FileText,
                title: "2. Establish Your Business Identity",
                detail:
                  "Choose a business or trade name. The proprietor remains the individual owner. A trade name does not itself create a separate legal entity.",
              },
              {
                icon: Receipt,
                title: "3. Check Applicable Registrations",
                detail:
                  "Depending on the activity and location, you may need GST registration, a Shop and Establishment registration, a trade licence, an FSSAI licence for applicable food businesses, or other permissions.",
              },
              {
                icon: BadgeCheck,
                title: "4. Consider Udyam Registration",
                detail:
                  "Eligible micro, small and medium enterprises can use the official Udyam registration system. It is an MSME recognition mechanism, not company incorporation.",
              },
              {
                icon: Landmark,
                title: "5. Arrange Banking And Records",
                detail:
                  "Consider a business current account. Banks may ask for documents establishing the business activity and identity. Maintain sales, purchase, expense and tax records.",
              },
              {
                icon: Calculator,
                title: "6. Understand Tax Responsibilities",
                detail:
                  "Business income is generally reported by the proprietor under the applicable income-tax rules. GST obligations, if applicable, are separate and depend on the business.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 md:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-gray-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <RealityNote>
            There is no single universal registration checklist for every
            Indian proprietorship. Requirements depend on the business
            activity, state, local authority, turnover and other applicable
            conditions. GST thresholds and exceptions can differ by category
            and circumstances. Check the relevant government portal or a
            qualified professional before starting.
          </RealityNote>
        </section>

        {/* Comparison */}
<AdSlot />
        <section className="space-y-6">
          <SectionHeading
            id="comparison"
            eyebrow="08 — Understand The Difference"
            title="Sole Proprietorship Vs Partnership Vs LLP Vs Company"
            description="All four structures can operate businesses, but they differ in ownership, legal identity, liability and compliance."
          />

          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-blue-50 text-gray-900">
                  <th className="p-4 font-bold">Basis</th>
                  <th className="p-4 font-bold">Sole Proprietorship</th>
                  <th className="p-4 font-bold">Partnership</th>
                  <th className="p-4 font-bold">LLP</th>
                  <th className="p-4 font-bold">Company</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  ["Owners", "One individual", "Two or more partners", "At least two partners", "Shareholders"],
                  ["Separate legal identity", "No", "Generally no", "Yes", "Yes"],
                  ["Liability", "Generally unlimited", "Generally unlimited for partners", "Generally limited", "Generally limited"],
                  ["Management", "Proprietor", "Partners", "Designated partners", "Directors"],
                  ["Formal compliance", "Usually lower", "Depends on structure and law", "Higher", "Higher"],
                  ["Ownership investment", "Owner's resources and borrowing", "Partners' contributions", "Partner contributions", "Share capital"],
                ].map(([basis, ...values]) => (
                  <tr key={basis} className="bg-white">
                    <td className="p-4 font-bold text-gray-900">{basis}</td>
                    {values.map((value, index) => (
                      <td key={index} className="p-4 leading-6 text-gray-600">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-5 text-gray-500">
            This is a simplified comparison of common structures in India.
            Partnership liability and the treatment of particular partners
            depend on the applicable law and circumstances. Companies and
            LLPs also have exceptions to limited-liability protection.
          </p>
        </section>

        {/* Who Should Choose */}

        <section className="space-y-6">
          <SectionHeading
            id="suitable"
            eyebrow="09 — Apply The Concept"
            title="Who Should Choose A Sole Proprietorship?"
            description="It can be a practical starting structure when one person wants to test and operate a relatively small business."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Store} title="A Local Shop Owner" tone="green">
              Someone opening a small grocery, stationery or clothing shop and
              managing daily operations independently.
            </InfoCard>

            <InfoCard icon={House} title="A Home-Based Service Provider" tone="purple">
              Someone offering tailoring, tutoring, home baking or another
              suitable service from home, subject to applicable permissions.
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="An Independent Professional" tone="blue">
              A person providing consulting, design, writing, repair or other
              professional services under their own responsibility.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="A Small Business Experiment" tone="amber">
              Someone testing local demand with a manageable operation before
              considering a more complex legal structure.
            </InfoCard>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-gray-900">
              When Might Another Structure Be Better?
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-700">
              If the business involves substantial financial risk, multiple
              owners, external investors, large borrowing or plans to scale
              significantly, an LLP or company may be worth considering.
              Compare liability, costs, taxation and compliance before making
              the decision.
            </p>
          </div>
        </section>

        {/* Final Non-Interactive Visualization */}

        <section className="space-y-6">
          <SectionHeading
            id="visualization"
            eyebrow="10 — See It In Real Life"
            title="Imagine Starting A Small Home-Based Bakery"
            description="Follow one realistic situation to understand how a sole proprietorship works from the owner's perspective."
          />

          <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-blue-50 p-5 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <House size={27} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">
                  Meet Meera, A Home-Based Baker
                </h3>
                <p className="text-sm text-gray-500">
                  An illustrative business situation
                </p>
              </div>
            </div>

            <div className="space-y-0">
              {[
                {
                  icon: Lightbulb,
                  title: "Meera Has A Skill",
                  detail:
                    "She knows how to bake cakes and wants to sell them to customers in her neighbourhood.",
                  color: "bg-amber-100 text-amber-700",
                },
                {
                  icon: Wallet,
                  title: "She Invests Her Own Money",
                  detail:
                    "She purchases ingredients, packaging and basic equipment using her savings.",
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  icon: Store,
                  title: "She Starts The Business",
                  detail:
                    "She operates under a chosen trade name and checks the licences and registrations applicable to her food business.",
                  color: "bg-purple-100 text-purple-700",
                },
                {
                  icon: Users,
                  title: "Customers Place Orders",
                  detail:
                    "She prepares cakes, receives payments and manages customer communication herself.",
                  color: "bg-indigo-100 text-indigo-700",
                },
                {
                  icon: CircleDollarSign,
                  title: "She Manages The Results",
                  detail:
                    "After accounting for ingredients, packaging, delivery, other expenses and applicable taxes, she can use the remaining profit or reinvest it.",
                  color: "bg-green-100 text-green-700",
                },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.color}`}>
                        <Icon size={22} />
                      </div>
                      {index !== 4 && (
                        <div className="h-full min-h-8 w-px bg-blue-200" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="font-bold text-gray-900">{step.title}</p>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-center gap-2">
                <ShieldAlert className="text-amber-700" size={22} />
                <p className="font-bold text-gray-900">
                  Now Consider A Difficult Situation
                </p>
              </div>
              <p className="mt-2 text-sm leading-7 text-gray-700">
                Suppose Meera takes a business loan and later cannot repay it.
                Her responsibility does not automatically stop at the bakery's
                equipment or business bank balance. As a sole proprietor, she
                may be personally liable for the outstanding business debt.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-900 p-5 text-white">
              <p className="text-sm font-bold text-blue-100">
                What Should You Remember?
              </p>
              <p className="mt-2 text-base leading-7">
                Meera owns the bakery, controls its decisions and receives
                its profits. But she also carries its legal and financial
                responsibilities personally. That is the central idea of a
                sole proprietorship.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Takeaway */}

        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 shrink-0 text-blue-700" size={25} />
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                The Main Idea To Remember
              </h2>
              <p className="mt-2 text-sm leading-7 text-gray-700">
                A sole proprietorship allows one individual to own and operate
                a business directly. It is relatively simple to establish and
                manage, but the owner and the business are not separate legal
                persons. The proprietor enjoys the profits and may also bear
                personal responsibility for business obligations.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
