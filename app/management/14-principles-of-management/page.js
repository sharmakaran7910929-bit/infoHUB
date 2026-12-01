
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  Crown,
  GitBranch,
  Lightbulb,
  MessageSquare,
  Network,
  Scale,
  Settings,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "14 Principles of Management by Henri Fayol: Meaning & Examples",
  description:
    "Understand Henri Fayol's 14 principles of management with practical business examples, modern workplace applications, limitations, and real-world insights.",
};

const principles = [
  {
    number: "01",
    title: "Division Of Work",
    icon: ClipboardList,
    meaning:
      "Work becomes more efficient when it is divided into specific tasks and people develop expertise in the responsibilities assigned to them.",
    example:
      "In a restaurant, separate employees may handle cooking, billing, customer service, and inventory instead of asking one person to do everything.",
    reality:
      "Specialization improves speed and skill, but excessive repetition can make work boring. People may also need cross-training so the organization does not become dependent on just one specialist.",
  },
  {
    number: "02",
    title: "Authority And Responsibility",
    icon: Scale,
    meaning:
      "Managers need sufficient authority to make decisions, while also accepting responsibility for the outcomes of those decisions.",
    example:
      "A warehouse manager responsible for dispatch deadlines should have the authority to assign workers, adjust shifts, and coordinate deliveries.",
    reality:
      "Giving someone responsibility without decision-making authority creates frustration. Giving authority without accountability can lead to misuse of power.",
  },
  {
    number: "03",
    title: "Discipline",
    icon: ShieldCheck,
    meaning:
      "Employees and managers should respect agreed rules, commitments, working standards, and organizational expectations.",
    example:
      "A delivery company expects employees to follow safety procedures, handle customer orders carefully, and communicate delays honestly.",
    reality:
      "Discipline should not mean blind obedience. Fair rules, clear expectations, consistent treatment, and reasonable flexibility create healthier discipline than fear.",
  },
  {
    number: "04",
    title: "Unity Of Command",
    icon: Users,
    meaning:
      "An employee should ideally receive instructions from one direct manager to avoid conflicting orders and confusion.",
    example:
      "A sales executive should know who their reporting manager is instead of receiving contradictory daily targets from several supervisors.",
    reality:
      "Modern organizations often use project teams and matrix reporting. The principle remains useful when responsibilities and decision rights are clearly defined.",
  },
  {
    number: "05",
    title: "Unity Of Direction",
    icon: Compass,
    meaning:
      "Activities that share the same objective should follow one coordinated plan and direction.",
    example:
      "If a company launches a new product, its marketing, sales, production, and distribution teams should work toward the same launch objective.",
    reality:
      "A common goal does not mean every department must work identically. Different teams can use different methods while contributing to one coordinated outcome.",
  },
  {
    number: "06",
    title: "Subordination Of Individual Interest To General Interest",
    icon: Target,
    meaning:
      "The interests of an individual or small group should not damage the legitimate interests of the organization as a whole.",
    example:
      "A salesperson should not promise unrealistic delivery dates just to earn a personal commission if the promise damages customer trust and company operations.",
    reality:
      "This principle should not be used to silence employees or justify exploitation. Organizational goals must also respect employee rights, fairness, and well-being.",
  },
  {
    number: "07",
    title: "Remuneration",
    icon: Zap,
    meaning:
      "Employees should receive fair and appropriate compensation for their work and contribution.",
    example:
      "A company may offer salaries, incentives, bonuses, benefits, and recognition based on role, performance, and market conditions.",
    reality:
      "Money matters, but it is not the only motivator. Job security, respect, growth opportunities, flexibility, and a healthy workplace also influence employee satisfaction.",
  },
  {
    number: "08",
    title: "Centralization",
    icon: Building2,
    meaning:
      "Centralization concerns how much decision-making authority is concentrated at higher levels rather than distributed throughout the organization.",
    example:
      "A bank may centrally define lending policies while allowing local branch managers to handle routine customer-service decisions.",
    reality:
      "Fayol did not argue that every organization must centralize everything. The appropriate balance depends on organizational size, risk, employee capability, and the type of decision.",
  },
  {
    number: "09",
    title: "Scalar Chain",
    icon: GitBranch,
    meaning:
      "The scalar chain is the formal line of authority running from the highest level of management to the lowest level.",
    example:
      "A staff member may report to a team leader, who reports to a department manager, who reports to a senior manager.",
    reality:
      "A strict chain can slow down urgent communication. Fayol also recognized the need for a direct communication bridge, commonly explained through the gang plank, when circumstances require it and authority is respected.",
  },
  {
    number: "10",
    title: "Order",
    icon: Settings,
    meaning:
      "People and resources should be placed where they are needed. Fayol discussed both material order and social order.",
    example:
      "A manufacturing unit keeps tools, raw materials, equipment, and employee responsibilities organized so that work can proceed without unnecessary delays.",
    reality:
      "Order is not simply about a clean office. It also means having the right person, information, and resource available at the right time.",
  },
  {
    number: "11",
    title: "Equity",
    icon: Scale,
    meaning:
      "Managers should treat employees with fairness, respect, and reasonable kindness.",
    example:
      "Two employees performing comparable work under similar conditions should be evaluated using consistent standards rather than personal favoritism.",
    reality:
      "Fairness does not always mean identical treatment. Different responsibilities, circumstances, and support needs may justify different decisions, provided the reasons are transparent and fair.",
  },
  {
    number: "12",
    title: "Stability Of Tenure Of Personnel",
    icon: Users,
    meaning:
      "Organizations should avoid unnecessary employee turnover and give people reasonable time to learn their roles and become effective.",
    example:
      "A company that regularly replaces trained employees may repeatedly spend time and money recruiting and training new staff.",
    reality:
      "Stability does not mean keeping every employee in the same role forever. Organizations still need performance management, skill development, and the ability to adapt to changing needs.",
  },
  {
    number: "13",
    title: "Initiative",
    icon: Lightbulb,
    meaning:
      "Employees should be encouraged to think, suggest improvements, and take appropriate action within their responsibilities.",
    example:
      "A customer-support employee identifies repeated complaints and proposes a simpler return process to reduce customer frustration.",
    reality:
      "Initiative grows when people are allowed to contribute without fearing punishment for every reasonable mistake. Managers should provide boundaries as well as freedom.",
  },
  {
    number: "14",
    title: "Esprit De Corps",
    icon: MessageSquare,
    meaning:
      "Esprit de corps means team spirit, unity, and a sense of belonging among employees.",
    example:
      "A project team shares information, supports colleagues during difficult deadlines, and celebrates collective achievements instead of blaming one another.",
    reality:
      "Team spirit should not become pressure to agree with everything. Healthy teams allow respectful disagreement, honest feedback, and different viewpoints.",
  },
];

