
import Link from "next/link";
import {Wallet,RefreshCw,TrendingUp,
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Brain,
  BriefcaseBusiness,
  CheckCircle2,
  CircleHelp,
  Clock,
  Eye,
  Handshake,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  MessageSquare,
  Network,
  Scale,
  Search,
  ShieldCheck,
  Target,
  Users,
  UsersRound,
  Workflow,
  XCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Conflict Management: Meaning, Causes, Types, Strategies & Real-World Examples",
  description:
    "Why do conflicts happen at work and in teams? Understand conflict management, its causes, types, resolution strategies, negotiation, communication, and practical real-world examples.",
};

const objectives = [
  { label: "Meaning Of Conflict Management", href: "#meaning", icon: Brain },
  { label: "Causes Of Conflict", href: "#causes", icon: Search },
  { label: "Types Of Conflict", href: "#types", icon: Network },
  { label: "Conflict Management Process", href: "#process", icon: Workflow },
  { label: "Five Conflict Strategies", href: "#strategies", icon: Scale },
  { label: "Real-World Examples", href: "#examples", icon: BriefcaseBusiness },
  { label: "Challenges And Reality", href: "#reality", icon: AlertTriangle },
];

const causes = [
  {
    icon: MessageCircle,
    title: "Poor Communication",
    description:
      "Misunderstood messages, unclear instructions, incomplete information, and assumptions can create disagreements.",
    example:
      "A manager believes a task was assigned to one employee, while the employee believes another person is responsible.",
    color: "blue",
  },
  {
    icon: Target,
    title: "Different Goals And Priorities",
    description:
      "People or departments may have different objectives, even when they work for the same organization.",
    example:
      "The sales team wants faster delivery to satisfy customers, while the operations team prioritizes quality checks.",
    color: "violet",
  },
  {
    icon: Wallet,
    title: "Competition For Limited Resources",
    description:
      "Conflict can develop when individuals or departments compete for limited budgets, staff, equipment, or time.",
    example:
      "Two departments request the same budget for different business projects.",
    color: "amber",
  },
  {
    icon: Users,
    title: "Personality And Value Differences",
    description:
      "Different personalities, working styles, beliefs, expectations, and personal values can influence how people interpret situations.",
    example:
      "One employee prefers detailed discussions, while another prefers quick decisions.",
    color: "emerald",
  },
  {
    icon: Scale,
    title: "Unclear Roles And Responsibilities",
    description:
      "When employees do not understand who has authority or responsibility, disagreements about ownership and accountability can arise.",
    example:
      "Two team leaders both believe they are responsible for approving the same decision.",
    color: "cyan",
  },
  {
    icon: Clock,
    title: "Work Pressure And Stress",
    description:
      "Deadlines, excessive workloads, uncertainty, and workplace pressure can make people more sensitive and less patient.",
    example:
      "Employees disagree about task allocation when a project deadline is approaching.",
    color: "rose",
  },
];

const conflictTypes = [
  {
    title: "Intrapersonal Conflict",
    subtitle: "Conflict Within An Individual",
    icon: Brain,
    color: "blue",
    description:
      "This occurs when a person experiences an internal disagreement between different needs, values, responsibilities, or choices.",
    example:
      "An employee wants a promotion but is unsure whether to accept the additional workload and responsibilities.",
  },
  {
    title: "Interpersonal Conflict",
    subtitle: "Conflict Between Individuals",
    icon: Users,
    color: "violet",
    description:
      "This occurs when two or more people disagree because of differences in opinions, expectations, interests, or behaviour.",
    example:
      "Two colleagues disagree about how a project should be completed.",
  },
  {
    title: "Intragroup Conflict",
    subtitle: "Conflict Within A Group",
    icon: UsersRound,
    color: "amber",
    description:
      "This develops among members of the same team or group because of different approaches, responsibilities, or priorities.",
    example:
      "Members of a marketing team disagree about which advertising strategy should receive priority.",
  },
  {
    title: "Intergroup Conflict",
    subtitle: "Conflict Between Groups",
    icon: Network,
    color: "emerald",
    description:
      "This occurs when two or more teams, departments, or organizational groups have competing interests or objectives.",
    example:
      "The finance department wants to reduce expenses, while the product department requests more development funding.",
  },
];

