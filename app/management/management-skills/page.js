
import Link from "next/link";
import {
  Brain,
  Users,
  Settings,
  Lightbulb,
  Target,
  MessageCircle,
  Workflow,
  BarChart3,
  ShieldCheck,
  Compass,
  BriefcaseBusiness,
  Handshake,
  Clock,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Puzzle,
  Scale,
  Eye,
  Rocket,
  AlertTriangle,
  Building2,
  Network,
  ClipboardCheck,
  Zap,
  GraduationCap,
  Search,
  HeartHandshake,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Management Skills – Types, Examples, Importance & Real-World Applications | PriceTag HUB",
  description:
    "Understand management skills, their three major types, real-world examples, and how managers use technical, human, and conceptual skills to make decisions, lead teams, and achieve organizational goals."
};
const sections = [
  { id: "meaning", label: "Meaning of Management Skills" },
  { id: "three-types", label: "Three Major Types of Skills" },
  { id: "technical-skills", label: "Technical Skills" },
  { id: "human-skills", label: "Human Skills" },
  { id: "conceptual-skills", label: "Conceptual Skills" },
  { id: "management-levels", label: "Skills Across Management Levels" },
  { id: "other-skills", label: "Other Essential Management Skills" },
  { id: "real-world", label: "Real-World Examples" },
  { id: "reality", label: "The Reality of Management Skills" },
  { id: "develop", label: "How to Develop Management Skills" },
  { id: "summary", label: "Key Takeaways" },
];

const skillTypes = [
  {
    number: "01",
    title: "Technical Skills",
    subtitle: "Understanding The Work",
    description:
      "The ability to use specific knowledge, methods, processes, tools, and technology required to perform a particular job.",
    example:
      "A production manager understands machinery, production processes, quality standards, and equipment performance.",
    icon: Settings,
    color: "blue",
    skills: ["Job-specific knowledge", "Software and tools", "Technical problem-solving"],
  },
  {
    number: "02",
    title: "Human Skills",
    subtitle: "Understanding People",
    description:
      "The ability to communicate, cooperate, motivate, guide, and build productive relationships with other people.",
    example:
      "A team leader resolves disagreements between employees and helps everyone work toward a shared target.",
    icon: Users,
    color: "emerald",
    skills: ["Communication", "Teamwork and leadership", "Conflict resolution"],
  },
  {
    number: "03",
    title: "Conceptual Skills",
    subtitle: "Understanding The Big Picture",
    description:
      "The ability to understand an organization as a whole, identify relationships between different departments, and recognize how decisions affect long-term goals.",
    example:
      "A CEO recognizes that falling sales may be connected to product quality, customer experience, pricing, and marketing rather than just the sales team.",
    icon: Brain,
    color: "violet",
    skills: ["Strategic thinking", "Problem analysis", "Long-term planning"],
  },
];

const otherSkills = [
  {
    icon: MessageCircle,
    title: "Communication",
    text: "Explaining expectations clearly, listening to employees, sharing information, and preventing misunderstandings.",
  },
  {
    icon: Target,
    title: "Decision-Making",
    text: "Selecting the most suitable option after evaluating available information, risks, costs, and possible outcomes.",
  },
  {
    icon: Clock,
    title: "Time Management",
    text: "Prioritizing important work, allocating time, and ensuring that deadlines are realistic and achievable.",
  },
  {
    icon: Puzzle,
    title: "Problem-Solving",
    text: "Identifying the actual cause of a problem instead of repeatedly treating its visible symptoms.",
  },
  {
    icon: Handshake,
    title: "Leadership",
    text: "Providing direction, creating confidence, taking responsibility, and encouraging people to perform better.",
  },
  {
    icon: BarChart3,
    title: "Analytical Skills",
    text: "Using information, performance indicators, and evidence to understand situations and make better decisions.",
  },
  {
    icon: Scale,
    title: "Conflict Management",
    text: "Handling disagreements fairly and finding practical solutions without damaging working relationships.",
  },
  {
    icon: TrendingUp,
    title: "Adaptability",
    text: "Adjusting plans when technology, customer expectations, competition, or business conditions change.",
  },
];

