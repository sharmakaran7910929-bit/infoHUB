import AdSlot from '../../../components/AdSlot'
import Link from "next/link";
import {
  Building2,
  Users,
  UserRound,
  BriefcaseBusiness,
  ShieldCheck,
  Wallet,
  FileText,
  Scale,
  Landmark,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  LockKeyhole,
  Handshake,
  Coins,
  Network,
  TrendingUp,
  BookOpen,
  BadgeCheck,
  GitBranch,
  CircleDollarSign,
  Building,
  FileCheck,
  Gavel,
  Globe,
  ReceiptText,
  UserCheck,
  Workflow,
  Target,
  CircleHelp,
  Layers,
  CalendarCheck,
  Fingerprint,
  ShieldAlert,
} from "lucide-react";

export const metadata = {
  title:
    "Private Limited Company | Meaning, Ownership, Registration & Compliance | PriceTag HUB",
  description:
    "Understand Private Limited Companies in India, including ownership, shareholders, directors, limited liability, registration, taxation, compliance, advantages and disadvantages with practical examples.",
};

const sections = [
  ["meaning", "What Is a Private Limited Company?"],
  ["identity", "A Separate Legal Identity"],
  ["ownership", "How Ownership Works"],
  ["people", "Shareholders vs Directors"],
  ["liability", "Understanding Limited Liability"],
  ["requirements", "Basic Requirements in India"],
  ["formation", "How a Company Is Formed"],
  ["documents", "Important Company Documents"],
  ["operations", "How It Operates"],
  ["compliance", "Ongoing Responsibilities"],
  ["taxation", "Taxation and Financial Matters"],
  ["advantages", "Advantages"],
  ["limitations", "Disadvantages and Limitations"],
  ["comparison", "Comparison With Other Structures"],
  ["examples", "Real-World Business Situations"],
  ["decision", "When Does It Make Sense?"],
];

const FeatureCard = ({ icon: Icon, title, children, color = "blue" }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-base font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
};

const SectionTitle = ({ eyebrow, children, description }) => (
  <div className="mb-7">
    {eyebrow && (
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
      {children}
    </h2>
    {description && (
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
        {description}
      </p>
    )}
  </div>
);

const InfoBox = ({ icon: Icon = Lightbulb, title, children, color = "blue" }) => {
  const styles = {
    blue: "border-blue-200 bg-blue-50/80 text-blue-800",
    green: "border-emerald-200 bg-emerald-50/80 text-emerald-800",
    orange: "border-orange-200 bg-orange-50/80 text-orange-800",
    purple: "border-purple-200 bg-purple-50/80 text-purple-800",
  };

  return (
    <div className={`flex gap-3 rounded-xl border p-4 ${styles[color]}`}>
      <Icon size={21} className="mt-0.5 shrink-0" />
      <div>
        <p className="mb-1 text-sm font-bold">{title}</p>
        <div className="text-sm leading-7 opacity-90">{children}</div>
      </div>
    </div>
  );
};

const ProcessStep = ({ number, title, children }) => (
  <div className="relative flex gap-4">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
      {number}
    </div>
    <div className="pb-7">
      <h3 className="mb-1 font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-7 text-slate-600">{children}</p>
    </div>
  </div>
);

function OwnershipDiagram() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-7">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">
          <Building2 size={14} />
          COMPANY OWNERSHIP STRUCTURE
        </span>
      </div>

      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3 md:gap-5">
        <div className="rounded-xl border border-purple-200 bg-white p-4 text-center shadow-sm">
          <Users className="mx-auto mb-2 text-purple-600" size={27} />
          <p className="font-bold text-slate-900">Shareholder A</p>
          <p className="mt-1 text-xs text-slate-500">Owns shares</p>
        </div>
        <div className="rounded-xl border border-cyan-200 bg-white p-4 text-center shadow-sm">
          <UserRound className="mx-auto mb-2 text-cyan-600" size={27} />
          <p className="font-bold text-slate-900">Shareholder B</p>
          <p className="mt-1 text-xs text-slate-500">Owns shares</p>
        </div>
      </div>

      <div className="flex justify-center py-3">
        <GitBranch className="text-blue-500" size={25} />
      </div>

      <div className="mx-auto max-w-md rounded-2xl border-2 border-blue-300 bg-white p-5 text-center shadow-md">
        <Building2 className="mx-auto mb-2 text-blue-700" size={34} />
        <p className="font-bold text-lg text-slate-900">
          Private Limited Company
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Separate legal entity
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-blue-50 p-2 text-xs font-bold text-blue-800">
            Company Assets
          </div>
          <div className="rounded-lg bg-indigo-50 p-2 text-xs font-bold text-indigo-800">
            Company Liabilities
          </div>
        </div>
      </div>

      <div className="flex justify-center py-3">
        <Network className="text-emerald-600" size={25} />
      </div>

      <div className="mx-auto max-w-md rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
        <div className="flex items-center justify-center gap-2 text-emerald-800">
          <UserCheck size={21} />
          <p className="font-bold">Board of Directors</p>
        </div>
        <p className="mt-1 text-xs leading-6 text-emerald-800">
          Responsible for directing and managing company affairs
        </p>
      </div>

      <p className="mt-5 text-center text-xs leading-6 text-slate-500">
        Simplified illustration. Shareholders appoint directors through the
        applicable company procedures. Shareholders and directors can be the
        same people.
      </p>
    </div>
  );
}