const strategies = [
  {
    title: "Avoiding",
    subtitle: "Low Cooperation, Low Assertiveness",
    icon: Eye,
    color: "slate",
    description:
      "A person temporarily avoids addressing the conflict. This may be appropriate when the issue is minor, emotions are too high, or more information is needed.",
    example:
      "A manager postpones a heated discussion until both employees have had time to calm down.",
    reality:
      "Avoidance can prevent unnecessary arguments, but repeatedly ignoring serious problems allows them to grow.",
  },
  {
    title: "Accommodating",
    subtitle: "High Cooperation, Low Assertiveness",
    icon: HeartHandshake,
    color: "emerald",
    description:
      "One party gives priority to the other party's concerns, sometimes by accepting a solution that does not fully satisfy their own preferences.",
    example:
      "An employee agrees to change a meeting schedule because the adjustment is much more important to a colleague.",
    reality:
      "It can preserve relationships, but constant accommodation may create frustration or unfairness.",
  },
  {
    title: "Competing",
    subtitle: "Low Cooperation, High Assertiveness",
    icon: ShieldCheck,
    color: "rose",
    description:
      "A person strongly pursues their position or decision, even when the other party disagrees. It may be necessary when quick action or firm boundaries are required.",
    example:
      "A manager immediately stops an unsafe production activity despite objections about lost working time.",
    reality:
      "It can be useful in emergencies, but excessive use can damage trust and discourage employee participation.",
  },
  {
    title: "Compromising",
    subtitle: "Moderate Cooperation, Moderate Assertiveness",
    icon: Scale,
    color: "amber",
    description:
      "Both parties make concessions to reach a mutually acceptable middle-ground solution.",
    example:
      "Two departments divide a limited project budget according to their most urgent requirements.",
    reality:
      "It can resolve disagreements quickly, but neither party may receive its ideal outcome.",
  },
  {
    title: "Collaborating",
    subtitle: "High Cooperation, High Assertiveness",
    icon: Handshake,
    color: "blue",
    description:
      "Both parties openly discuss their underlying needs and work together to develop a solution that addresses the important concerns of everyone involved.",
    example:
      "Sales and operations jointly redesign the delivery process to improve customer satisfaction without sacrificing quality.",
    reality:
      "It often produces sustainable solutions, but requires time, trust, open communication, and genuine participation.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Recognize The Conflict",
    icon: Eye,
    description:
      "Identify signs of disagreement, tension, communication breakdown, or competing interests.",
    example: "Two team members repeatedly disagree about task ownership.",
    color: "blue",
  },
  {
    number: "02",
    title: "Understand The Root Cause",
    icon: Search,
    description:
      "Listen to the people involved and identify the actual reasons behind the disagreement.",
    example: "The real problem is unclear responsibility, not personal dislike.",
    color: "indigo",
  },
  {
    number: "03",
    title: "Listen To All Perspectives",
    icon: MessageSquare,
    description:
      "Allow everyone involved to explain their concerns, expectations, and interests without unnecessary interruption.",
    example: "Both employees explain how the unclear instructions affected their work.",
    color: "violet",
  },
  {
    number: "04",
    title: "Explore Possible Solutions",
    icon: Lightbulb,
    description:
      "Consider alternative solutions and evaluate their fairness, practicality, and long-term impact.",
    example: "The manager proposes a clear division of responsibilities.",
    color: "amber",
  },
  {
    number: "05",
    title: "Agree And Take Action",
    icon: Handshake,
    description:
      "Choose a workable solution, clarify responsibilities, and communicate the agreed decision.",
    example: "Both employees accept the revised task allocation.",
    color: "emerald",
  },
  {
    number: "06",
    title: "Review The Outcome",
    icon: CheckCircle2,
    description:
      "Check whether the solution actually reduced the conflict and whether further action is necessary.",
    example: "The manager reviews teamwork and task completion after two weeks.",
    color: "cyan",
  },
];