const managementLevels = [
  {
    level: "Top-Level Management",
    role: "CEO, Managing Director, Board",
    focus: "Long-term direction and organizational strategy",
    technical: "Lower relative emphasis",
    human: "Important",
    conceptual: "Very High",
    color: "violet",
  },
  {
    level: "Middle-Level Management",
    role: "Department Heads, Regional Managers",
    focus: "Connecting strategy with departmental execution",
    technical: "Moderate",
    human: "Very High",
    conceptual: "High",
    color: "blue",
  },
  {
    level: "Lower-Level Management",
    role: "Supervisors, Team Leaders",
    focus: "Daily operations and employee performance",
    technical: "Very High",
    human: "Very High",
    conceptual: "Relatively Lower",
    color: "emerald",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-700">
        {Icon && <Icon size={17} />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function ExampleBox({ title = "Real-World Example", children }) {
  return (
    <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-800">
        <Lightbulb size={17} />
        {title}
      </div>
      <p className="text-sm leading-7 text-slate-700">{children}</p>
    </div>
  );
}

export default function ManagementSkillsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-10 lg:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BriefcaseBusiness size={15} />
                MANAGEMENT & ORGANIZATION
              </div>

             <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
  Management <span className="text-blue-600">Skills</span>: The Ability to{" "}
  <span className="text-blue-600">Turn People</span>, Ideas & Resources Into{" "}
  <span className="text-blue-600">Results</span>
</h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                Why do some managers successfully handle teams, solve difficult
                problems, and grow organizations while others struggle despite
                having authority? The difference often lies in their management
                skills. Understand the abilities that make management effective
                through practical explanations and real-world situations.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">3 Core Skills</span>
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">Real-World Examples</span>
                <span className="rounded-lg bg-white px-3 py-2 shadow-sm">Practical Applications</span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-900/5 backdrop-blur">
                <div className="mb-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
                    <Brain size={32} />
                  </div>
                  <p className="mt-3 text-lg font-bold text-slate-900">Effective Management</p>
                  <p className="text-xs text-slate-500">Three abilities working together</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-blue-50 p-3 text-center">
                    <Settings className="mx-auto text-blue-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-blue-800">Technical</p>
                    <p className="mt-1 text-[10px] text-slate-500">Know The Work</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3 text-center">
                    <Users className="mx-auto text-emerald-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-emerald-800">Human</p>
                    <p className="mt-1 text-[10px] text-slate-500">Know People</p>
                  </div>
                  <div className="rounded-xl bg-violet-50 p-3 text-center">
                    <Lightbulb className="mx-auto text-violet-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-violet-800">Conceptual</p>
                    <p className="mt-1 text-[10px] text-slate-500">See The Whole</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-3 text-sm font-semibold text-white">
                  <Target size={17} className="text-blue-300" />
                  Organizational Goals
                </div>
              </div>
              <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full rounded-3xl bg-blue-200/60" />
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mb-14 mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap size={20} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">What You Will Understand</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <ArrowRight size={14} className="shrink-0 text-blue-500 transition group-hover:translate-x-1" />
                {section.label}
              </a>
            ))}
          </div>
        </section>

        {/* MEANING */}
        <section id="meaning" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="01 / THE FOUNDATION"
            title="What Are Management Skills?"
            description="Management skills are the practical abilities that help a person plan work, organize resources, guide people, solve problems, and achieve specific objectives."
            icon={Brain}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-[15px] leading-8 text-slate-600">
              <p>
                Imagine a company has 50 employees, several departments,
                limited resources, and an important delivery deadline. Simply
                having 50 people does not guarantee that the work will be
                completed successfully.
              </p>
              <p>
                Someone must understand the work, allocate responsibilities,
                communicate expectations, handle disagreements, make decisions,
                and ensure that everyone moves toward the same objective.
              </p>
              <p>
                These abilities are collectively known as <strong className="text-slate-900">management skills</strong>.
                They allow managers to convert available resources into useful
                organizational results.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
              <h3 className="font-bold text-slate-900">Think About It This Way</h3>
              <div className="mt-5 space-y-3">
                {[
                  ["People", "Employees and teams", Users, "bg-emerald-100 text-emerald-700"],
                  ["Resources", "Money, materials and technology", Settings, "bg-blue-100 text-blue-700"],
                  ["Direction", "Plans, decisions and priorities", Compass, "bg-violet-100 text-violet-700"],
                ].map(([title, text, Icon, color]) => (
                  <div key={title} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className={`rounded-xl p-3 ${color}`}><Icon size={21} /></div>
                    <div>
                      <p className="font-semibold text-slate-900">{title}</p>
                      <p className="text-xs text-slate-500">{text}</p>
                    </div>
                  </div>
                ))}
                <div className="flex justify-center"><ArrowRight className="rotate-90 text-blue-500" /></div>
                <div className="rounded-xl bg-slate-900 p-4 text-center text-white">
                  <Target className="mx-auto mb-2 text-blue-300" />
                  <p className="font-bold">Desired Results</p>
                  <p className="mt-1 text-xs text-slate-300">Work completed effectively and efficiently</p>
                </div>
              </div>
            </div>
          </div>

          <ExampleBox>
            A restaurant manager does not personally cook every meal, serve
            every customer, purchase every ingredient, and clean every table.
            Instead, the manager coordinates the people and processes that
            make the restaurant function smoothly.
          </ExampleBox>
        </section>
