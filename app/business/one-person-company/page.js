
import Link from "next/link";
import {
  UserRound,
  Building2,
  ShieldCheck,
  Users,
  FileText,
  Wallet,
  Scale,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  BriefcaseBusiness,
  Landmark,
  UserCheck,
  ClipboardCheck,
  Calculator,
  TrendingUp,
  AlertTriangle,
  BadgeCheck,
  GitBranch,
  CircleDollarSign,
  FileCheck,
  Clock,
  Target,
  RefreshCw,
  Handshake,
  LockKeyhole,
  Building,
  ArrowDown,
  Check,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "One Person Company (OPC): Meaning, Benefits & Registration in India",
  description:
    "Understand One Person Company (OPC) in India, including ownership, nominee requirements, limited liability, registration, compliance, taxation, advantages and limitations.",
};

const relatedTopics = [
  {
    title: "Sole Proprietorship",
    href: "/business/sole-proprietorship",
    description: "A business owned and operated by one individual.",
    icon: UserRound,
    color: "blue",
  },
  {
    title: "Partnership Business",
    href: "/business/partnership-business",
    description: "A business owned by two or more partners.",
    icon: Handshake,
    color: "violet",
  },
  {
    title: "Limited Liability Partnership",
    href: "/business/limited-liability-partnership",
    description: "A partnership structure with limited liability.",
    icon: ShieldCheck,
    color: "emerald",
  },
  {
    title: "One Person Company",
    href: "/business/one-person-company",
    description: "A company with one member and a separate legal identity.",
    icon: Building2,
    color: "indigo",
  },
];

const comparison = [
  {
    feature: "Owners",
    proprietor: "One",
    opc: "One member",
    partnership: "Two or more",
    llp: "Two or more partners",
  },
  {
    feature: "Separate Legal Identity",
    proprietor: "No",
    opc: "Yes",
    partnership: "Generally no",
    llp: "Yes",
  },
  {
    feature: "Liability",
    proprietor: "Unlimited",
    opc: "Generally limited",
    partnership: "Generally unlimited",
    llp: "Generally limited",
  },
  {
    feature: "Registration",
    proprietor: "Business-specific registrations",
    opc: "Companies Act registration",
    partnership: "Partnership deed and applicable registrations",
    llp: "LLP Act registration",
  },
  {
    feature: "Ownership",
    proprietor: "Individual",
    opc: "Single member",
    partnership: "Partners",
    llp: "Partners",
  },
];

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
        {children}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    purple: "bg-violet-50 text-violet-600 border-violet-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
      <div className="text-sm leading-7 text-gray-600">{children}</div>
    </div>
  );
}