const realityPoints = [
  {
    title: "Not Every Conflict Should Be Eliminated",
    text:
      "Disagreement can expose weaknesses in plans, encourage critical thinking, and prevent poor decisions. A workplace without visible disagreement is not necessarily a healthy workplace.",
  },
  {
    title: "The Root Cause May Be Organizational",
    text:
      "A disagreement between employees may actually be caused by poor leadership, unrealistic deadlines, unclear responsibilities, or insufficient resources. Blaming individuals without investigating the system can make matters worse.",
  },
  {
    title: "A Quick Agreement Is Not Always A Good Solution",
    text:
      "People sometimes agree simply because they fear authority, want to avoid confrontation, or feel their opinions will not be considered. Silence should not automatically be treated as genuine agreement.",
  },
  {
    title: "Power Differences Can Affect Resolution",
    text:
      "An employee may hesitate to express disagreement with a senior manager. Effective conflict management requires fair participation and a safe environment for raising concerns.",
  },
  {
    title: "Some Conflicts Need Formal Intervention",
    text:
      "Bullying, harassment, discrimination, threats, and serious misconduct should not be treated as ordinary disagreements. Organizations may need formal reporting, investigation, HR support, or legal procedures.",
  },
  {
    title: "Resolution Does Not Mean Everyone Becomes Friends",
    text:
      "Professional conflict management focuses on respectful behaviour, clear expectations, workable agreements, and responsible cooperation. People do not have to share the same opinions to work together effectively.",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-700">
      <span className="h-1.5 w-6 rounded-full bg-blue-600" />
      {children}
    </div>
  );
}

function InfoCard({ icon: Icon, title, description, example, color = "blue" }) {
  const styles = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
    cyan: "bg-cyan-100 text-cyan-700",
    rose: "bg-rose-100 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`inline-flex rounded-xl p-3 ${styles[color]}`}>
        <Icon size={23} />
      </div>
      <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
      {example && (
        <div className="mt-4 rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Real-World Example
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{example}</p>
        </div>
      )}
    </div>
  );
}

export default function ConflictManagementPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-blue-700">
                <UsersRound size={15} />
                People And Organizational Behaviour
              </div>

             <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
  Conflict{" "}
  <span className="text-blue-600">Management:</span>{" "}
  How Can People{" "}
  <span className="text-blue-600">Resolve Disagreements</span>{" "}
  Without Damaging Relationships?