const roadmap = [
  {
    label: "Who Was Henri Fayol?",
    href: "#henri-fayol",
  },
  {
    label: "Meaning And Purpose",
    href: "#meaning",
  },
  {
    label: "All 14 Principles",
    href: "#fourteen-principles",
  },
  {
    label: "How They Work Together",
    href: "#how-they-work",
  },
  {
    label: "Real-World Business Example",
    href: "#business-example",
  },
  {
    label: "Modern Relevance And Limitations",
    href: "#modern-relevance",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

export default function FourteenPrinciplesOfManagementPage() {
  return (
    <main className="bg-white text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-blue-700">
                <BookOpen size={16} />
                Classical Management Theory
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                14 Principles Of Management By Henri Fayol
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Why do some organizations operate smoothly while others
                struggle with confusion, conflicting instructions, and poor
                coordination? Henri Fayol's 14 principles explain foundational
                ideas behind authority, teamwork, discipline, fairness, and
                effective management.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#fourteen-principles"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Explore All 14 Principles
                  <ArrowRight size={17} />
                </a>
                <a
                  href="#business-example"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                >
                  See A Business Example
                </a>
              </div>
            </div>

            {/* Management illustration */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-900/5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Management Framework
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      Organizational Harmony
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Network size={27} />
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-center">
                    <Crown className="mx-auto mb-1 text-blue-600" size={23} />
                    <p className="text-sm font-bold text-slate-800">
                      Management
                    </p>
                  </div>
                </div>

                <div className="mx-auto h-7 w-px bg-blue-300" />

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: Target, label: "Direction" },
                    { icon: Users, label: "People" },
                    { icon: Settings, label: "Systems" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-4 text-center"
                      >
                        <Icon
                          className="mx-auto mb-2 text-blue-600"
                          size={22}
                        />
                        <p className="text-xs font-semibold text-slate-700">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 p-4 text-center text-white">
                  <Workflow className="mx-auto mb-1" size={23} />
                  <p className="text-sm font-semibold">
                    Coordinated Organizational Performance
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A conceptual view of how management principles support
                  organizational coordination.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap: hidden on mobile */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4">
            <p className="text-sm font-semibold text-blue-600">
              What You Will Understand
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Explore This Topic
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {roadmap.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                  {index + 1}
                </span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">
                  {item.label}
                </span>
                <ArrowRight
                  size={15}
                  className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </section>

        {/* Introduction */}
        <section
          id="henri-fayol"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="The Thinker Behind The Framework"
            title="Who Was Henri Fayol?"
            description="Henri Fayol was a French mining engineer and management thinker who helped shape modern management theory."
          />

          <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-4 leading-8 text-slate-600">
              <p>
                Fayol believed that managing an organization was not simply
                about supervising workers or giving orders. It involved
                coordinating people, resources, responsibilities, and
                decisions so that the entire organization could work toward
                common objectives.
              </p>
              <p>
                In his influential work <em>General and Industrial Management</em>,
                he presented 14 principles that could guide managers in
                organizing and running businesses.
              </p>
              <p>
                His ideas became an important foundation of classical
                management theory and continue to influence how organizations
                think about reporting structures, delegation, discipline, and
                coordination.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
              <BookOpen className="mb-4 text-blue-600" size={29} />
              <h3 className="text-lg font-bold text-slate-900">
                Why His Work Matters
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Fayol helped explain management as a systematic organizational
                activity rather than treating it as an ability limited to a
                few naturally gifted leaders.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Meaning */}
        <section
          id="meaning"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="Understanding The Framework"
            title="What Are The 14 Principles Of Management?"
            description="They are broad guidelines for organizing work, managing people, assigning authority, and maintaining coordination."
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="leading-8 text-slate-600">
              Think about a growing business with 100 employees. If nobody
              knows who makes decisions, different departments work toward
              conflicting targets, and employees receive instructions from
              multiple managers, even a good business idea can fail during
              execution.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Fayol's principles address these organizational challenges.
              They provide guidance on how authority should operate, how
              people should cooperate, how resources should be arranged, and
              how managers can maintain fairness and discipline.
            </p>
            <div className="mt-6 rounded-xl bg-blue-50 p-5">
              <p className="font-semibold text-blue-900">
                The central idea
              </p>
              <p className="mt-2 leading-7 text-blue-800">
                An organization performs better when its people, authority,
                responsibilities, resources, and objectives are properly
                coordinated.
              </p>
            </div>
          </div>
        </section>

        {/* All principles */}
        <section
          id="fourteen-principles"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="The Core Framework"
            title="Henri Fayol's 14 Principles Explained With Examples"
            description="Each principle addresses a different management challenge. The examples show how the underlying idea can appear in everyday business operations."
          />

          <div className="space-y-5">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.number}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:gap-5 sm:p-6">
                    <div className="flex shrink-0 items-start gap-3 sm:block">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                        {principle.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-blue-600 sm:mt-3">
                        <Icon size={22} />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl font-bold text-slate-900">
                        {principle.title}
                      </h3>

                      <p className="mt-3 leading-7 text-slate-600">
                        {principle.meaning}
                      </p>

                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="rounded-xl bg-blue-50/80 p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                            Practical Example
                          </p>
                          <p className="mt-2 text-sm leading-7 text-slate-700">
                            {principle.example}
                          </p>
                        </div>

                        <div className="rounded-xl bg-amber-50/70 p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                            Real-World Reality
                          </p>
                          <p className="mt-2 text-sm leading-7 text-slate-700">
                            {principle.reality}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
<AdSlot />
        {/* How principles work together */}
        <section
          id="how-they-work"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="The Bigger Picture"
            title="How Do The 14 Principles Work Together?"
            description="These principles are not 14 independent management tricks. Their value becomes clearer when they support one another in a real organization."
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: "Structure",
                  items: "Division Of Work, Authority And Responsibility, Unity Of Command, Scalar Chain",
                  icon: Network,
                },
                {
                  title: "Coordination",
                  items: "Unity Of Direction, Centralization, Order, Discipline",
                  icon: Workflow,
                },
                {
                  title: "People And Culture",
                  items: "Equity, Remuneration, Initiative, Stability, Esprit De Corps",
                  icon: Users,
                },
              ].map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="mb-3 inline-flex rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-bold text-slate-900">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {group.items}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="my-5 flex justify-center">
              <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
                <ArrowRight size={16} />
                Combined Management Effect
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 p-5 text-center text-white">
              <Target className="mx-auto mb-2" size={27} />
              <h3 className="text-lg font-bold">
                Better Organizational Coordination
              </h3>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-blue-50">
                Clear responsibilities, aligned objectives, efficient
                resources, and a cooperative workforce support organizational
                performance.
              </p>
            </div>
          </div>

          <p className="mt-5 leading-8 text-slate-600">
            For example, division of work creates specialized roles, but
            unity of direction ensures those roles contribute to the same
            business objective. Authority allows managers to act, while
            responsibility makes them answerable for their decisions. Equity
            and esprit de corps help people work together without unnecessary
            conflict.
          </p>
        </section>

        {/* Business example */}
        <section
          id="business-example"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="From Theory To Business"
            title="A Real-World Example: Managing A Growing Retail Store"
            description="Imagine a retail business expanding from one small shop to several outlets. Its operational challenges make Fayol's principles easier to understand."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-gradient-to-r from-blue-600 to-sky-500 p-6 text-white">
              <div className="flex items-center gap-3">
                <Building2 size={28} />
                <div>
                  <h3 className="text-xl font-bold">Growing Retail Business</h3>
                  <p className="mt-1 text-sm text-blue-100">
                    From a small shop to a coordinated multi-store operation
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-0 bg-white">
              {[
                {
                  step: "1",
                  title: "Create Specialized Roles",
                  description:
                    "Employees handle billing, inventory, customer service, and purchasing according to their skills.",
                  principle: "Division Of Work",
                },
                {
                  step: "2",
                  title: "Define Reporting Relationships",
                  description:
                    "Store employees report to a store manager, who coordinates with regional management.",
                  principle: "Unity Of Command And Scalar Chain",
                },
                {
                  step: "3",
                  title: "Align Store Objectives",
                  description:
                    "All outlets follow a coordinated plan for customer experience, product availability, and sales targets.",
                  principle: "Unity Of Direction",
                },
                {
                  step: "4",
                  title: "Balance Decisions",
                  description:
                    "Head office sets important policies while store managers handle routine local decisions.",
                  principle: "Centralization",
                },
                {
                  step: "5",
                  title: "Build A Fair Workplace",
                  description:
                    "Employees receive fair compensation, clear expectations, appropriate training, and respectful treatment.",
                  principle: "Remuneration, Equity And Stability Of Tenure",
                },
                {
                  step: "6",
                  title: "Encourage Improvements",
                  description:
                    "Employees can suggest ways to reduce waiting time, improve product displays, and resolve customer complaints.",
                  principle: "Initiative And Esprit De Corps",
                },
              ].map((item, index, array) => (
                <div
                  key={item.step}
                  className={`flex gap-4 p-5 sm:p-6 ${
                    index !== array.length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-blue-700">
                      Related: {item.principle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-semibold text-blue-900">
              What does this example demonstrate?
            </p>
            <p className="mt-2 leading-7 text-blue-800">
              Business growth requires more than hiring additional employees.
              It requires a working structure, clear authority, coordination,
              fair treatment, and the ability to improve operations.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Modern relevance */}
        <section
          id="modern-relevance"
          className="scroll-mt-24 mx-auto mt-16 max-w-5xl"
        >
          <SectionHeading
            eyebrow="Beyond Classical Management"
            title="Are Fayol's Principles Still Relevant Today?"
            description="Yes, but they should be applied thoughtfully. Modern workplaces are different from the industrial organizations Fayol studied."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-emerald-700">
                <CheckCircle2 size={25} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Where They Remain Useful
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• Defining roles and responsibilities</li>
                <li>• Preventing conflicting instructions</li>
                <li>• Coordinating teams and departments</li>
                <li>• Maintaining fairness and accountability</li>
                <li>• Encouraging initiative and team cooperation</li>
                <li>• Balancing central control with local decisions</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-amber-700">
                <Lightbulb size={25} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Where Rigid Application Can Fail
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• Too many approval levels can delay decisions</li>
                <li>• Strict hierarchy can restrict communication</li>
                <li>• Excessive specialization can reduce flexibility</li>
                <li>• Blind obedience can discourage innovation</li>
                <li>• Centralized decisions may ignore local knowledge</li>
                <li>• Team harmony should not suppress disagreement</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900">
              The Modern Interpretation
            </h3>
            <p className="mt-3 leading-8 text-slate-600">
              A technology startup, for example, may use cross-functional
              teams where developers, designers, and marketers collaborate
              directly. This may look different from a traditional hierarchy,
              but the need for clear responsibilities, shared objectives,
              accountability, and coordination still exists.
            </p>
            <p className="mt-3 leading-8 text-slate-600">
              The lesson is not to follow every principle mechanically. It is
              to understand the management problem each principle addresses
              and adapt the solution to the organization's situation.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Key Takeaway
            </h2>
            <p className="mt-4 leading-8 text-slate-700">
              Henri Fayol's 14 principles provide a foundation for
              understanding how organizations can coordinate people,
              responsibilities, resources, and decisions. Their greatest
              value lies not in memorizing a list, but in recognizing the
              practical management problems they help address.
            </p>
            <p className="mt-3 leading-8 text-slate-700">
              Effective management requires structure without unnecessary
              rigidity, authority with accountability, discipline with
              fairness, and teamwork without suppressing individual thinking.
            </p>
          </div>
        </section>

       
      </div>
    </main>
  );
}