function ShareDiagram() {
  return (
    <div className="rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-5 md:p-7">
      <h3 className="mb-5 text-center font-bold text-slate-900">
        An Example Of Share Ownership
      </h3>
      <div className="mx-auto max-w-sm space-y-4">
        <div className="flex h-12 overflow-hidden rounded-xl">
          <div className="flex w-3/5 items-center justify-center bg-blue-600 text-sm font-bold text-white">
            Person A · 60%
          </div>
          <div className="flex w-2/5 items-center justify-center bg-purple-500 text-sm font-bold text-white">
            Person B · 40%
          </div>
        </div>
        <div className="flex justify-between text-xs text-slate-600">
          <span>60% ownership</span>
          <span>40% ownership</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-sm font-bold text-slate-800">
            Suppose the company has 1,000 shares
          </p>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Person A</span>
              <strong className="text-blue-700">600 shares</strong>
            </div>
            <div className="flex justify-between">
              <span>Person B</span>
              <strong className="text-purple-700">400 shares</strong>
            </div>
          </div>
        </div>
        <p className="text-xs leading-6 text-slate-500">
          Illustrative example assuming one class of shares with equal rights.
          Actual voting, dividend and other rights depend on the share class,
          Articles of Association and applicable law.
        </p>
      </div>
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    {
      feature: "Legal identity",
      proprietorship: "Owner and business are not separate",
      partnership: "Depends on legal structure",
      llp: "Separate legal entity",
      company: "Separate legal entity",
    },
    {
      feature: "Owners",
      proprietorship: "One",
      partnership: "Two or more",
      llp: "Two or more partners",
      company: "Generally 2–200 members",
    },
    {
      feature: "Management",
      proprietorship: "Owner",
      partnership: "Partners",
      llp: "Designated partners",
      company: "Board of directors",
    },
    {
      feature: "Liability",
      proprietorship: "Generally unlimited",
      partnership: "Generally unlimited",
      llp: "Generally limited",
      company: "Generally limited",
    },
    {
      feature: "Public share invitation",
      proprietorship: "Not applicable",
      partnership: "Not applicable",
      llp: "Not applicable",
      company: "Not permitted",
    },
    {
      feature: "Compliance",
      proprietorship: "Relatively lower",
      partnership: "Relatively lower",
      llp: "Moderate",
      company: "Generally higher",
    },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th className="p-4 font-bold text-slate-900">Feature</th>
            <th className="p-4 font-bold text-slate-900">Proprietorship</th>
            <th className="p-4 font-bold text-slate-900">Partnership</th>
            <th className="p-4 font-bold text-slate-900">LLP</th>
            <th className="bg-blue-50 p-4 font-bold text-blue-800">
              Private Limited
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature} className="border-t border-slate-200">
              <td className="p-4 font-bold text-slate-800">{row.feature}</td>
              <td className="p-4 text-slate-600">{row.proprietorship}</td>
              <td className="p-4 text-slate-600">{row.partnership}</td>
              <td className="p-4 text-slate-600">{row.llp}</td>
              <td className="bg-blue-50/50 p-4 text-slate-700">
                {row.company}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivateLimitedCompanyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 px-5 py-9 md:px-10 md:py-12">
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="relative grid items-center gap-9 md:grid-cols-[1.35fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <BookOpen size={14} />
                BUSINESS STRUCTURES · INDIA
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-5xl md:leading-tight">
                Private Limited
                <span className="text-blue-700"> Company</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                How a business becomes a separate legal entity, how ownership
                is divided into shares, and why entrepreneurs choose this
                structure to build and expand their businesses.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Separate Legal Identity",
                  "Share-Based Ownership",
                  "Limited Liability",
                  "Structured Management",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm">
              <OwnershipDiagram />
            </div>
          </div>
        </section>

        {/* ON-PAGE LEARNING GUIDE */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="text-blue-600" size={21} />
            <h2 className="font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-5 text-sm leading-7 text-slate-500">
            Follow this learning guide to understand how a Private Limited
            Company is structured, operated and maintained.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map(([id, label], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="group flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600 group-hover:bg-blue-100">
                  {index + 1}
                </span>
                <span className="group-hover:underline">{label}</span>
                <ArrowRight
                  size={13}
                  className="ml-auto shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section id="meaning" className="scroll-mt-8 pt-12 md:pt-16">
          <SectionTitle
            eyebrow="01 · THE BASIC IDEA"
            description="A Private Limited Company is a popular business structure for entrepreneurs who want to establish a formally registered business with its own legal identity and ownership through shares."
          >
            What Is A Private Limited Company?
          </SectionTitle>

          <p className="text-sm leading-8 text-slate-600 md:text-base">
            A <strong>Private Limited Company (Pvt. Ltd.)</strong> is a
            registered business organization that exists as a legal entity
            separate from the individuals who own it. It can own property,
            enter into contracts, borrow money, employ people, earn income
            and conduct business in its own name.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-600 md:text-base">
            Unlike a traditional proprietorship, where the owner and business
            are closely connected legally, a company has its own legal
            existence. Its ownership is represented by shares held by
            shareholders, while its affairs are managed through a board of
            directors.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <FeatureCard icon={Fingerprint} title="Independent Identity" color="blue">
              The company is legally distinct from its shareholders and
              directors.
            </FeatureCard>
            <FeatureCard icon={Users} title="Share-Based Ownership" color="purple">
              Ownership is divided into shares held by members of the company.
            </FeatureCard>
            <FeatureCard icon={ShieldCheck} title="Limited Liability" color="green">
              Shareholders generally have limited financial exposure,
              subject to legal exceptions.
            </FeatureCard>
          </div>

          <InfoBox title="A Simple Way To Think About It">
            Imagine two friends starting a software business. Instead of
            operating everything under one person's identity, they register
            a company. The company then becomes the business entity that
            signs client agreements, owns its equipment and receives
            business payments.
          </InfoBox>
        </section>
<AdSlot />
        {/* LEGAL IDENTITY */}
        <section id="identity" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="02 · THE LEGAL FOUNDATION"
            description="The most important difference between a company and many informal business arrangements is its separate legal identity."
          >
            A Separate Legal Identity
          </SectionTitle>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
              <div className="mb-3 flex items-center gap-2 text-red-700">
                <UserRound size={23} />
                <h3 className="font-bold">Individual Owner</h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                In a sole proprietorship, the business does not have an
                independent legal identity separate from its proprietor.
                Business obligations can therefore affect the owner's
                personal assets.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
              <div className="mb-3 flex items-center gap-2 text-blue-700">
                <Building2 size={23} />
                <h3 className="font-bold">Registered Company</h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                A Private Limited Company is a separate legal person.
                It can own assets, owe money and enter into agreements in
                its own name, independently of its members.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5 md:p-6">
            <h3 className="mb-4 font-bold text-slate-900">
              What Does This Mean In Real Life?
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [Building, "Own Property", "The company can purchase or own business assets in its own name."],
                [Handshake, "Sign Contracts", "It can enter into agreements with customers, suppliers and other businesses."],
                [Wallet, "Maintain Finances", "It can operate a bank account and maintain its own financial records."],
                [Gavel, "Legal Proceedings", "It can sue or be sued as a separate legal entity."],
              ].map(([Icon, title, description]) => (
                <div key={title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <InfoBox title="Important Distinction">
            Registering a company does not make its founders disappear from
            the business. They may still act as shareholders, directors,
            employees or guarantors. The distinction is that the company
            itself has its own legal identity.
          </InfoBox>
        </section>

        {/* OWNERSHIP */}
        <section id="ownership" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="03 · WHO OWNS THE BUSINESS?"
            description="A company can have multiple owners without dividing its physical assets between them. Ownership is represented by shares."
          >
            How Ownership Works Through Shares
          </SectionTitle>

          <p className="text-sm leading-8 text-slate-600 md:text-base">
            When someone invests in a company in exchange for shares, that
            person becomes a shareholder. The number and class of shares
            held determine their ownership rights.
          </p>

          <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
            <ShareDiagram />

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-slate-900">
                  What Does 60% Ownership Mean?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  If a person holds 600 out of 1,000 equal-rights shares,
                  that person owns 60% of the issued shares.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Does Ownership Mean Receiving 60% Of Every Payment?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  No. Company revenue belongs to the company, not directly
                  to its shareholders. A shareholder may receive dividends
                  when properly declared or realize value through a sale of
                  shares, subject to applicable rules.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Can Ownership Change?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Yes. Shares may be transferred or newly issued, subject
                  to the Articles of Association, applicable law and
                  relevant approvals.
                </p>
              </div>
            </div>
          </div>

          <InfoBox title="An Important Business Reality">
            If an investor receives newly issued shares, existing
            shareholders' percentage ownership may decrease. This is
            called dilution. It does not necessarily mean their original
            shares have been taken away.
            <br />
            <br />
            A company's ownership percentage and its actual market value
            are also two different things.
          </InfoBox>
        </section>

        {/* SHAREHOLDERS AND DIRECTORS */}
        <section id="people" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="04 · PEOPLE AND RESPONSIBILITIES"
            description="Owning a company and managing a company are different roles, even though one individual can perform both."
          >
            Shareholders Vs Directors
          </SectionTitle>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Users size={25} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Shareholders</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Shareholders are the owners of the company through their
                shareholdings.
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-purple-600" size={17} /> Hold shares in the company.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-purple-600" size={17} /> Exercise voting rights according to their share rights.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-purple-600" size={17} /> May receive dividends when declared.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-purple-600" size={17} /> Participate in specified member decisions.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <BriefcaseBusiness size={25} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Directors</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Directors are responsible for the company's management and
                governance through its board.
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-cyan-600" size={17} /> Guide business strategy and decisions.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-cyan-600" size={17} /> Oversee business operations.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-cyan-600" size={17} /> Perform statutory and fiduciary duties.</li>
                <li className="flex gap-2"><CheckCircle2 className="shrink-0 text-cyan-600" size={17} /> Ensure appropriate governance and compliance.</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="mb-3 font-bold text-slate-900">
              Can The Same Person Be Both?
            </h3>
            <p className="text-sm leading-7 text-slate-600">
              Yes. For example, two friends may incorporate a company, each
              hold shares and both become directors. They are owners in
              their capacity as shareholders and managers in their capacity
              as directors.
            </p>
          </div>
        </section>
<AdSlot />
        {/* LIABILITY */}
        <section id="liability" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="05 · FINANCIAL PROTECTION"
            description="Limited liability is one of the main reasons entrepreneurs consider this structure. However, understanding its boundaries is essential."
          >
            Understanding Limited Liability
          </SectionTitle>

          <p className="text-sm leading-8 text-slate-600 md:text-base">
            In a company limited by shares, the liability of a shareholder
            is generally limited to the unpaid amount, if any, on the shares
            held by that shareholder.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
              <ShieldCheck className="mb-3 text-emerald-700" size={30} />
              <h3 className="font-bold text-slate-900">
                When The Company Owes Money
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                If the company borrows money and cannot repay it, the
                company is ordinarily responsible for its debt. A
                shareholder does not automatically become personally
                responsible merely because they own shares.
              </p>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5">
              <ShieldAlert className="mb-3 text-orange-700" size={30} />
              <h3 className="font-bold text-slate-900">
                When Personal Responsibility Can Arise
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Personal guarantees, fraud, personal wrongdoing, statutory
                liabilities and certain legal violations can create
                personal exposure depending on the circumstances.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5 md:p-6">
            <h3 className="mb-4 font-bold text-slate-900">
              A Practical Borrowing Example
            </h3>
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div className="rounded-xl bg-blue-50 p-4 text-center">
                <Building2 className="mx-auto mb-2 text-blue-700" size={28} />
                <p className="font-bold text-slate-900">Company Loan</p>
                <p className="mt-1 text-sm text-slate-600">
                  The company borrows ₹10 lakh.
                </p>
              </div>
              <ArrowRight className="mx-auto rotate-90 text-slate-400 md:rotate-0" size={25} />
              <div className="rounded-xl bg-emerald-50 p-4 text-center">
                <ShieldCheck className="mx-auto mb-2 text-emerald-700" size={28} />
                <p className="font-bold text-slate-900">Separate Liability</p>
                <p className="mt-1 text-sm text-slate-600">
                  The company is responsible for repayment.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Now suppose a director personally guarantees that loan.
              The lender may be able to enforce that guarantee against
              the director according to its terms. The company's limited
              liability does not cancel a separate personal guarantee.
            </p>
          </div>

          <InfoBox icon={AlertTriangle} color="orange" title="Do Not Misunderstand The Protection">
            Limited liability is not immunity from every business loss,
            personal guarantee or legal consequence. It protects members
            within the legal framework; it does not authorize fraud,
            misuse of company funds or unlawful conduct.
          </InfoBox>
        </section>

        {/* REQUIREMENTS */}
        <section id="requirements" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="06 · ELIGIBILITY IN INDIA"
            description="The Companies Act, 2013 establishes the basic framework for forming and operating a Private Limited Company in India."
          >
            Basic Requirements In India
          </SectionTitle>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={Users} title="Minimum 2 Members" color="purple">
              A normal Private Limited Company requires at least two
              subscribers or members. An OPC is a separate one-person
              company category.
            </FeatureCard>
            <FeatureCard icon={UserRound} title="Minimum 2 Directors" color="blue">
              A Private Limited Company must generally have at least
              two individual directors.
            </FeatureCard>
            <FeatureCard icon={Globe} title="Resident Director" color="green">
              At least one director must satisfy the applicable Indian
              residency requirement under Section 149(3).
            </FeatureCard>
            <FeatureCard icon={Building} title="Registered Office" color="orange">
              A registered office address in India is required for
              official communications.
            </FeatureCard>
            <FeatureCard icon={Coins} title="No General Minimum Capital" color="cyan">
              There is no general statutory minimum paid-up capital
              requirement for incorporating an ordinary Private Limited
              Company.
            </FeatureCard>
            <FeatureCard icon={FileCheck} title="Legal Registration" color="purple">
              Incorporation must be completed with the Registrar of
              Companies under the Companies Act.
            </FeatureCard>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-blue-200">
            <div className="bg-blue-50 p-4">
              <h3 className="font-bold text-blue-900">
                Important Statutory Conditions
              </h3>
            </div>
            <div className="space-y-3 p-5 text-sm leading-7 text-slate-600">
              <p>
                <strong className="text-slate-900">Members:</strong> The
                ordinary maximum is 200 members, subject to statutory
                exclusions and rules. An OPC is treated separately.
              </p>
              <p>
                <strong className="text-slate-900">Share transfers:</strong>{" "}
                The company's Articles must restrict the right to transfer
                shares.
              </p>
              <p>
                <strong className="text-slate-900">Public invitation:</strong>{" "}
                A Private Limited Company cannot invite the public to
                subscribe for its securities.
              </p>
              <p>
                <strong className="text-slate-900">Company name:</strong>{" "}
                Its registered name ordinarily ends with
                "Private Limited".
              </p>
            </div>
          </div>
        </section>

        {/* FORMATION */}
        <section id="formation" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="07 · STARTING A COMPANY"
            description="In India, incorporation is handled through the Ministry of Corporate Affairs (MCA) and the Registrar of Companies."
          >
            How A Private Limited Company Is Formed
          </SectionTitle>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <ProcessStep number="01" title="Decide The Business Structure">
                Identify the proposed shareholders, directors, ownership
                arrangement and business activities.
              </ProcessStep>
              <ProcessStep number="02" title="Choose A Company Name">
                Select a suitable name that follows MCA naming rules and
                is not prohibited or conflicting with existing names.
              </ProcessStep>
              <ProcessStep number="03" title="Prepare Incorporation Documents">
                Prepare the Memorandum of Association, Articles of
                Association, identity details, registered office proof
                and required declarations.
              </ProcessStep>
              <ProcessStep number="04" title="File SPICe+ Forms">
                Submit the relevant incorporation application and linked
                forms through the MCA portal.
              </ProcessStep>
              <ProcessStep number="05" title="Registrar Reviews The Application">
                The Registrar examines the submitted information and may
                request clarification or resubmission.
              </ProcessStep>
              <ProcessStep number="06" title="Receive Incorporation Certificate">
                Once approved, the company receives its Certificate of
                Incorporation and Corporate Identification Number (CIN).
              </ProcessStep>
            </div>

            <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6">
              <div className="mb-5 flex items-center gap-3">
                <Landmark size={28} className="text-blue-700" />
                <div>
                  <h3 className="font-bold text-slate-900">MCA Portal</h3>
                  <p className="text-xs text-slate-500">
                    Government incorporation platform
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-blue-200 bg-white p-4">
                <p className="mb-3 font-bold text-blue-800">
                  SPICe+ Incorporation Process
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-lg bg-blue-50 p-3">
                    <BadgeCheck className="text-blue-700" size={21} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Part A
                      </p>
                      <p className="text-xs text-slate-500">
                        Company name reservation
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-indigo-50 p-3">
                    <FileText className="text-indigo-700" size={21} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Part B
                      </p>
                      <p className="text-xs text-slate-500">
                        Incorporation and integrated services
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-emerald-50 p-3">
                    <CheckCircle2 className="text-emerald-700" size={21} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Approval
                      </p>
                      <p className="text-xs text-slate-500">
                        Certificate of Incorporation and CIN
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                SPICe+ integrates multiple incorporation-related services.
                The precise forms, supporting documents, fees and approvals
                depend on the applicant and company circumstances.
              </p>

              <a
                href="https://www.mca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
              >
                Visit Ministry of Corporate Affairs <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>
<AdSlot />
        {/* DOCUMENTS */}
        <section id="documents" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="08 · DOCUMENTS AND IDENTIFICATION"
            description="Each document serves a different purpose. Some define the company's structure, while others establish its identity and regulatory registrations."
          >
            Important Company Documents
          </SectionTitle>

          <div className="space-y-4">
            {[
              {
                title: "Certificate of Incorporation (COI)",
                icon: BadgeCheck,
                color: "bg-emerald-100 text-emerald-700",
                text: "The official certificate issued by the Registrar of Companies confirming that the company has been incorporated.",
              },
              {
                title: "Memorandum of Association (MOA)",
                icon: BookOpen,
                color: "bg-blue-100 text-blue-700",
                text: "Defines important foundational matters, including the company's name, registered office state, objects and liability structure.",
              },
              {
                title: "Articles of Association (AOA)",
                icon: FileText,
                color: "bg-purple-100 text-purple-700",
                text: "Contains internal rules for company administration, management, share transfers, meetings and other governance matters.",
              },
              {
                title: "Corporate Identification Number (CIN)",
                icon: Fingerprint,
                color: "bg-cyan-100 text-cyan-700",
                text: "A unique identification number allotted to the company upon registration.",
              },
              {
                title: "Permanent Account Number (PAN)",
                icon: ReceiptText,
                color: "bg-orange-100 text-orange-700",
                text: "The company's tax identification number used for income-tax-related matters.",
              },
              {
                title: "Tax Deduction and Collection Account Number (TAN)",
                icon: Wallet,
                color: "bg-indigo-100 text-indigo-700",
                text: "Used for applicable tax deduction and collection compliance.",
              },
            ].map(({ title, icon: Icon, color, text }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-slate-200 p-4 md:p-5"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <InfoBox title="MOA And AOA Are Not The Same">
            Think of the MOA as defining the company's foundational
            framework and permitted objects, while the AOA provides
            rules for its internal governance and administration.
          </InfoBox>
        </section>

        {/* OPERATIONS */}
        <section id="operations" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="09 · BEHIND THE BUSINESS"
            description="Once registered, the company must function as an independent organization rather than treating all its activities as the personal transactions of its founders."
          >
            How A Private Limited Company Operates
          </SectionTitle>

          <div className="grid gap-4 md:grid-cols-2">
            <FeatureCard icon={Building2} title="Business Operations">
              The company sells products or services, signs agreements,
              manages suppliers, serves customers and employs people.
            </FeatureCard>
            <FeatureCard icon={Wallet} title="Financial Management" color="green">
              It maintains company bank accounts, records income and
              expenditure, tracks assets and manages liabilities.
            </FeatureCard>
            <FeatureCard icon={Users} title="Decision Making" color="purple">
              Directors and shareholders make decisions according to
              their respective powers under company law and the AOA.
            </FeatureCard>
            <FeatureCard icon={TrendingUp} title="Business Growth" color="orange">
              It may expand operations, hire employees, borrow funds
              and raise investment through lawful means.
            </FeatureCard>
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 md:p-7">
            <h3 className="mb-5 font-bold text-slate-900">
              Follow The Flow Of A Typical Business Transaction
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [Handshake, "Customer", "Places an order"],
                [Building2, "Company", "Provides the product or service"],
                [Wallet, "Company Account", "Receives payment"],
                [ReceiptText, "Financial Records", "Records the transaction"],
              ].map(([Icon, title, description], index) => (
                <div key={title} className="relative rounded-xl border border-white bg-white p-4 shadow-sm">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Icon size={21} />
                  </span>
                  <p className="font-bold text-slate-900">{title}</p>
                  <p className="mt-1 text-xs leading-6 text-slate-500">
                    {description}
                  </p>
                  {index < 3 && (
                    <ArrowRight className="absolute right-3 top-5 hidden text-blue-400 lg:block" size={17} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPLIANCE */}
        <section id="compliance" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="10 · THE RESPONSIBILITY OF INCORPORATION"
            description="Registration is only the beginning. A company continues to have statutory responsibilities even when business activity is low."
          >
            Ongoing Responsibilities And Compliance
          </SectionTitle>

          <div className="grid gap-4 md:grid-cols-2">
            <FeatureCard icon={ReceiptText} title="Accounting Records" color="blue">
              Maintain proper books of account and supporting records
              of financial transactions.
            </FeatureCard>
            <FeatureCard icon={CalendarCheck} title="Annual Filings" color="purple">
              File applicable financial statements and annual returns
              with the Registrar of Companies.
            </FeatureCard>
            <FeatureCard icon={ClipboardCheck} title="Board Meetings" color="green">
              Follow applicable board meeting, shareholder meeting
              and governance requirements.
            </FeatureCard>
            <FeatureCard icon={Scale} title="Statutory Audit" color="orange">
              Companies are generally required to have their financial
              statements audited by a qualified statutory auditor.
            </FeatureCard>
            <FeatureCard icon={FileCheck} title="Income Tax Returns" color="cyan">
              Meet applicable income-tax filing and payment obligations.
            </FeatureCard>
            <FeatureCard icon={ShieldCheck} title="Other Registrations" color="purple">
              Comply with GST, labour, professional tax and other
              applicable laws depending on the business.
            </FeatureCard>
          </div>

          <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/70 p-5">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-orange-700" size={23} />
              <div>
                <h3 className="font-bold text-slate-900">
                  An Important Reality For Small Businesses
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Imagine registering a company but not generating any
                  revenue for several months. The company does not
                  automatically stop existing. Applicable annual filings,
                  accounting, audit and other statutory obligations may
                  still continue.
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Failure to comply can result in additional fees,
                  penalties and other legal consequences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TAXATION */}
        <section id="taxation" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="11 · MONEY AND TAX"
            description="A company has its own financial identity, so its income and expenses are not automatically treated as the personal income and expenses of its shareholders."
          >
            Taxation And Financial Matters
          </SectionTitle>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
              <CircleDollarSign className="mb-3 text-blue-700" size={29} />
              <h3 className="font-bold text-slate-900">Company Taxation</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A domestic company is generally subject to corporate
                income-tax provisions. The applicable tax regime, rate,
                deductions and conditions depend on its circumstances
                and current tax law.
              </p>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
              <Coins className="mb-3 text-purple-700" size={29} />
              <h3 className="font-bold text-slate-900">Shareholder Income</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A shareholder may receive salary for genuine employment
                or directorial services, or dividends when declared.
                Each has its own applicable tax treatment.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5 md:p-6">
            <h3 className="mb-4 font-bold text-slate-900">
              Understand The Difference Between Revenue, Profit And Dividend
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="font-bold text-blue-800">Revenue</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Money earned through business activities.
                </p>
              </div>
              <div className="rounded-xl bg-purple-50 p-4">
                <p className="font-bold text-purple-800">Profit</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The financial surplus after applicable expenses.
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="font-bold text-emerald-800">Dividend</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A distribution to shareholders when lawfully declared.
                </p>
              </div>
            </div>
          </div>

          <InfoBox title="A Common Misconception">
            If a company receives ₹20 lakh from customers, its
            shareholders cannot simply divide that amount among
            themselves. Business expenses, liabilities, taxes and
            applicable distribution rules must be considered.
          </InfoBox>
        </section>

        {/* ADVANTAGES */}
        <section id="advantages" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="12 · WHY ENTREPRENEURS CHOOSE IT"
            description="A Private Limited Company offers a formal structure that can be useful when a business plans to involve multiple owners, raise investment or build long-term operations."
          >
            Advantages Of A Private Limited Company
          </SectionTitle>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Limited Liability", "Shareholders generally have limited liability for company debts."],
              ["Separate Legal Identity", "The business can own assets and enter contracts independently."],
              ["Continuity", "The company can continue despite changes in ownership or management."],
              ["Investment Opportunities", "It can issue shares to eligible investors through lawful procedures."],
              ["Ownership Flexibility", "Different shareholders can hold different ownership percentages and permitted share classes."],
              ["Business Credibility", "A formal corporate structure may help when dealing with institutional clients, suppliers and investors."],
              ["Structured Governance", "Defined roles and documented decisions can improve accountability."],
              ["Expansion Potential", "The structure can support larger operations and more complex ownership arrangements."],
            ].map(([title, description]) => (
              <div key={title} className="flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50/40 p-4">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={20} />
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
<AdSlot />
        {/* DISADVANTAGES */}
        <section id="limitations" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="13 · THE OTHER SIDE"
            description="The same formal structure that provides legal separation and governance also brings additional costs, procedures and responsibilities."
          >
            Disadvantages And Limitations
          </SectionTitle>

          <div className="space-y-4">
            {[
              ["Higher Compliance Burden", "Accounting, audit, statutory filings and corporate governance requirements can demand ongoing professional support."],
              ["Operating Costs", "Incorporation, accounting, audit and compliance services can add recurring expenses."],
              ["Less Informal Decision Making", "Important decisions may require board or shareholder approvals and proper documentation."],
              ["Restricted Share Transfers", "Shares cannot always be freely transferred like ordinary publicly traded shares."],
              ["Public Fundraising Restrictions", "A Private Limited Company cannot invite the general public to subscribe to its securities."],
              ["Disclosure Requirements", "Certain company information and filings become part of public regulatory records."],
              ["Closure Is Not Automatic", "Stopping business operations does not automatically dissolve the company or remove outstanding obligations."],
            ].map(([title, description]) => (
              <div key={title} className="flex gap-3 rounded-xl border border-orange-100 bg-orange-50/40 p-4">
                <AlertTriangle className="mt-0.5 shrink-0 text-orange-600" size={20} />
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARISON */}
        <section id="comparison" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="14 · UNDERSTANDING THE ALTERNATIVES"
            description="Different business structures solve different problems. A company is not automatically the best choice for every entrepreneur."
          >
            Private Limited Company Vs Other Structures
          </SectionTitle>

          <ComparisonTable />

          <p className="mt-4 text-xs leading-6 text-slate-500">
            Simplified general comparison under Indian law. A partnership
            firm, LLP and company have distinct legal and regulatory
            characteristics. Actual liability and compliance depend on
            the applicable structure and circumstances.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-blue-50 p-5">
              <h3 className="font-bold text-slate-900">
                Private Limited Vs LLP
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A Private Limited Company has share-based ownership and
                a board of directors. An LLP has partners and designated
                partners, with a different internal governance structure.
              </p>
            </div>
            <div className="rounded-xl bg-purple-50 p-5">
              <h3 className="font-bold text-slate-900">
                Private Limited Vs Public Limited
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A Private Limited Company restricts share transfers and
                cannot invite the public to subscribe to its securities.
                A public company has a different legal framework and
                may raise funds from the public subject to applicable law.
              </p>
            </div>
          </div>
        </section>

        {/* REAL WORLD EXAMPLES */}
        <section id="examples" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="15 · REAL-WORLD APPLICATION"
            description="The following fictional situations demonstrate why different entrepreneurs may choose a Private Limited Company."
          >
            Real-World Business Situations
          </SectionTitle>

          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-blue-50 p-4">
                <Building2 className="text-blue-700" size={25} />
                <h3 className="font-bold text-slate-900">
                  Example 1: Two Friends Building A Technology Business
                </h3>
              </div>
              <div className="p-5">
                Two friends develop a software product. One contributes
                technical expertise while the other manages sales and
                operations.
                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                  <p className="mb-2 text-sm font-bold text-blue-800">
                    Why A Private Limited Company?
                  </p>
                  <p className="text-sm leading-7 text-slate-600">
                    They can establish ownership through shares, define
                    their respective management responsibilities and
                    potentially bring in investors later.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-purple-50 p-4">
                <Coins className="text-purple-700" size={25} />
                <h3 className="font-bold text-slate-900">
                  Example 2: A Startup Receiving Investment
                </h3>
              </div>
              <div className="p-5">
                A startup develops a promising product. An investor is
                interested in providing capital in exchange for an
                ownership stake.
                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                  <p className="mb-2 text-sm font-bold text-purple-800">
                    Why A Private Limited Company?
                  </p>
                  <p className="text-sm leading-7 text-slate-600">
                    Its share-based ownership structure can facilitate
                    investment through the issue or transfer of shares,
                    subject to valuation, documentation and applicable
                    legal requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-emerald-50 p-4">
                <TrendingUp className="text-emerald-700" size={25} />
                <h3 className="font-bold text-slate-900">
                  Example 3: A Growing Manufacturing Business
                </h3>
              </div>
              <div className="p-5">
                A manufacturing business wants to purchase machinery,
                employ workers, supply larger customers and expand
                production.
                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                  <p className="mb-2 text-sm font-bold text-emerald-800">
                    Why A Private Limited Company?
                  </p>
                  <p className="text-sm leading-7 text-slate-600">
                    A formal corporate structure provides a distinct
                    contracting entity, structured ownership and a
                    framework for long-term business management.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 bg-orange-50 p-4">
                <UserRound className="text-orange-700" size={25} />
                <h3 className="font-bold text-slate-900">
                  Example 4: A Small Individual Freelancer
                </h3>
              </div>
              <div className="p-5">
                A freelancer works independently, has a few clients and
                earns a modest income without plans to bring in partners
                or investors.
                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                  <p className="mb-2 text-sm font-bold text-orange-800">
                    Would A Private Limited Company Be Necessary?
                  </p>
                  <p className="text-sm leading-7 text-slate-600">
                    Not necessarily. A proprietorship may be simpler and
                    more economical. The additional company compliance
                    burden may not justify the benefits at this stage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DECISION */}
        <section id="decision" className="scroll-mt-8 pt-14">
          <SectionTitle
            eyebrow="16 · MAKING A BUSINESS DECISION"
            description="The right structure depends on the actual needs of a business, not simply on which structure sounds more professional."
          >
            When Does A Private Limited Company Make Sense?
          </SectionTitle>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-emerald-800">
                <CheckCircle2 size={21} />
                It May Be Suitable When
              </h3>
              <ul className="space-y-3 text-sm leading-7 text-slate-600">
                <li>• Multiple people want formal ownership.</li>
                <li>• The business plans to seek equity investment.</li>
                <li>• Long-term expansion is a major objective.</li>
                <li>• A separate legal entity is commercially useful.</li>
                <li>• The founders can manage ongoing compliance.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-orange-800">
                <CircleHelp size={21} />
                Think Carefully When
              </h3>
              <ul className="space-y-3 text-sm leading-7 text-slate-600">
                <li>• The business is very small and uncomplicated.</li>
                <li>• Revenue is uncertain and ongoing costs matter.</li>
                <li>• There is no real need for multiple shareholders.</li>
                <li>• The founders are not ready for statutory compliance.</li>
                <li>• A simpler legal structure meets the business needs.</li>
              </ul>
            </div>
          </div>

          <InfoBox title="The Better Question To Ask">
            Instead of asking, "Which business structure is the most
            prestigious?", ask, "Which structure provides the legal,
            financial and operational framework my business actually
            needs?"
          </InfoBox>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="pt-16">
          <SectionTitle
            eyebrow="PUTTING THE CONCEPT INTO PRACTICE"
          >
            Imagine You Are Starting A Business
          </SectionTitle>

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-5 md:p-9">
            <div className="mx-auto max-w-3xl">
              <div className="mb-7 text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Lightbulb size={34} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 md:text-2xl">
                  You And A Friend Want To Start A Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  You have an idea, your friend has the skills, and both
                  of you want to build something that can grow.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-purple-200 bg-white p-4 md:p-5">
                  <div className="flex items-center gap-3">
                    <Users className="text-purple-700" size={24} />
                    <p className="font-bold text-slate-900">
                      First: Decide Ownership
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    You agree to hold 60% of the shares and your friend
                    holds 40%, with the rights documented appropriately.
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-white p-4 md:p-5">
                  <div className="flex items-center gap-3">
                    <Building2 className="text-blue-700" size={24} />
                    <p className="font-bold text-slate-900">
                      Next: Register The Company
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    You complete the required incorporation process.
                    Your company receives its own legal identity.
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-200 bg-white p-4 md:p-5">
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="text-cyan-700" size={24} />
                    <p className="font-bold text-slate-900">
                      Then: Run The Business
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    The company signs customer contracts, receives
                    payments, hires employees and manages its own finances.
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-white p-4 md:p-5">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="text-emerald-700" size={24} />
                    <p className="font-bold text-slate-900">
                      Finally: Grow Responsibly
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    You may attract investors, expand operations and
                    increase the company's value while continuing to
                    meet legal and financial responsibilities.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-blue-700 p-5 text-center text-white">
                <Building2 className="mx-auto mb-2" size={29} />
                <p className="text-lg font-bold">
                  Two Founders. One Company. Shared Ownership.
                </p>
                <p className="mt-2 text-sm leading-7 text-blue-100">
                  That is the basic idea behind a Private Limited Company:
                  an independent business entity with structured ownership,
                  management and responsibilities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL TAKEAWAY */}
        <section className="pt-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Final Understanding
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600 md:text-base">
              A Private Limited Company is more than a registered business
              name. It is a separate legal entity with shareholders,
              directors, share-based ownership, financial responsibilities
              and statutory obligations. Its structure can support
              investment, continuity and expansion, but it also requires
              disciplined management and ongoing compliance.
            </p>
            <p className="mt-3 text-sm leading-8 text-slate-600 md:text-base">
              Understanding both its benefits and responsibilities helps
              entrepreneurs choose a business structure based on their
              actual objectives rather than assumptions.
            </p>
          </div>
        </section>

        {/* REFERENCES */}
        <section className="pt-12">
          <div className="border-t border-slate-200 pt-7">
            <h2 className="mb-4 font-bold text-slate-900">
              Official References And Further Reading
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <FileText className="shrink-0 text-blue-700" size={22} />
                <span>
                  <strong className="block text-sm text-slate-900">
                    Companies Act, 2013
                  </strong>
                  <span className="text-xs text-slate-500">
                    India Code · Government of India
                  </span>
                </span>
                <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
              </a>

              <a
                href="https://www.mca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <Landmark className="shrink-0 text-blue-700" size={22} />
                <span>
                  <strong className="block text-sm text-slate-900">
                    Ministry Of Corporate Affairs
                  </strong>
                  <span className="text-xs text-slate-500">
                    Company registration and filings
                  </span>
                </span>
                <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
              </a>

              <a
                href="https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <ClipboardCheck className="shrink-0 text-blue-700" size={22} />
                <span>
                  <strong className="block text-sm text-slate-900">
                    Company Incorporation FAQs
                  </strong>
                  <span className="text-xs text-slate-500">
                    Official MCA guidance
                  </span>
                </span>
                <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
              </a>

              <a
                href="https://www.mca.gov.in/content/mca/global/en/mca/e-filing/incorporation-change-services.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <FileCheck className="shrink-0 text-blue-700" size={22} />
                <span>
                  <strong className="block text-sm text-slate-900">
                    Incorporation Services
                  </strong>
                  <span className="text-xs text-slate-500">
                    MCA e-filing services
                  </span>
                </span>
                <ArrowRight className="ml-auto shrink-0 text-slate-400" size={16} />
              </a>
            </div>

            <p className="mt-6 text-xs leading-6 text-slate-500">
              Educational information based on the Indian legal framework.
              Company law, tax rules and regulatory requirements may change.
              Specific incorporation, taxation and compliance decisions
              should be checked against current applicable law and
              professional guidance.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