export default function OnePersonCompanyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO SECTION */}

        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 sm:p-9 lg:p-11">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Building2 size={16} />
                Business Structures · India
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                One Person{" "}
                <span className="text-blue-600">Company</span>{" "}
                <span className="text-gray-900">(OPC)</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 sm:text-lg">
                Want to build a company without bringing in a business
                partner? A One Person Company allows a single individual
                to establish a registered company with its own legal
                identity, while retaining individual ownership and control.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/90 px-4 py-3 text-sm text-gray-700 shadow-sm">
                  <UserRound size={17} className="text-blue-600" />
                  Single Member
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/90 px-4 py-3 text-sm text-gray-700 shadow-sm">
                  <ShieldCheck size={17} className="text-emerald-600" />
                  Limited Liability
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/90 px-4 py-3 text-sm text-gray-700 shadow-sm">
                  <Building2 size={17} className="text-indigo-600" />
                  Separate Legal Entity
                </div>
              </div>

              <p className="mt-6 text-sm leading-6 text-gray-600">
                The central idea: You can be the only owner, but the
                business operates as a company rather than simply as
                your personal business.
              </p>
            </div>

            {/* HERO VISUAL */}

            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-200 bg-white p-5 shadow-lg">
                <div className="mb-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                    <UserRound size={34} />
                  </div>
                  <p className="mt-3 font-bold text-gray-900">
                    Single Owner
                  </p>
                  <p className="text-xs text-gray-500">
                    One individual member
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="rounded-full bg-blue-50 p-2 text-blue-600">
                    <ArrowDown size={20} />
                  </div>
                </div>

                <div className="my-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Building2 size={26} />
                  </div>
                  <p className="mt-3 font-bold text-indigo-950">
                    OPC Private Limited
                  </p>
                  <p className="mt-1 text-xs text-indigo-700">
                    Separate legal identity
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-center">
                    <ShieldCheck className="mx-auto text-emerald-600" size={22} />
                    <p className="mt-2 text-xs font-bold text-emerald-800">
                      Liability Protection
                    </p>
                  </div>
                  <div className="rounded-xl bg-orange-50 p-3 text-center">
                    <UserCheck className="mx-auto text-orange-600" size={22} />
                    <p className="mt-2 text-xs font-bold text-orange-800">
                      Nominee
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-3 -top-4 rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs font-bold text-blue-700 shadow-md">
                One Owner, One Company
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}

        <section className="mt-10 hidden rounded-2xl border border-gray-200 bg-gray-50 p-6 lg:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
              <Target size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-950">
                What You Will Understand
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Follow the learning path to understand OPC from ownership
                to practical business decisions.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["01", "Meaning and Legal Identity", "#meaning"],
              ["02", "Ownership and Nominee", "#ownership"],
              ["03", "How OPC Actually Works", "#working"],
              ["04", "Registration Process", "#registration"],
              ["05", "Compliance and Taxation", "#compliance"],
              ["06", "Advantages and Limitations", "#pros-cons"],
              ["07", "OPC vs Other Structures", "#comparison"],
              ["08", "Practical Business Decisions", "#decision"],
            ].map(([number, label, href]) => (
              <a
                key={number}
                href={href}
                className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                  {number}
                </span>
                <span className="text-sm font-bold text-gray-700 group-hover:text-blue-700">
                  {label}
                </span>
                <ArrowRight
                  size={15}
                  className="ml-auto text-gray-400 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 1 */}

        <section id="meaning" className="mt-14 scroll-mt-24">
          <SectionHeading
            eyebrow="01 · Basic Understanding"
            description="An OPC combines individual ownership with the legal structure of a registered company."
          >
            What Is A <span className="text-blue-600">One Person Company?</span>
          </SectionHeading>

          <p className="text-base leading-8 text-gray-700">
            A One Person Company (OPC) is a type of private company
            recognized under Section 2(62) of the Companies Act, 2013.
            It has only one person as its member or shareholder.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-700">
            Before OPC was introduced, an individual generally had to
            choose between operating a business personally or bringing
            another person into a company structure. OPC provides another
            option: a single person can establish a company without
            requiring a second shareholder.
          </p>

          <div className="mt-6 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-5">
            <div className="flex gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-gray-900">
                  Think Of It This Way
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  Imagine a person running a software development business.
                  Instead of operating everything directly under their
                  personal identity, they establish an OPC. The company
                  can own assets, enter contracts, maintain its own bank
                  account and conduct business in its registered name.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <InfoCard
              icon={UserRound}
              title="One Member"
              color="blue"
            >
              Only one person holds membership and ownership in the OPC.
            </InfoCard>

            <InfoCard
              icon={Building2}
              title="Separate Company"
              color="indigo"
            >
              The company has its own legal identity, distinct from its
              member.
            </InfoCard>
          </div>
        </section>

        {/* SECTION 2 */}
<AdSlot />
        <section id="ownership" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="02 · Ownership Structure"
            description="The owner, director and nominee have different roles. Understanding this distinction is important before registration."
          >
            Who Owns And <span className="text-blue-600">Controls An OPC?</span>
          </SectionHeading>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={UserRound} title="Member / Owner" color="blue">
              The member holds the company's ownership through shares.
              In an OPC, there is only one member.
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="Director" color="purple">
              The director manages company affairs and carries out
              responsibilities under the Companies Act. The sole
              member can also be the director.
            </InfoCard>

            <InfoCard icon={UserCheck} title="Nominee" color="orange">
              A nominee is designated to become the member if the
              existing member dies or becomes incapable of contracting.
            </InfoCard>
          </div>

          {/* OWNERSHIP DIAGRAM */}

          <div className="mt-8 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-8">
            <h3 className="text-center text-xl font-bold text-gray-950">
              Understanding The OPC Structure
            </h3>
            <p className="mt-2 text-center text-sm text-gray-600">
              Three different responsibilities around one company.
            </p>

            <div className="mx-auto mt-7 max-w-md">
              <div className="rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <UserRound size={26} />
                </div>
                <p className="mt-2 font-bold text-gray-900">
                  Sole Member
                </p>
                <p className="text-xs text-gray-500">Company ownership</p>
              </div>

              <div className="flex justify-center py-2">
                <ArrowDown className="text-blue-500" size={24} />
              </div>

              <div className="rounded-2xl border border-indigo-200 bg-indigo-100 p-5 text-center">
                <Building2 className="mx-auto text-indigo-700" size={30} />
                <p className="mt-2 font-bold text-indigo-950">
                  OPC Private Limited
                </p>
                <p className="text-xs text-indigo-800">
                  Separate legal entity
                </p>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-violet-200 bg-white p-4 text-center">
                  <BriefcaseBusiness className="mx-auto text-violet-600" size={23} />
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    Director
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Management
                  </p>
                </div>
                <div className="rounded-xl border border-orange-200 bg-white p-4 text-center">
                  <UserCheck className="mx-auto text-orange-600" size={23} />
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    Nominee
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Contingency membership
                  </p>
                </div>
              </div>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 text-gray-600">
              The nominee does not automatically become a second owner
              during the normal operation of the company. Their role is
              connected to the specific circumstances provided under law.
            </p>
          </div>

          {/* NOMINEE EXPLANATION */}

          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900">
              Why Does An OPC Need A Nominee?
            </h3>

            <p className="mt-3 leading-8 text-gray-700">
              A company cannot simply depend on the continued availability
              of one individual without considering what happens if that
              individual dies or becomes incapable of contracting.
              Therefore, the law requires the sole member to nominate
              another eligible person with prior written consent.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-orange-700">
                  <AlertTriangle size={20} />
                  <h4 className="font-bold">Without A Nominee</h4>
                </div>
                <p className="text-sm leading-7 text-gray-700">
                  The company would face uncertainty regarding the
                  continuation of its sole membership if the owner
                  dies or becomes incapable of contracting.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 size={20} />
                  <h4 className="font-bold">With A Nominee</h4>
                </div>
                <p className="text-sm leading-7 text-gray-700">
                  A nominated person, who has given the required consent,
                  can become the member in the circumstances specified
                  under the law.
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Important: A nominee is not automatically a co-owner,
              co-founder or director. Nomination also does not replace
              the need to consider succession, inheritance and other
              applicable legal requirements.
            </p>
          </div>
        </section>

        {/* SECTION 3 */}

        <section id="working" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="03 · Real Business Operations"
            description="An OPC is not just a registration certificate. It operates as a company with its own business responsibilities."
          >
            How Does An <span className="text-blue-600">OPC Actually Work?</span>
          </SectionHeading>

          <p className="leading-8 text-gray-700">
            Once registered, an OPC can conduct lawful business activities
            in its own name. The owner makes decisions through the
            company's applicable governance process, while the company
            maintains its own financial and legal identity.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Wallet} title="Bank Account" color="blue">
              The company can maintain a bank account in its registered
              name. Business transactions should be kept separate from
              personal transactions.
            </InfoCard>

            <InfoCard icon={FileText} title="Contracts" color="purple">
              The company can enter into business agreements, subject
              to applicable law and proper authorization.
            </InfoCard>

            <InfoCard icon={Users} title="Employees" color="green">
              An OPC can hire employees and build an operating team.
              Having one member does not mean having only one worker.
            </InfoCard>

            <InfoCard icon={Landmark} title="Business Assets" color="indigo">
              The company can acquire assets and hold property in its
              own name, subject to applicable law.
            </InfoCard>

            <InfoCard icon={CircleDollarSign} title="Borrowing" color="orange">
              The company may obtain business financing, subject to
              lender conditions, eligibility and security requirements.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Business Growth" color="rose">
              An OPC can expand operations, employ people and increase
              its business scale without automatically losing OPC status
              merely because its turnover grows.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-bold text-gray-900">
              <Lightbulb size={20} className="text-blue-600" />
              Real-World Example
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              Imagine Neha, who develops accounting software. She
              establishes an OPC and becomes its sole member and director.
              Her company signs contracts with customers, pays employees,
              purchases computers and receives payments into its company
              bank account.
            </p>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              Neha remains the only shareholder, but the company is a
              separate legal person. Its revenue, expenses, contracts
              and obligations belong to the company, not automatically
              to Neha personally.
            </p>
          </div>
        </section>

        {/* SECTION 4 */}

        <section id="registration" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="04 · Starting An OPC"
            description="Registration establishes the legal company. It also creates responsibilities that continue after incorporation."
          >
            How To Register An <span className="text-blue-600">OPC In India?</span>
          </SectionHeading>

          <p className="leading-8 text-gray-700">
            OPC incorporation is completed through the Ministry of
            Corporate Affairs (MCA) using the applicable electronic
            incorporation process, generally through the SPICe+
            incorporation system.
          </p>

          <div className="mt-7 space-y-4">
            {[
              {
                n: "01",
                title: "Check Eligibility",
                icon: UserCheck,
                color: "blue",
                desc: "The proposed sole member must satisfy the eligibility requirements. The company must also have an eligible nominee with prior written consent.",
                detail: "Check citizenship, nominee eligibility and the one-OPC membership restriction.",
              },
              {
                n: "02",
                title: "Obtain Digital Signature",
                icon: LockKeyhole,
                color: "violet",
                desc: "Arrange the required Digital Signature Certificate (DSC) for the person who needs to digitally sign the incorporation documents.",
                detail: "The applicable signatories and documentation depend on the incorporation process.",
              },
              {
                n: "03",
                title: "Choose A Company Name",
                icon: Building,
                color: "indigo",
                desc: "Select a suitable name that complies with MCA naming rules and is available for registration.",
                detail: "The registered name carries the One Person Company designation and Private Limited suffix as prescribed.",
              },
              {
                n: "04",
                title: "Prepare Incorporation Documents",
                icon: FileCheck,
                color: "orange",
                desc: "Prepare the Memorandum of Association (MoA), Articles of Association (AoA), identity documents, registered office details and nominee consent.",
                detail: "Nominee consent is generally provided through the prescribed INC-3 process.",
              },
              {
                n: "05",
                title: "File SPICe+ Incorporation Forms",
                icon: ClipboardCheck,
                color: "blue",
                desc: "Submit the applicable incorporation application and linked forms through the MCA portal.",
                detail: "SPICe+ Part B, eMoA (INC-33) and eAoA (INC-34) are used as applicable.",
              },
              {
                n: "06",
                title: "Receive Certificate Of Incorporation",
                icon: BadgeCheck,
                color: "green",
                desc: "After approval, the Registrar of Companies issues the Certificate of Incorporation containing the company's Corporate Identity Number (CIN).",
                detail: "PAN and TAN allotment are integrated into the incorporation process, as applicable.",
              },
              {
                n: "07",
                title: "Complete Post-Incorporation Requirements",
                icon: CheckCircle2,
                color: "emerald",
                desc: "Arrange company banking, applicable statutory registers, accounting systems and other required registrations.",
                detail: "Complete commencement-of-business and registered-office requirements where applicable.",
              },
            ].map((step, index) => {
              const Icon = step.icon;
              const colors = {
                blue: "bg-blue-100 text-blue-700",
                violet: "bg-violet-100 text-violet-700",
                indigo: "bg-indigo-100 text-indigo-700",
                orange: "bg-orange-100 text-orange-700",
                green: "bg-green-100 text-green-700",
                emerald: "bg-emerald-100 text-emerald-700",
              };

              return (
                <div
                  key={step.n}
                  className="relative flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[step.color]}`}>
                      <Icon size={23} />
                    </div>
                    {index !== 6 && (
                      <div className="mt-2 h-full w-px bg-gray-200" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-blue-600">
                        STEP {step.n}
                      </span>
                      <h3 className="font-bold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {step.desc}
                    </p>
                    <p className="mt-2 rounded-lg bg-gray-50 p-3 text-xs leading-6 text-gray-600">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-orange-600" size={22} />
              <div>
                <h3 className="font-bold text-gray-900">
                  What About Registration Cost?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  There is no single fixed total cost for every OPC.
                  Government filing fees, state-wise stamp duty,
                  professional charges, DSC costs and other applicable
                  expenses can vary. Obtain a current estimate before
                  beginning incorporation rather than relying on a
                  generic online package price.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 */}
<AdSlot />
        <section id="compliance" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="05 · After Registration"
            description="An OPC is a company, so incorporation is only the beginning of its legal and financial responsibilities."
          >
            Compliance, Accounting And <span className="text-blue-600">Taxation</span>
          </SectionHeading>

          <p className="leading-8 text-gray-700">
            Many first-time business owners assume that because an OPC
            has one owner, its compliance requirements will be similar
            to a small personal business. This is not correct. OPCs
            receive certain procedural relaxations, but they still
            have important company-law obligations.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Calculator} title="Accounting Records" color="blue">
              Maintain proper books of account, financial records,
              invoices and supporting documents for business transactions.
            </InfoCard>

            <InfoCard icon={FileCheck} title="Statutory Audit" color="green">
              An OPC is subject to statutory audit requirements under
              the Companies Act. Small business size does not
              automatically remove this obligation.
            </InfoCard>

            <InfoCard icon={ClipboardCheck} title="Annual Filings" color="purple">
              File applicable financial statements and annual returns
              with the Registrar of Companies within prescribed timelines.
            </InfoCard>

            <InfoCard icon={Landmark} title="Income Tax" color="orange">
              The company has separate tax obligations. Its tax treatment
              is not automatically the same as the owner's personal income.
            </InfoCard>

            <InfoCard icon={FileText} title="GST And TDS" color="indigo">
              GST registration, returns and TDS compliance may apply
              depending on the business, transactions and applicable thresholds.
            </InfoCard>

            <InfoCard icon={Clock} title="Company Records" color="rose">
              Maintain required statutory registers, resolutions,
              minutes and other corporate records as applicable.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">
            <h3 className="font-bold text-gray-900">
              Does An OPC Need An Annual General Meeting (AGM)?
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              An OPC is exempt from the conventional AGM requirement.
              Its member communicates the applicable resolutions to the
              company, which are entered into the minutes book and signed
              and dated in accordance with Section 122 of the Companies Act.
            </p>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              This is a procedural relaxation, not an exemption from
              maintaining company records or completing applicable filings.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 p-5">
            <h3 className="font-bold text-gray-900">
              Important Reality: Limited Compliance Does Not Mean No Compliance
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              Even when business activity is low or the company has
              not generated revenue, applicable statutory filings and
              other obligations may continue. Budget for accounting,
              audit and annual compliance from the beginning.
            </p>
          </div>
        </section>

        {/* SECTION 6 */}

        <section id="pros-cons" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="06 · Practical Evaluation"
            description="An OPC offers a useful combination of individual ownership and company structure, but that combination comes with trade-offs."
          >
            Advantages And <span className="text-blue-600">Limitations Of OPC</span>
          </SectionHeading>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Advantages
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  [
                    "Single Ownership",
                    "No need to introduce another shareholder just to form the company.",
                  ],
                  [
                    "Separate Legal Identity",
                    "The company can own assets, enter contracts and conduct business independently.",
                  ],
                  [
                    "Limited Liability",
                    "Member liability is generally limited to the extent provided by the company's share structure and applicable law.",
                  ],
                  [
                    "Business Continuity",
                    "The company has a legal existence separate from its member, subject to applicable succession and corporate procedures.",
                  ],
                  [
                    "Professional Structure",
                    "A registered company structure may help establish credibility with certain customers, suppliers and institutions.",
                  ],
                  [
                    "Growth Flexibility",
                    "The OPC can later convert into a private or public company if its ownership structure needs to expand.",
                  ],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <Check className="mt-1 shrink-0 text-emerald-600" size={18} />
                    <div>
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-rose-100 p-3 text-rose-700">
                  <AlertTriangle size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Limitations
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  [
                    "Higher Running Costs",
                    "Audit, accounting, professional services and statutory filings create recurring expenses.",
                  ],
                  [
                    "One Member Only",
                    "You cannot simply add another shareholder while continuing as an OPC.",
                  ],
                  [
                    "Nominee Requirement",
                    "The company must maintain a valid and eligible nominee arrangement.",
                  ],
                  [
                    "Formal Documentation",
                    "Company transactions, financial records and corporate decisions need appropriate documentation.",
                  ],
                  [
                    "Separate Tax Responsibilities",
                    "The company's tax and accounting obligations require proper planning.",
                  ],
                  [
                    "Not Ideal For Every Startup",
                    "Businesses looking for multiple equity co-founders or conventional investor ownership may need another structure.",
                  ],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <XCircle className="mt-1 shrink-0 text-rose-600" size={18} />
                    <div>
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 */}

        <section id="comparison" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="07 · Choosing A Business Structure"
            description="The right structure depends on how many people own the business, the liability they can accept and the compliance they can manage."
          >
            OPC Vs Other <span className="text-blue-600">Business Structures</span>
          </SectionHeading>

          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-900">
                  <th className="p-4 font-bold">Feature</th>
                  <th className="bg-blue-50 p-4 font-bold text-blue-800">
                    OPC
                  </th>
                  <th className="p-4 font-bold">Sole Proprietorship</th>
                  <th className="p-4 font-bold">Partnership</th>
                  <th className="p-4 font-bold">LLP</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((item) => (
                  <tr key={item.feature} className="border-t border-gray-200">
                    <td className="p-4 font-bold text-gray-800">
                      {item.feature}
                    </td>
                    <td className="bg-blue-50/60 p-4 text-blue-900">
                      {item.opc}
                    </td>
                    <td className="p-4 text-gray-600">{item.proprietor}</td>
                    <td className="p-4 text-gray-600">{item.partnership}</td>
                    <td className="p-4 text-gray-600">{item.llp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-6 text-gray-500">
            This is a simplified comparison of the general legal structures.
            Specific liability, registration and compliance requirements
            depend on applicable laws and circumstances.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {relatedTopics.slice(0, 3).map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Icon size={23} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-900 group-hover:text-blue-700">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {topic.description}
                    </p>
                  </div>
                  <ArrowRight
                    size={19}
                    className="shrink-0 text-gray-400 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTION 8 */}

        <section id="decision" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="08 · Making A Business Decision"
          >
            When Should You <span className="text-blue-600">Choose An OPC?</span>
          </SectionHeading>

          <p className="leading-8 text-gray-700">
            OPC can be worth considering when you want to retain complete
            ownership of a registered company but also want a legal
            structure that separates your personal identity from the
            company's business activities.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle2 size={20} />
                OPC May Suit You When
              </h3>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>• You want to remain the sole shareholder.</li>
                <li>• You want a separate registered company.</li>
                <li>• You can manage recurring compliance costs.</li>
                <li>• You do not currently need multiple equity owners.</li>
                <li>• You want the option to expand into a larger company structure later.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-orange-900">
                <AlertTriangle size={20} />
                Consider Another Structure When
              </h3>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>• You are starting with multiple co-founders.</li>
                <li>• You need multiple shareholders from the beginning.</li>
                <li>• You want to share ownership with equity investors.</li>
                <li>• Your business cannot justify company compliance costs.</li>
                <li>• A simpler ownership structure meets your actual requirements.</li>
              </ul>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-6">
            <h3 className="font-bold text-gray-950">
              One Important Business Reality
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              Registering an OPC does not guarantee customers, funding,
              profits or business success. A company structure provides
              a legal framework. Your product, market demand, financial
              discipline and execution determine whether the business
              actually succeeds.
            </p>
          </div>
        </section>

        {/* SECTION 9 */}

        <section className="mt-16">
          <SectionHeading eyebrow="09 · Rules And Eligibility">
            Important <span className="text-blue-600">OPC Rules In India</span>
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={UserCheck} title="Who Can Form An OPC?" color="blue">
              Only a natural person who is an Indian citizen, whether
              resident in India or otherwise, can incorporate an OPC
              under the applicable rules.
            </InfoCard>

            <InfoCard icon={Users} title="One OPC Membership" color="purple">
              A person cannot be a member of more than one OPC or
              a nominee in more than one OPC at the same time,
              subject to the prescribed 180-day adjustment rule
              in the specified nominee situation.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="No Mandatory Conversion Threshold" color="green">
              An OPC is not required to convert merely because its
              paid-up share capital exceeds ₹50 lakh or its average
              annual turnover exceeds ₹2 crore. Those old compulsory
              conversion thresholds were removed.
            </InfoCard>

            <InfoCard icon={RefreshCw} title="Voluntary Conversion" color="orange">
              An OPC can convert into a private or public company
              by following the applicable requirements, including
              the required minimum number of members and directors.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="font-bold text-gray-900">
              Restrictions Worth Knowing
            </h3>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-gray-700">
              <li>
                <span className="font-bold">Minor:</span> A minor cannot
                become a member or nominee of an OPC.
              </li>
              <li>
                <span className="font-bold">Section 8:</span> An OPC
                cannot be incorporated or converted into a Section 8 company.
              </li>
              <li>
                <span className="font-bold">NBFC activities:</span> An OPC
                cannot carry out the prohibited non-banking financial
                investment activities specified under the incorporation rules.
              </li>
              <li>
                <span className="font-bold">Membership:</span> The company
                must continue to satisfy the single-member requirement
                while operating as an OPC.
              </li>
            </ul>
          </div>
        </section>
<AdSlot />
        {/* FINAL VISUALIZATION */}

        <section className="mt-16 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-9">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3 text-white">
              <Lightbulb size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Final Visualization
              </p>
              <h2 className="text-2xl font-bold text-gray-950">
                Imagine You Are Starting Your Own Business
              </h2>
            </div>
          </div>

          <p className="max-w-3xl text-sm leading-7 text-gray-700">
            You have developed a product, found your first customers
            and decided to build a long-term business. You want full
            ownership, but you also want your business to operate as
            a separate legal entity.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: UserRound,
                title: "Your Decision",
                text: "You decide to remain the only shareholder.",
                color: "bg-blue-100 text-blue-700",
              },
              {
                icon: FileCheck,
                title: "Your Registration",
                text: "You register an OPC with an eligible nominee.",
                color: "bg-violet-100 text-violet-700",
              },
              {
                icon: Building2,
                title: "Your Company",
                text: "Your company signs contracts and conducts business.",
                color: "bg-indigo-100 text-indigo-700",
              },
              {
                icon: TrendingUp,
                title: "Your Growth",
                text: "You expand operations while maintaining compliance.",
                color: "bg-emerald-100 text-emerald-700",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="relative rounded-2xl border border-white bg-white p-5 shadow-sm"
                >
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={22} />
                  </div>
                  <p className="mb-2 text-sm font-bold text-gray-900">
                    {item.title}
                  </p>
                  <p className="text-xs leading-6 text-gray-600">
                    {item.text}
                  </p>
                  {index !== 3 && (
                    <ArrowRight
                      className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-blue-500 lg:block"
                      size={20}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-white/90 p-5">
            <p className="text-sm font-bold text-blue-700">
              The Key Understanding
            </p>
            <p className="mt-2 text-base leading-8 text-gray-800">
              You do not need a business partner to establish a company
              under the OPC structure. You retain single-member ownership,
              while the company operates as a separate legal entity with
              its own rights, responsibilities and compliance requirements.
            </p>
          </div>
        </section>

        {/* RELATED LEARNING */}

       
{/* LIMITED LIABILITY: WHAT HAPPENS IF THE OPC CANNOT REPAY A LOAN? */}

<section id="opc-loan-liability" className="mt-16 scroll-mt-24">
  <SectionHeading
    eyebrow="Real-World Liability Example"
    description="Limited liability becomes especially important when a company borrows money but later becomes unable to repay it."
  >
    What Happens If An OPC Cannot Repay A{" "}
    <span className="text-blue-600">₹10 Lakh Loan?</span>
  </SectionHeading>

  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
        <Wallet size={25} />
      </div>
      <div>
        <h3 className="font-bold text-gray-900">A Practical Situation</h3>
        <p className="text-sm text-gray-500">
          Imagine Neha owns and manages an OPC.
        </p>
      </div>
    </div>

    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <div className="rounded-xl bg-blue-50 p-4">
        <p className="text-xs text-blue-700">Company Loan</p>
        <p className="mt-1 text-2xl font-bold text-blue-900">₹10 Lakh</p>
      </div>
      <div className="rounded-xl bg-emerald-50 p-4">
        <p className="text-xs text-emerald-700">Assets Recovered</p>
        <p className="mt-1 text-2xl font-bold text-emerald-900">₹3 Lakh</p>
      </div>
      <div className="rounded-xl bg-rose-50 p-4">
        <p className="text-xs text-rose-700">Unpaid Debt</p>
        <p className="mt-1 text-2xl font-bold text-rose-900">₹7 Lakh</p>
      </div>
    </div>

    <div className="mt-6">
      <h3 className="font-bold text-gray-900">
        What Happens To The Remaining ₹7 Lakh?
      </h3>
      <p className="mt-2 text-sm leading-7 text-gray-600">
        The business fails. The company cannot repay its ₹10 lakh loan.
        After the applicable recovery process, the lender recovers only
        ₹3 lakh from the company's available assets. The remaining
        ₹7 lakh is still an unpaid company debt.
      </p>
    </div>

    <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
      <div className="flex items-center gap-2">
        <ShieldCheck className="text-blue-700" size={21} />
        <h3 className="font-bold text-blue-950">
          Situation 1: No Personal Guarantee
        </h3>
      </div>
      <p className="mt-3 text-sm leading-7 text-gray-700">
        Assume Neha has not personally guaranteed the loan, pledged
        personal assets, or committed any act creating personal liability.
        She has also paid the full amount due on her shares.
      </p>
      <p className="mt-3 text-sm font-bold leading-7 text-blue-900">
        Result: Neha is generally not personally required to pay the
        remaining ₹7 lakh just because she owns the OPC. The unpaid
        amount remains a debt of the company. If no further assets can
        be recovered through the applicable process, the lender may
        ultimately bear the unrecovered loss.
      </p>
    </div>

    <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-5">
      <div className="flex items-center gap-2">
        <AlertTriangle className="text-orange-700" size={21} />
        <h3 className="font-bold text-orange-950">
          Situation 2: Neha Gives A Personal Guarantee
        </h3>
      </div>
      <p className="mt-3 text-sm leading-7 text-gray-700">
        Suppose the bank approved the company's loan only after Neha
        signed a personal guarantee. The company still cannot repay
        the remaining ₹7 lakh.
      </p>
      <p className="mt-3 text-sm font-bold leading-7 text-orange-900">
        Result: The bank may pursue Neha personally under the guarantee.
        Her personal liability depends on the guarantee's terms and
        applicable law. Limited liability does not protect her from
        obligations she separately accepted.
      </p>
    </div>

    <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h3 className="font-bold text-gray-900">
        Other Situations That Can Create Personal Liability
      </h3>
      <ul className="mt-3 space-y-3 text-sm leading-7 text-gray-700">
        <li>
          <span className="font-bold">Personal collateral:</span>{" "}
          Neha pledges her personal property as security for the loan.
        </li>
        <li>
          <span className="font-bold">Unpaid share capital:</span>{" "}
          An amount remains unpaid on the shares she holds.
        </li>
        <li>
          <span className="font-bold">Fraudulent conduct:</span>{" "}
          The company business is carried on with intent to defraud
          creditors, and the applicable legal process establishes
          personal responsibility.
        </li>
      </ul>
    </div>

    <div className="mt-6 border-t border-gray-200 pt-5">
      <h3 className="font-bold text-gray-900">
        So, Who Actually Bears The Loss?
      </h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="font-bold text-emerald-900">
            Without Personal Liability
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-700">
            The company bears the debt. The lender may bear the
            unrecovered loss after the applicable recovery process.
          </p>
        </div>
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
          <p className="font-bold text-orange-900">
            With Personal Liability
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-700">
            The owner may also have to pay personally, depending on
            the guarantee, security, unpaid share liability or
            applicable legal findings.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div className="mt-6 rounded-xl border-l-4 border-blue-500 bg-blue-50 p-5">
    <h3 className="font-bold text-gray-900">
      The Most Important Concept
    </h3>
    <p className="mt-2 text-sm leading-7 text-gray-700">
      An OPC separates the company's debts from the owner's personal
      finances, but it does not make business loans risk-free for
      lenders or provide absolute protection to the owner. A bank
      may require a personal guarantee precisely because the company
      has limited liability.
    </p>
  </div>
</section>


      </div>
    </main>
  );
}