</h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Disagreements are part of working with people. Different
                opinions, competing priorities, misunderstandings, and
                workplace pressure can turn ordinary situations into serious
                conflicts. The real challenge is not avoiding every
                disagreement, but understanding its cause and finding a
                constructive way forward.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#meaning"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Understand Conflict Management
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#strategies"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-blue-50"
                >
                  Explore Resolution Strategies
                  <Handshake size={16} />
                </a>
              </div>
            </div>

            {/* HERO ILLUSTRATION */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-100/70">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Workplace Situation
                    </p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      Different Perspectives
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <UsersRound size={25} />
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-blue-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <Users size={23} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Person A
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Different priorities
                    </p>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                      <Users size={23} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Person B
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Different expectations
                    </p>
                  </div>
                </div>

                <div className="my-4 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-slate-200" />
                  <div className="rounded-full bg-amber-100 p-2 text-amber-700">
                    <MessageCircle size={19} />
                  </div>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Handshake size={23} />
                  </div>
                  <p className="mt-3 font-bold text-emerald-900">
                    Constructive Resolution
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-800">
                    Listen, understand, negotiate, and agree.
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 -top-4 rounded-xl border border-blue-100 bg-white p-3 shadow-lg">
                <Brain className="text-blue-600" size={23} />
              </div>
              <div className="absolute -bottom-4 -left-3 rounded-xl border border-emerald-100 bg-white p-3 shadow-lg">
                <HeartHandshake className="text-emerald-600" size={23} />
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING OBJECTIVES */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow the important ideas behind understanding and managing conflict.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {objectives.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <Icon className="shrink-0 text-blue-600" size={19} />
                  <span className="text-sm font-bold text-slate-700">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* MEANING */}
        <section id="meaning" className="scroll-mt-24 pt-14">
          <SectionLabel>UNDERSTANDING THE CONCEPT</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            What Is Conflict Management?
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Imagine two employees working on the same project. One wants to
            complete the project quickly, while the other believes more time
            is needed to ensure quality. Both may genuinely want the project
            to succeed, but their different priorities create disagreement.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            If the disagreement is ignored, it may lead to frustration,
            communication problems, missed deadlines, or damaged working
            relationships. However, if both employees discuss their concerns,
            they may find a solution that balances speed and quality.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            This is the practical purpose of conflict management: helping
            individuals or groups understand disagreements, address their
            causes, and reach constructive outcomes.
          </p>

          <div className="mt-7 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">In Simple Words</h3>
            <p className="mt-2 leading-7 text-slate-700">
              Conflict management is the process of identifying,
              understanding, and handling disagreements between individuals
              or groups in a constructive way so that differences do not
              unnecessarily damage relationships, cooperation, or organizational
              performance.
            </p>
          </div>

          <h3 className="mt-9 text-xl font-bold text-slate-900">
            Is Conflict Always A Bad Thing?
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Not necessarily. Conflict becomes harmful when it creates
            hostility, prevents cooperation, or damages people. But a
            disagreement about an idea, strategy, or decision can sometimes
            improve the quality of thinking.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-5">
              <XCircle className="text-rose-600" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">
                Destructive Conflict
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Personal attacks, blame, hostility, poor communication, and
                unwillingness to cooperate can damage relationships and
                performance.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <CheckCircle2 className="text-emerald-600" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">
                Constructive Conflict
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Respectful disagreement can challenge assumptions, reveal
                weaknesses, encourage creativity, and lead to better decisions.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
            <div className="flex items-center gap-2 text-indigo-800">
              <Lightbulb size={21} />
              <h3 className="font-bold">A Useful Distinction</h3>
            </div>
            <p className="mt-2 leading-7 text-slate-700">
              The objective is not to create a workplace where nobody
              disagrees. It is to create an environment where people can
              disagree without treating one another as enemies.
            </p>
          </div>
        </section>
<AdSlot />
        {/* CAUSES */}
        <section id="causes" className="scroll-mt-24 pt-16">
          <SectionLabel>WHY DISAGREEMENTS HAPPEN</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Common Causes Of Conflict
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Conflict rarely develops without a reason. Sometimes the cause is
            obvious, but in many situations the visible disagreement is only
            a symptom of a deeper problem.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {causes.map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-amber-100 bg-amber-50 p-5">
            <div className="flex items-center gap-2 text-amber-800">
              <Search size={21} />
              <h3 className="font-bold">Look Beyond The Argument</h3>
            </div>
            <p className="mt-2 leading-7 text-slate-700">
              Two employees may argue about a deadline, but the real issue
              could be insufficient staff or unrealistic project planning.
              Good conflict management investigates the cause instead of
              automatically blaming the people involved.
            </p>
          </div>
        </section>

        {/* TYPES */}
        <section id="types" className="scroll-mt-24 pt-16">
          <SectionLabel>UNDERSTANDING DIFFERENT CONFLICTS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Types Of Conflict
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Conflicts can occur inside an individual, between two people,
            within a team, or between entire departments. Understanding the
            level of conflict helps managers select an appropriate response.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {conflictTypes.map((item) => (
              <InfoCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={`${item.subtitle}. ${item.description}`}
                example={item.example}
                color={item.color}
              />
            ))}
          </div>

          <h3 className="mt-10 text-xl font-bold text-slate-900">
            Task Conflict Vs Relationship Conflict
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Another useful distinction is whether people disagree about the
            work itself or about one another.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <Target className="text-blue-700" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">Task Conflict</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Disagreement about ideas, decisions, methods, priorities, or
                how a task should be completed.
              </p>
              <p className="mt-3 text-sm leading-6 text-blue-900">
                Example: Two managers disagree about which marketing strategy
                will attract more customers.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-5">
              <Users className="text-rose-700" size={25} />
              <h3 className="mt-3 font-bold text-slate-900">
                Relationship Conflict
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Disagreement driven by personal tension, distrust, hostility,
                or negative feelings between individuals.
              </p>
              <p className="mt-3 text-sm leading-6 text-rose-900">
                Example: Two colleagues refuse to cooperate because of
                personal resentment.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* PROCESS */}
        <section id="process" className="scroll-mt-24 pt-16">
          <SectionLabel>FROM DISAGREEMENT TO RESOLUTION</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            The Conflict Management Process
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Resolving conflict requires more than telling people to stop
            arguing. Managers need to understand what happened, hear different
            perspectives, identify possible solutions, and check whether the
            chosen solution actually works.
          </p>

          {/* PROCESS DIAGRAM */}
          <div className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-5 sm:p-8">
            <div className="mb-7 text-center">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                THE CONFLICT RESOLUTION JOURNEY
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                const styles = {
                  blue: "bg-blue-100 text-blue-700",
                  indigo: "bg-indigo-100 text-indigo-700",
                  violet: "bg-violet-100 text-violet-700",
                  amber: "bg-amber-100 text-amber-700",
                  emerald: "bg-emerald-100 text-emerald-700",
                  cyan: "bg-cyan-100 text-cyan-700",
                };

                return (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-white bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${styles[step.color]}`}>
                        <Icon size={23} />
                      </div>
                      <span className="text-2xl font-bold text-slate-200">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                    <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-6 text-slate-600">
                      <span className="font-bold text-slate-800">Example:</span>{" "}
                      {step.example}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="absolute -bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center rounded-full border border-blue-100 bg-white p-1 text-blue-600 lg:hidden">
                        <ArrowDown size={14} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-emerald-100 p-3 text-sm font-bold text-emerald-800">
              <RefreshCw size={17} />
              Review, Learn, And Improve Relationships
            </div>
          </div>

          <div className="mt-9 space-y-8">
            {processSteps.map((step, index) => (
              <div key={step.number}>
                <h3 className="text-xl font-bold text-slate-900">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-3 leading-8 text-slate-600">
                  {step.description}
                </p>
                <p className="mt-3 rounded-xl bg-blue-50 p-4 text-sm leading-7 text-slate-700">
                  <strong>Practical Example:</strong> {step.example}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STRATEGIES */}
        <section id="strategies" className="scroll-mt-24 pt-16">
          <SectionLabel>CHOOSING THE RIGHT RESPONSE</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Five Conflict Management Strategies
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Not every conflict requires the same response. A minor
            disagreement may need a simple conversation, while a serious
            safety issue may require immediate action. Managers commonly use
            five strategies based on the level of assertiveness and
            cooperation involved.
          </p>

          {/* STRATEGY MATRIX */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="font-bold text-slate-900">
              Understanding The Five Approaches
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              These strategies are commonly explained using two dimensions:
              concern for one's own interests and concern for the interests
              of others.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 text-xs font-bold text-slate-500">
                  LOW COOPERATION
                </div>
                <div className="rounded-lg bg-rose-50 p-3 text-sm font-bold text-rose-800">
                  Competing
                </div>
                <div className="mt-2 rounded-lg bg-slate-100 p-3 text-sm font-bold text-slate-700">
                  Avoiding
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 text-xs font-bold text-slate-500">
                  HIGH COOPERATION
                </div>
                <div className="rounded-lg bg-blue-50 p-3 text-sm font-bold text-blue-800">
                  Collaborating
                </div>
                <div className="mt-2 rounded-lg bg-emerald-50 p-3 text-sm font-bold text-emerald-800">
                  Accommodating
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
              <p className="font-bold text-amber-900">Compromising</p>
              <p className="mt-1 text-sm text-amber-800">
                Both parties make concessions to reach a middle-ground solution.
              </p>
            </div>

            <div className="mt-5 grid gap-2 text-center text-xs text-slate-500 sm:grid-cols-2">
              <p>Lower concern for others</p>
              <p>Higher concern for others</p>
            </div>
            <p className="mt-2 text-center text-xs text-slate-500">
              Illustrative strategy grouping, not a precise scoring chart.
            </p>
          </div>

          <div className="mt-9 space-y-5">
            {strategies.map((item, index) => {
              const Icon = item.icon;
              const styles = {
                slate: "bg-slate-100 text-slate-700",
                emerald: "bg-emerald-100 text-emerald-700",
                rose: "bg-rose-100 text-rose-700",
                amber: "bg-amber-100 text-amber-700",
                blue: "bg-blue-100 text-blue-700",
              };

              return (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="flex items-center gap-4 border-b border-slate-100 p-5">
                    <div className={`rounded-xl p-3 ${styles[item.color]}`}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {index + 1}. {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="leading-7 text-slate-600">
                      {item.description}
                    </p>
                    <div className="mt-4 rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Real-World Example
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {item.example}
                      </p>
                    </div>
                    <div className="mt-3 rounded-xl bg-blue-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                        What To Remember
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {item.reality}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex items-center gap-2 text-emerald-800">
              <Lightbulb size={21} />
              <h3 className="font-bold">Which Strategy Is The Best?</h3>
            </div>
            <p className="mt-3 leading-7 text-slate-700">
              There is no universally best strategy. Collaboration can be
              valuable when long-term relationships and important interests
              are involved. Competing may be appropriate during emergencies.
              Compromising can save time, while avoiding or accommodating may
              be suitable in particular situations. The right approach
              depends on the seriousness of the issue, available time,
              relationships, and desired outcome.
            </p>
          </div>
        </section>
<AdSlot />
        {/* REAL WORLD EXAMPLES */}
        <section id="examples" className="scroll-mt-24 pt-16">
          <SectionLabel>CONFLICT IN EVERYDAY WORK</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Real-World Examples Of Conflict Management
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Conflict management becomes easier to understand when we look at
            situations that happen in actual workplaces and businesses.
          </p>

          {/* EXAMPLE 1 */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-blue-50 p-5">
              <div className="rounded-xl bg-white p-3 text-blue-700">
                <BriefcaseBusiness size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 1: Conflict Between Two Employees
                </h3>
                <p className="text-sm text-slate-600">
                  Different working styles and expectations
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-8 text-slate-600">
                Two employees are working on a presentation. One wants to
                finish the work quickly, while the other wants to spend more
                time checking every detail. Both believe their approach is
                better.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="font-bold text-blue-900">Employee A</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Prioritizes speed and meeting the deadline.
                  </p>
                </div>
                <div className="rounded-xl bg-violet-50 p-4">
                  <p className="font-bold text-violet-900">Employee B</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Prioritizes accuracy and presentation quality.
                  </p>
                </div>
              </div>

              <h4 className="mt-6 font-bold text-slate-900">
                How Can The Conflict Be Managed?
              </h4>
              <p className="mt-3 leading-7 text-slate-600">
                Their manager discusses the deadline and quality requirements
                with both employees. They agree to complete the main content
                first and reserve a fixed period for reviewing and correcting
                mistakes.
              </p>

              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Lesson:</strong> The disagreement was not necessarily
                about poor intentions. Both employees had valid concerns.
                A practical solution recognized the importance of both speed
                and quality.
              </div>
            </div>
          </div>

          {/* EXAMPLE 2 */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-violet-50 p-5">
              <div className="rounded-xl bg-white p-3 text-violet-700">
                <Network size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 2: Conflict Between Departments
                </h3>
                <p className="text-sm text-slate-600">
                  Sales Versus Operations
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-8 text-slate-600">
                The sales department promises customers faster delivery to
                increase sales. The operations department argues that the
                current workforce cannot manage the additional workload
                without affecting quality.
              </p>

              <div className="my-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="font-bold text-blue-900">Sales Department</p>
                  <p className="mt-2 text-sm text-slate-600">
                    Wants faster delivery and more satisfied customers.
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                  <p className="font-bold text-amber-900">Operations Department</p>
                  <p className="mt-2 text-sm text-slate-600">
                    Wants realistic schedules and consistent quality.
                  </p>
                </div>
              </div>

              <p className="leading-7 text-slate-600">
                Management brings both departments together to review order
                volumes, staffing, delivery expectations, and operational
                capacity. They agree on realistic delivery commitments and
                identify where additional resources are required.
              </p>

              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Lesson:</strong> Departmental conflicts are often
                caused by different performance targets. Management must
                align departmental objectives with the overall interests of
                the organization.
              </div>
            </div>
          </div>

          {/* EXAMPLE 3 */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-amber-50 p-5">
              <div className="rounded-xl bg-white p-3 text-amber-700">
                <UsersRound size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 3: Conflict Between A Manager And Employee
                </h3>
                <p className="text-sm text-slate-600">
                  Authority, expectations, and communication
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-8 text-slate-600">
                A manager believes an employee is not completing tasks on
                time. The employee believes the deadlines are unrealistic
                because several additional responsibilities were assigned
                without adjusting the workload.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Instead of immediately issuing warnings, the manager reviews
                the workload, asks the employee to explain the difficulties,
                and clarifies priorities. They agree on a revised schedule
                and more frequent progress updates.
              </p>

              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Lesson:</strong> Effective conflict management
                requires listening to employees and understanding the
                circumstances behind their performance.
              </div>
            </div>
          </div>

          {/* EXAMPLE 4 */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 bg-emerald-50 p-5">
              <div className="rounded-xl bg-white p-3 text-emerald-700">
                <Handshake size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example 4: Conflict In A Business Partnership
                </h3>
                <p className="text-sm text-slate-600">
                  Different opinions about business growth
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="leading-8 text-slate-600">
                Two business partners disagree about whether the company
                should invest its available money in expansion or maintain
                financial reserves. One sees an opportunity for growth, while
                the other worries about financial risk.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                They review expected costs, cash flow, market demand, and
                possible risks. Rather than choosing between immediate
                expansion and doing nothing, they agree to test the new
                opportunity on a smaller scale before committing more money.
              </p>

              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
                <strong>Lesson:</strong> Conflict can reveal risks and
                opportunities that one decision-maker may overlook.
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="pt-16">
          <SectionLabel>WHAT MAKES RESOLUTION EFFECTIVE</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Essential Conflict Management Skills
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Knowing conflict management strategies is not enough. People also
            need practical skills to communicate, understand different
            perspectives, and negotiate workable solutions.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={MessageCircle}
              title="Active Listening"
              description="Giving others genuine attention, understanding their concerns, and asking questions before making assumptions."
              color="blue"
            />
            <InfoCard
              icon={Brain}
              title="Emotional Intelligence"
              description="Recognizing and managing emotions while understanding how other people may feel in a difficult situation."
              color="violet"
            />
            <InfoCard
              icon={MessageSquare}
              title="Clear Communication"
              description="Expressing concerns respectfully and directly without unnecessary blame, insults, or personal attacks."
              color="cyan"
            />
            <InfoCard
              icon={Search}
              title="Problem-Solving"
              description="Identifying the real issue, examining possible causes, and evaluating practical solutions."
              color="amber"
            />
            <InfoCard
              icon={Scale}
              title="Negotiation"
              description="Discussing competing interests and finding terms that the parties can reasonably accept."
              color="emerald"
            />
            <InfoCard
              icon={HeartHandshake}
              title="Empathy"
              description="Trying to understand another person's experience and perspective without necessarily agreeing with their position."
              color="rose"
            />
          </div>
        </section>

        {/* REALITY */}
        <section id="reality" className="scroll-mt-24 pt-16">
          <SectionLabel>BEYOND THEORY</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            The Reality And Challenges Of Conflict Management
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Conflict management sounds simple when explained as a process.
            Real situations, however, involve emotions, power differences,
            personal expectations, and organizational pressures. This is why
            some conflicts are difficult to resolve even when everyone knows
            that cooperation is important.
          </p>

          <div className="mt-8 space-y-4">
            {realityPoints.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-slate-200 p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
            <div className="flex items-center gap-2 text-blue-800">
              <Lightbulb size={22} />
              <h3 className="font-bold text-slate-900">
                What Effective Management Understands
              </h3>
            </div>
            <p className="mt-3 leading-8 text-slate-700">
              The goal is not always to make everyone happy. The goal is to
              understand the actual problem, protect legitimate interests,
              prevent harmful behaviour, and establish a fair and workable
              way forward. Sometimes this requires compromise, sometimes
              firm decisions, and sometimes formal intervention.
            </p>
          </div>
        </section>
<AdSlot />
        {/* BENEFITS */}
        <section className="pt-16">
          <SectionLabel>ORGANIZATIONAL VALUE</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Benefits Of Effective Conflict Management
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            When disagreements are handled appropriately, organizations can
            improve communication, strengthen cooperation, and reduce the
            damage caused by unresolved workplace problems.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={UsersRound}
              title="Better Team Relationships"
              description="Encourages mutual understanding and more respectful professional relationships."
              color="blue"
            />
            <InfoCard
              icon={Lightbulb}
              title="Improved Decision-Making"
              description="Allows different perspectives to challenge assumptions and reveal overlooked risks."
              color="violet"
            />
            <InfoCard
              icon={Activity}
              title="Higher Productivity"
              description="Reduces time lost to unnecessary arguments, confusion, and repeated disagreements."
              color="emerald"
            />
            <InfoCard
              icon={ShieldCheck}
              title="Healthier Work Environment"
              description="Promotes fair treatment, respectful behaviour, and responsible communication."
              color="cyan"
            />
            <InfoCard
              icon={Handshake}
              title="Stronger Cooperation"
              description="Helps departments and individuals work toward shared organizational objectives."
              color="amber"
            />
            <InfoCard
              icon={TrendingUp}
              title="Continuous Improvement"
              description="Uses disagreements as opportunities to identify weaknesses and improve processes."
              color="rose"
            />
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="pt-16">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                <CheckCircle2 size={26} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Final Understanding
              </h2>
            </div>

            <p className="mt-5 leading-8 text-slate-700">
              Conflict management is an essential part of working with people.
              Differences in goals, opinions, personalities, communication,
              and priorities can create disagreements in almost every
              organization.
            </p>

            <p className="mt-4 leading-8 text-slate-700">
              Effective management does not simply suppress disagreements.
              It identifies their causes, encourages fair communication,
              considers different perspectives, and selects an appropriate
              resolution strategy.
            </p>

            <p className="mt-4 leading-8 text-slate-700">
              Ultimately, the ability to manage conflict is not about
              ensuring that everyone thinks alike. It is about helping people
              work together responsibly even when they do not agree.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <Search className="text-blue-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Understand</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Identify the real cause of disagreement.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <MessageCircle className="text-violet-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Communicate</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Listen and discuss different perspectives.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <Handshake className="text-emerald-600" size={23} />
                <p className="mt-2 font-bold text-slate-900">Resolve</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Choose a fair and practical way forward.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-16">
          <SectionLabel>COMMON QUESTIONS</SectionLabel>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Conflict Management
          </h2>

          <div className="mt-7 space-y-4">
            {[
              {
                q: "What is the main purpose of conflict management?",
                a: "Its main purpose is to handle disagreements constructively, address their underlying causes, protect important relationships, and help individuals or groups find workable solutions.",
              },
              {
                q: "What are the five conflict management strategies?",
                a: "The five commonly recognized strategies are avoiding, accommodating, competing, compromising, and collaborating. Each is useful in different circumstances.",
              },
              {
                q: "What are the main causes of workplace conflict?",
                a: "Common causes include poor communication, different goals, resource competition, personality differences, unclear responsibilities, and work-related stress.",
              },
              {
                q: "Is conflict always harmful to an organization?",
                a: "No. Respectful disagreement about tasks and ideas can improve critical thinking, reveal risks, and encourage better decisions. Personal hostility and destructive conflict, however, can damage performance and relationships.",
              },
              {
                q: "What is the difference between conflict resolution and conflict management?",
                a: "Conflict resolution generally focuses on reaching an outcome for a particular disagreement. Conflict management is broader and includes identifying, handling, monitoring, and preventing the harmful effects of ongoing or recurring conflicts.",
              },
              {
                q: "Which conflict management strategy is the best?",
                a: "There is no single best strategy for every situation. Collaboration is often useful for important issues involving long-term relationships, while competing, compromising, accommodating, or avoiding may be appropriate in other circumstances.",
              },
              {
                q: "How can managers prevent workplace conflicts?",
                a: "Managers can reduce avoidable conflict through clear responsibilities, realistic expectations, transparent communication, fair resource allocation, respectful leadership, and regular feedback.",
              },
              {
                q: "When should HR become involved in a workplace conflict?",
                a: "HR or another appropriate formal authority should be involved when a conflict includes bullying, harassment, discrimination, threats, serious misconduct, retaliation, or issues that cannot be handled safely through ordinary discussion.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  {item.q}
                  <span className="shrink-0 text-xl text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

     

      </div>
    </main>
  );
}