<AdSlot />
        {/* THREE TYPES */}
        <section id="three-types" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="02 / THE THREE CORE ABILITIES"
            title="Three Major Types of Management Skills"
            description="Management educator Robert L. Katz identified three fundamental management skills: technical, human, and conceptual. Together, they explain how managers handle work, people, and the organization as a whole."
            icon={Network}
          />

          <div className="grid gap-5 md:grid-cols-3">
            {skillTypes.map((skill) => {
              const Icon = skill.icon;
              const styles = {
                blue: "border-blue-200 bg-blue-50 text-blue-700",
                emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
                violet: "border-violet-200 bg-violet-50 text-violet-700",
              };
              return (
                <div key={skill.number} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-300">{skill.number}</span>
                    <div className={`rounded-xl border p-3 ${styles[skill.color]}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{skill.title}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{skill.subtitle}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{skill.description}</p>
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="mb-2 text-xs font-bold text-slate-800">What It Includes</p>
                    <ul className="space-y-2">
                      {skill.skills.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={14} className="text-emerald-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold text-slate-700">Practical Example</p>
                    <p className="mt-2 text-xs leading-6 text-slate-600">{skill.example}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="mb-5 text-lg font-bold text-slate-900">How The Three Skills Work Together</h3>
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
                <Settings className="mx-auto mb-2 text-blue-600" size={27} />
                <p className="font-bold text-blue-900">Technical</p>
                <p className="mt-1 text-xs text-blue-800">Understand How Work Is Done</p>
              </div>
              <ArrowRight className="mx-auto hidden text-slate-400 md:block" />
              <ArrowRight className="mx-auto rotate-90 text-slate-400 md:hidden" />
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                <Users className="mx-auto mb-2 text-emerald-600" size={27} />
                <p className="font-bold text-emerald-900">Human</p>
                <p className="mt-1 text-xs text-emerald-800">Help People Work Together</p>
              </div>
              <ArrowRight className="mx-auto hidden text-slate-400 md:block" />
              <ArrowRight className="mx-auto rotate-90 text-slate-400 md:hidden" />
              <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-center">
                <Brain className="mx-auto mb-2 text-violet-600" size={27} />
                <p className="font-bold text-violet-900">Conceptual</p>
                <p className="mt-1 text-xs text-violet-800">Connect Work With Big Goals</p>
              </div>
            </div>
            <p className="mt-5 text-center text-sm font-semibold text-slate-700">
              Effective management requires an appropriate combination of all three.
            </p>
          </div>
        </section>

        {/* TECHNICAL */}
        <section id="technical-skills" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="03 / SKILL ONE"
            title="Technical Skills: Understanding The Work"
            description="Technical skills involve knowing how specific tasks are performed and understanding the methods, systems, tools, and knowledge needed to complete them."
            icon={Settings}
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 text-sm leading-7 text-slate-600">
              <p>
                A manager cannot effectively supervise a process without
                understanding its basic requirements. Technical knowledge helps
                managers recognize mistakes, assess work quality, guide
                employees, and make practical operational decisions.
              </p>
              <p>
                These skills differ according to the industry. A hospital
                manager, construction manager, software development manager,
                and factory manager need different technical knowledge.
              </p>
              <p>
                Technical ability does not necessarily mean personally
                performing every task. It means having enough relevant
                understanding to manage the work responsibly.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <h3 className="font-bold text-slate-900">Where Technical Skills Matter</h3>
              <div className="mt-4 space-y-3">
                {[
                  ["Manufacturing", "Machine operations, quality control", Settings],
                  ["Technology", "Software, systems and development processes", Zap],
                  ["Finance", "Accounting, budgets and financial records", BarChart3],
                  ["Healthcare", "Medical processes and operational standards", ShieldCheck],
                ].map(([name, detail, Icon]) => (
                  <div key={name} className="flex items-center gap-3 rounded-xl bg-white p-3">
                    <Icon className="shrink-0 text-blue-600" size={22} />
                    <div><p className="text-sm font-bold text-slate-900">{name}</p><p className="text-xs text-slate-500">{detail}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <ExampleBox>
            A software development manager may not write every line of code,
            but understanding programming concepts, development workflows,
            testing, and deployment helps them estimate work, identify
            technical risks, and communicate effectively with developers.
          </ExampleBox>
        </section>

        {/* HUMAN */}
        <section id="human-skills" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="04 / SKILL TWO"
            title="Human Skills: Understanding People"
            description="Human skills are the abilities needed to work effectively with individuals and groups. They help managers create cooperation, trust, motivation, and healthy working relationships."
            icon={HeartHandshake}
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
              <h3 className="font-bold text-slate-900">Human Skills In Action</h3>
              <div className="mt-5 space-y-4">
                {[
                  ["Listen", "Understand employee concerns before responding."],
                  ["Communicate", "Explain responsibilities and expectations clearly."],
                  ["Motivate", "Recognize effort and encourage improvement."],
                  ["Resolve", "Handle disagreements through fair discussion."],
                  ["Support", "Help employees overcome work-related difficulties."],
                ].map(([title, detail], i) => (
                  <div key={title} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">{i + 1}</div>
                    <div><p className="text-sm font-bold text-slate-900">{title}</p><p className="mt-1 text-xs leading-5 text-slate-600">{detail}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 text-sm leading-7 text-slate-600">
              <p>
                An organization consists of people with different experiences,
                personalities, responsibilities, and expectations. Even a
                technically perfect plan can fail when people do not understand
                it, cooperate with one another, or receive the support they need.
              </p>
              <p>
                Human skills help managers understand that employees are not
                simply machines that execute instructions. They have ideas,
                concerns, limitations, ambitions, and individual strengths.
              </p>
              <p>
                Good communication and fair treatment can improve coordination
                and reduce unnecessary workplace conflict. However, being a
                good manager does not mean agreeing with everyone or avoiding
                difficult conversations.
              </p>
            </div>
          </div>
          <ExampleBox>
            Two employees in a retail store disagree about shift
            responsibilities. Instead of immediately blaming one employee,
            the manager listens to both sides, clarifies the responsibilities,
            and creates a fair schedule. This is human skill in practice.
          </ExampleBox>
        </section>

        {/* CONCEPTUAL */}
        <section id="conceptual-skills" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="05 / SKILL THREE"
            title="Conceptual Skills: Seeing The Big Picture"
            description="Conceptual skills help managers understand how different parts of an organization are connected and how present decisions may affect its future."
            icon={Lightbulb}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-7 text-slate-600">
              <p>
                Organizations are interconnected systems. Sales, finance,
                production, human resources, technology, and customer service
                do not operate independently.
              </p>
              <p>
                A decision in one department can create consequences in another.
                Conceptual thinking allows managers to look beyond an
                individual task and understand the wider organizational impact.
              </p>
              <p>
                It is especially important when dealing with business strategy,
                competition, expansion, organizational change, and long-term
                planning.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-5">
              <h3 className="mb-4 font-bold text-slate-900">An Organization Is A Connected System</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Sales", "Customer demand", TrendingUp],
                  ["Finance", "Available budget", BarChart3],
                  ["Production", "Product availability", Settings],
                  ["People", "Workforce capability", Users],
                ].map(([title, desc, Icon]) => (
                  <div key={title} className="rounded-xl border border-white bg-white/90 p-3 text-center shadow-sm">
                    <Icon className="mx-auto text-violet-600" size={23} />
                    <p className="mt-2 text-sm font-bold text-slate-900">{title}</p>
                    <p className="mt-1 text-[11px] text-slate-500">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-violet-700 p-4 text-center text-white">
                <Brain className="mx-auto mb-2" size={24} />
                <p className="font-bold">Organizational Thinking</p>
                <p className="mt-1 text-xs text-violet-100">Understand Relationships Before Making Decisions</p>
              </div>
            </div>
          </div>
          <ExampleBox>
            A company is experiencing declining sales. A narrow approach
            blames the sales team. A manager with conceptual skills investigates
            whether pricing, product quality, customer service, competition,
            and marketing are also contributing to the problem.
          </ExampleBox>
        </section>

        {/* MANAGEMENT LEVELS */}
        <section id="management-levels" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="06 / ORGANIZATIONAL APPLICATION"
            title="How Management Skills Differ Across Management Levels"
            description="All managers need the three fundamental skills, but the relative importance of each skill changes according to their responsibilities and position."
            icon={Building2}
          />
          <div className="space-y-4">
            {managementLevels.map((item, i) => (
              <div key={item.level} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 p-4">
                  <div>
                    <p className="font-bold text-slate-900">{item.level}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.role}</p>
                  </div>
                  <span className="rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-800">Level {i + 1}</span>
                </div>
                <div className="p-4">
                  <p className="mb-4 text-sm text-slate-600">{item.focus}</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-blue-50 p-3">
                      <Settings className="mx-auto text-blue-600" size={20} />
                      <p className="mt-2 text-[10px] font-semibold text-slate-500">Technical</p>
                      <p className="mt-1 text-xs font-bold text-blue-800">{item.technical}</p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <Users className="mx-auto text-emerald-600" size={20} />
                      <p className="mt-2 text-[10px] font-semibold text-slate-500">Human</p>
                      <p className="mt-1 text-xs font-bold text-emerald-800">{item.human}</p>
                    </div>
                    <div className="rounded-lg bg-violet-50 p-3">
                      <Brain className="mx-auto text-violet-600" size={20} />
                      <p className="mt-2 text-[10px] font-semibold text-slate-500">Conceptual</p>
                      <p className="mt-1 text-xs font-bold text-violet-800">{item.conceptual}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-0.5 shrink-0 text-amber-600" size={20} />
              <p className="text-sm leading-7 text-slate-700">
                <strong>Important:</strong> These are relative tendencies, not
                rigid rules. Top-level managers still need technical
                understanding, and lower-level managers also need to understand
                how their work contributes to wider organizational objectives.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* OTHER SKILLS */}
        <section id="other-skills" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="07 / BEYOND THE THREE CORE SKILLS"
            title="Other Essential Management Skills"
            description="Modern management involves several additional abilities that support everyday decisions, employee coordination, organizational performance, and adaptation to change."
            icon={Rocket}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div key={skill.title} className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-md">
                  <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-700"><Icon size={23} /></div>
                  <h3 className="font-bold text-slate-900">{skill.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">{skill.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* REAL WORLD */}
        <section id="real-world" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="08 / BEYOND THEORY"
            title="Management Skills In Real-World Situations"
            description="Management skills become easier to understand when we observe how people use them to handle actual business challenges."
            icon={BriefcaseBusiness}
          />
          <div className="space-y-5">
            {[
              {
                title: "A Factory Facing Production Delays",
                problem: "Production is falling because machines frequently stop working and workers are missing deadlines.",
                action: "The manager understands the equipment, coordinates maintenance staff, listens to employees, and adjusts production schedules.",
                skills: "Technical + Human + Conceptual",
                result: "Better coordination, fewer avoidable interruptions, and improved production planning.",
                icon: Settings,
                color: "blue",
              },
              {
                title: "A Retail Store Losing Customers",
                problem: "Customers are visiting the store but many are leaving without purchasing anything.",
                action: "The manager studies customer feedback, observes employee interactions, reviews product availability, and changes the store's approach.",
                skills: "Human + Technical + Conceptual",
                result: "A more informed response to customer needs rather than blaming employees without evidence.",
                icon: Building2,
                color: "emerald",
              },
              {
                title: "A Technology Company Planning Expansion",
                problem: "The business wants to enter a new market but has limited funds and an existing team.",
                action: "Management evaluates market opportunities, financial risks, workforce capacity, and the impact on current operations.",
                skills: "Conceptual + Human + Technical",
                result: "A more realistic expansion decision based on organizational capabilities.",
                icon: Rocket,
                color: "violet",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="flex items-center gap-3 bg-slate-50 p-4">
                    <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm"><Icon size={24} /></div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <div className="grid gap-4 p-5 md:grid-cols-3">
                    <div><p className="mb-2 text-xs font-bold uppercase tracking-wide text-red-600">The Problem</p><p className="text-sm leading-6 text-slate-600">{item.problem}</p></div>
                    <div><p className="mb-2 text-xs font-bold uppercase tracking-wide text-blue-600">Management Action</p><p className="text-sm leading-6 text-slate-600">{item.action}</p></div>
                    <div><p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-600">Possible Outcome</p><p className="text-sm leading-6 text-slate-600">{item.result}</p></div>
                  </div>
                  <div className="border-t border-slate-100 px-5 py-3">
                    <span className="text-xs font-semibold text-slate-700">Skills Involved: </span>
                    <span className="text-xs text-blue-700">{item.skills}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* REALITY */}
        <section id="reality" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="09 / THE REALITY CHECK"
            title="The Reality Of Management Skills"
            description="Knowing management concepts and successfully managing real people are two different things. Real situations are often more complicated than textbook examples."
            icon={Eye}
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-red-100 bg-red-50/60 p-5">
              <div className="mb-4 flex items-center gap-2 text-red-800">
                <AlertTriangle size={22} />
                <h3 className="font-bold">What Often Goes Wrong</h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>• A technically knowledgeable manager may struggle to communicate with employees.</li>
                <li>• A friendly manager may avoid difficult decisions and accountability.</li>
                <li>• A strong strategy may fail because the organization lacks the resources to execute it.</li>
                <li>• A manager may make a decision with incomplete information and face unexpected consequences.</li>
                <li>• A team may meet short-term targets while creating long-term problems.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
              <div className="mb-4 flex items-center gap-2 text-emerald-800">
                <ShieldCheck size={22} />
                <h3 className="font-bold">What Effective Managers Do</h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>• Understand the difference between authority and actual capability.</li>
                <li>• Listen to employees without automatically accepting every suggestion.</li>
                <li>• Make decisions using evidence while recognizing uncertainty.</li>
                <li>• Take responsibility when plans fail and learn from mistakes.</li>
                <li>• Balance employee well-being, customer expectations, and business results.</li>
              </ul>
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">A Thought Worth Remembering</p>
            <p className="mt-3 text-xl font-bold leading-8 sm:text-2xl">
              A manager's position provides authority, but management skills determine how effectively that authority is used.
            </p>
          </div>
        </section>
<AdSlot />
        {/* DEVELOP */}
        <section id="develop" className="mb-16 scroll-mt-24">
          <SectionHeading
            eyebrow="10 / PRACTICAL DEVELOPMENT"
            title="How To Develop Management Skills"
            description="Management skills are not limited to people who already hold managerial positions. Many of them can be developed through learning, observation, practice, and experience."
            icon={TrendingUp}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [GraduationCap, "Learn The Fundamentals", "Study planning, organizing, leadership, decision-making, and organizational behavior."],
              [MessageCircle, "Improve Communication", "Practice active listening, clear explanations, constructive feedback, and respectful discussion."],
              [Target, "Take Responsibility", "Manage a small project, coordinate tasks, and learn how to work toward a defined objective."],
              [Search, "Analyze Problems", "Ask why a problem occurred and examine evidence before deciding what action to take."],
              [Users, "Work With Different People", "Collaborate with people who have different experiences, skills, and working styles."],
              [ClipboardCheck, "Review Your Decisions", "Compare expected outcomes with actual results and identify what could be improved."],
            ].map(([Icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-4 rounded-xl bg-blue-50 p-3 inline-flex text-blue-700"><Icon size={23} /></div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SUMMARY */}
        <section id="summary" className="mb-12 scroll-mt-24">
          <SectionHeading
            eyebrow="11 / FINAL UNDERSTANDING"
            title="Key Takeaways About Management Skills"
            description="The most important ideas to remember from this topic."
            icon={CheckCircle2}
          />
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
            <div className="space-y-4">
              {[
                "Management skills are abilities used to achieve organizational objectives through people and resources.",
                "Technical skills help managers understand specific jobs, processes, tools, and methods.",
                "Human skills help managers communicate, cooperate, motivate, and manage relationships.",
                "Conceptual skills help managers understand the organization as a connected whole.",
                "Technical skills are generally more important at lower management levels, while conceptual skills become increasingly important at higher levels.",
                "Human skills are important at every management level.",
                "Effective management requires continuous learning, practical experience, sound judgment, and accountability.",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-blue-600" size={19} />
                  <p className="text-sm leading-7 text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        

      </div>
    </main>
  );
}
