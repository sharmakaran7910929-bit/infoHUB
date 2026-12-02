
import Link from "next/link";
import {
  Brain,
  Users,
  UserCheck,
  Eye,
  ShieldCheck,
  Target,
  Lightbulb,
  MessageCircle,
  Settings,
  BriefcaseBusiness,
  CheckCircle2,
  ArrowDown,
  ArrowRight,
  AlertTriangle,
  Handshake,
  TrendingUp,
  ClipboardList,
  Gauge,
  HeartHandshake,
  Building2,
  Scale,
  RefreshCw,
  ListChecks,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Theory X And Theory Y: Why Do Managers Control Employees Or Give Them Freedom? | PriceTag HUB",
  description:
    "Why do some managers closely supervise employees while others encourage independence? Understand McGregor's Theory X and Theory Y, their assumptions, differences, workplace examples, leadership applications, limitations, and how management beliefs influence employee motivation.",
};

const learningTopics = [
  { label: "What Are Theory X And Theory Y?", id: "meaning" },
  { label: "Why McGregor Developed These Theories", id: "background" },
  { label: "Understanding Theory X", id: "theory-x" },
  { label: "Understanding Theory Y", id: "theory-y" },
  { label: "Theory X Vs Theory Y", id: "comparison" },
  { label: "How Managerial Beliefs Affect Employees", id: "workplace-impact" },
  { label: "Real-World Workplace Examples", id: "examples" },
  { label: "Limitations And Reality", id: "reality" },
];

const theoryXPoints = [
  {
    icon: Eye,
    title: "Close Supervision",
    description:
      "Managers assume employees need frequent monitoring to ensure that work is completed according to expectations.",
  },
  {
    icon: ShieldCheck,
    title: "External Control",
    description:
      "Rules, instructions, supervision, and corrective action are considered important ways to direct employee behaviour.",
  },
  {
    icon: Target,
    title: "Direction From Management",
    description:
      "Managers take a more central role in deciding what employees should do, how they should do it, and when it should be completed.",
  },
  {
    icon: Gauge,
    title: "Emphasis On Compliance",
    description:
      "Performance is often managed through clear instructions, measurable targets, monitoring, and accountability.",
  },
];

const theoryYPoints = [
  {
    icon: Lightbulb,
    title: "Potential For Self-Direction",
    description:
      "Managers believe employees can direct their own efforts when they understand and accept organisational goals.",
  },
  {
    icon: UserCheck,
    title: "Responsibility And Ownership",
    description:
      "Employees may willingly accept responsibility and take ownership when they receive suitable opportunities and support.",
  },
  {
    icon: Brain,
    title: "Creativity And Problem-Solving",
    description:
      "Managers recognise that employees can contribute ideas, solve problems, and use their abilities in different ways.",
  },
  {
    icon: Handshake,
    title: "Participation And Trust",
    description:
      "Communication, involvement, autonomy, and shared responsibility can help employees contribute more effectively.",
  },
];

const workplaceScenarios = [
  {
    title: "A Manager Handling Repeated Missed Deadlines",
    situation:
      "Several employees repeatedly submit work late. The manager becomes concerned that deadlines will not be respected.",
    xResponse:
      "The manager introduces frequent progress checks, detailed instructions, close monitoring, and formal accountability.",
    yResponse:
      "The manager discusses the reasons for delays, involves employees in setting realistic milestones, and gives them responsibility for tracking progress.",
    lesson:
      "The first approach emphasises supervision. The second emphasises participation and ownership. The right response depends on the reasons behind the missed deadlines.",
  },
  {
    title: "A New Employee Learning A Job",
    situation:
      "A newly recruited employee does not yet understand the organisation's systems and makes repeated mistakes.",
    xResponse:
      "The manager gives detailed instructions, checks work frequently, and limits independent decisions until essential procedures are understood.",
    yResponse:
      "The manager provides training, explains the expected outcomes, encourages questions, and gradually increases the employee's independence.",
    lesson:
      "Even a manager who values Theory Y may use close guidance when someone is inexperienced. Support and supervision are not automatically signs of distrust.",
  },
  {
    title: "A Team Developing A New Product",
    situation:
      "A business wants to develop a product and needs employees to contribute ideas and solve unfamiliar problems.",
    xResponse:
      "Management makes most decisions centrally and expects employees to follow predefined instructions.",
    yResponse:
      "Management invites ideas, gives the team room to experiment, and allows employees to make suitable decisions within agreed limits.",
    lesson:
      "Creative work may benefit from autonomy and participation, although clear objectives, budgets, and responsibilities are still necessary.",
  },
  {
    title: "An Organisation Managing Safety-Critical Work",
    situation:
      "Employees operate equipment where a small mistake could create serious safety risks.",
    xResponse:
      "Management uses mandatory procedures, supervision, checks, and strict compliance requirements.",
    yResponse:
      "Management trains employees to understand the reasons behind safety procedures and encourages them to report risks and suggest improvements.",
    lesson:
      "Structured control and employee involvement can work together. Theory X and Theory Y are not necessarily all-or-nothing choices.",
  },
];

const managementApplications = [
  {
    icon: Users,
    title: "Employee Motivation",
    description:
      "Managers' assumptions influence whether they rely mainly on external controls or create conditions for employees to develop internal commitment.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: BriefcaseBusiness,
    title: "Leadership Style",
    description:
      "Theories X and Y can help explain why some leaders centralise decisions while others encourage employee participation and independence.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: ClipboardList,
    title: "Work Design",
    description:
      "A manager's assumptions may influence how much freedom, responsibility, task variety, and decision-making authority employees receive.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    description:
      "Control-oriented environments may rely more on instructions and reporting, while participative environments may encourage discussion and feedback.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: TrendingUp,
    title: "Employee Development",
    description:
      "Giving suitable responsibility and opportunities can help employees build skills, confidence, and professional judgement.",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: Building2,
    title: "Organisational Culture",
    description:
      "Repeated management decisions can shape whether a workplace feels highly controlled, participative, supportive, or restrictive.",
    color: "bg-rose-100 text-rose-700",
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

function InfoCard({ icon: Icon, title, description, color = "bg-blue-100 text-blue-700" }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
}

export default function TheoryXAndYPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-12 lg:py-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Brain size={16} />
                Management & Organisational Psychology
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Theory X And Theory Y:{" "}
                <span className="text-blue-600">Why Do Managers Control</span>{" "}
                Employees Or Give Them Freedom?
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Why do some managers closely monitor every activity while
                others trust employees to make decisions independently?
                Douglas McGregor's Theory X and Theory Y explain how
                management assumptions about human motivation can influence
                leadership, workplace rules, employee responsibility, and
                organisational behaviour.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Eye className="mr-1 inline" size={15} /> Theory X
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Lightbulb className="mr-1 inline" size={15} /> Theory Y
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Users className="mr-1 inline" size={15} /> Employee Motivation
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-lg shadow-blue-100/70 backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Two Managerial Perspectives</p>
                    <p className="mt-1 text-xs text-slate-500">Different assumptions about people at work</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Brain size={22} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                      <Eye size={24} />
                    </div>
                    <p className="text-lg font-bold text-rose-700">Theory X</p>
                    <p className="mt-2 text-xs font-bold text-slate-800">Control & Supervision</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      Direction, monitoring, and external control
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Lightbulb size={24} />
                    </div>
                    <p className="text-lg font-bold text-emerald-700">Theory Y</p>
                    <p className="mt-2 text-xs font-bold text-slate-800">Trust & Responsibility</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      Participation, autonomy, and self-direction
                    </p>
                  </div>
                </div>

                <div className="flex justify-center py-3 text-blue-500">
                  <ArrowDown size={22} />
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center text-white">
                  <Users className="mx-auto mb-2" size={26} />
                  <p className="font-bold">Management Behaviour</p>
                  <p className="mt-1 text-xs text-blue-100">
                    How managers organise, guide, and motivate people
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A simplified illustration of how assumptions about employees
                  can influence management practices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <ListChecks className="text-blue-700" size={21} />
            <h2 className="text-xl font-bold text-slate-900">What You Will Understand</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {learningTopics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <ArrowRight size={15} className="shrink-0 text-blue-600" />
                {topic.label}
              </a>
            ))}
          </div>
        </section>

        {/* Meaning */}
        <section id="meaning" className="scroll-mt-24 py-12">
          <SectionLabel>UNDERSTANDING THE CONCEPT</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            What Are Theory X And Theory Y?
          </h2>

          <div className="max-w-4xl space-y-4 text-base leading-8 text-slate-600">
            <p>
              Theory X and Theory Y are two contrasting sets of managerial
              assumptions about human behaviour at work. They were introduced
              by Douglas McGregor in his book <em>The Human Side of Enterprise</em>,
              published in 1960.
            </p>
            <p>
              These theories examine how managers think about employees:
              whether they generally need strong direction and external
              control, or whether they can exercise self-direction, accept
              responsibility, and contribute creatively when appropriate
              conditions exist.
            </p>
            <p>
              The important point is that Theory X and Theory Y describe
              managerial assumptions. They are not labels that permanently
              classify every employee as lazy or hardworking. A manager's
              beliefs can influence how work is designed, how decisions are
              made, and how much freedom employees receive.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-700">
                <Eye size={21} />
                <h3 className="font-bold">Theory X Perspective</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Managers tend to assume that employees may avoid work,
                prefer direction, and need external pressure or supervision
                to meet organisational objectives.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-700">
                <Lightbulb size={21} />
                <h3 className="font-bold">Theory Y Perspective</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Managers tend to assume that employees can find work
                meaningful, exercise self-direction, accept responsibility,
                and contribute ideas when suitable conditions are provided.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Background */}
        <section id="background" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>THE THINKER BEHIND THE THEORIES</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Did Douglas McGregor Develop Theory X And Theory Y?
          </h2>

          <div className="max-w-4xl space-y-4 leading-8 text-slate-600">
            <p>
              <strong>Douglas McGregor</strong> was an American management
              thinker who examined how assumptions about human nature
              influence the way organisations manage people.
            </p>
            <p>
              In many traditional workplaces, management relied heavily on
              supervision, instructions, rules, and external controls.
              McGregor challenged the idea that this was the only way to
              organise work. He presented a different perspective in which
              people could also be motivated through meaningful objectives,
              responsibility, participation, and opportunities to use their
              abilities.
            </p>
            <p>
              His intention was not to suggest that every employee will
              always be self-motivated or that organisations no longer need
              rules. He wanted managers to examine the assumptions behind
              their decisions and understand how management practices can
              influence employee behaviour.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-center gap-2 text-blue-800">
              <Lightbulb size={21} />
              <h3 className="font-bold">The Central Idea</h3>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              The way managers treat people is influenced partly by what
              they believe about people. Those assumptions can shape the
              workplace environment and the opportunities employees receive.
            </p>
          </div>
        </section>

        {/* Theory X */}
        <section id="theory-x" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>THE CONTROL-ORIENTED PERSPECTIVE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Understanding Theory X: Why Do Some Managers Prefer Strict Control?
          </h2>

          <div className="max-w-4xl space-y-4 leading-8 text-slate-600">
            <p>
              Theory X is based on a relatively pessimistic set of assumptions
              about employees. A manager following this perspective may
              believe that many people naturally dislike work, avoid
              responsibility, and need direction or external pressure to
              achieve organisational goals.
            </p>
            <p>
              As a result, the manager may rely more heavily on supervision,
              detailed instructions, formal rules, performance monitoring,
              and corrective measures. Decision-making is often centralised
              because the manager believes that close direction is necessary
              to maintain performance.
            </p>
            <p>
              Consider a workplace where employees must report every small
              activity to their supervisor and have little freedom to make
              routine decisions. This may reflect a Theory X-oriented
              management approach.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {theoryXPoints.map((point) => (
              <InfoCard
                key={point.title}
                icon={point.icon}
                title={point.title}
                description={point.description}
                color="bg-rose-100 text-rose-700"
              />
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-rose-200 bg-rose-50 p-5">
            <h3 className="font-bold text-slate-900">A Practical Workplace Illustration</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A supervisor requires employees to seek approval before making
              even minor decisions, checks progress several times a day, and
              uses strict performance monitoring. The approach may create
              clarity and control, but if applied unnecessarily it can also
              reduce employee independence and initiative.
            </p>
          </div>
        </section>

        {/* Theory Y */}
        <section id="theory-y" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>THE PARTICIPATIVE PERSPECTIVE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Understanding Theory Y: Why Do Some Managers Give Employees More Freedom?
          </h2>

          <div className="max-w-4xl space-y-4 leading-8 text-slate-600">
            <p>
              Theory Y is based on a more positive view of human potential at
              work. It assumes that people can regard work as a natural part
              of life, exercise self-direction, accept responsibility, and
              contribute creativity when organisational conditions support
              these behaviours.
            </p>
            <p>
              A manager influenced by Theory Y may involve employees in
              decisions, encourage ideas, provide meaningful responsibility,
              and allow suitable independence in completing tasks. Instead
              of relying entirely on external control, the manager tries to
              create conditions in which employees can commit themselves to
              shared goals.
            </p>
            <p>
              For example, a project manager may explain the expected result,
              provide the required resources, and let experienced team
              members decide how to organise their work within agreed
              deadlines and standards.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {theoryYPoints.map((point) => (
              <InfoCard
                key={point.title}
                icon={point.icon}
                title={point.title}
                description={point.description}
                color="bg-emerald-100 text-emerald-700"
              />
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <h3 className="font-bold text-slate-900">A Practical Workplace Illustration</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A manager explains the project's objectives, discusses
              expectations with the team, and allows employees to decide
              how they will complete their responsibilities. The manager
              remains available for support and reviews outcomes without
              controlling every small action.
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section id="comparison" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>UNDERSTANDING THE DIFFERENCE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Theory X Vs Theory Y: What Is The Difference?
          </h2>

          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Both theories concern the way managers understand and organise
            human behaviour at work. Their main difference is the assumptions
            they make about employee motivation, responsibility, and the
            need for external control.
          </p>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-2">
              <div className="bg-rose-100 p-4 text-center">
                <h3 className="text-lg font-bold text-rose-800">Theory X</h3>
                <p className="mt-1 text-xs text-rose-700">Control-Oriented</p>
              </div>
              <div className="bg-emerald-100 p-4 text-center">
                <h3 className="text-lg font-bold text-emerald-800">Theory Y</h3>
                <p className="mt-1 text-xs text-emerald-700">Participation-Oriented</p>
              </div>
            </div>

            {[
              ["View Of Work", "Work may be disliked or avoided.", "Work can be a natural and meaningful activity."],
              ["Motivation", "Greater emphasis on external control and pressure.", "Greater emphasis on internal commitment and suitable conditions."],
              ["Responsibility", "Employees may avoid responsibility.", "Employees can accept and seek responsibility."],
              ["Supervision", "Close supervision is often emphasised.", "More independence may be encouraged."],
              ["Decision-Making", "More centralised with management.", "More participation may be encouraged."],
              ["Creativity", "May be underused when decisions are tightly controlled.", "Employees' creative potential is recognised."],
              ["Management Role", "Direct, instruct, monitor, and correct.", "Guide, support, involve, and enable."],
              ["Control", "External controls receive greater emphasis.", "Self-direction and shared objectives receive greater emphasis."],
            ].map(([aspect, x, y]) => (
              <div key={aspect} className="grid grid-cols-2 border-t border-slate-200">
                <div className="border-r border-slate-200 p-4">
                  <p className="mb-1 text-xs font-bold text-slate-500">{aspect}</p>
                  <p className="text-sm leading-6 text-slate-700">{x}</p>
                </div>
                <div className="p-4">
                  <p className="mb-1 text-xs font-bold text-slate-500">{aspect}</p>
                  <p className="text-sm leading-6 text-slate-700">{y}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-900">Remember This Difference</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Theory X places greater emphasis on directing and controlling
              employees. Theory Y places greater emphasis on creating
              conditions for self-direction, responsibility, and
              participation. Neither theory means that a manager should
              completely abandon accountability or organisational rules.
            </p>
          </div>
        </section>

        <AdSlot />
{/* Workplace Impact */}
<section id="workplace-impact" className="scroll-mt-24 border-t border-slate-100 py-12">
  <SectionLabel>REAL-WORLD WORKPLACE IMPACT</SectionLabel>

  <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
    How Do Theory X And Theory Y Change The Workplace?
  </h2>

  <div className="max-w-4xl space-y-4 leading-8 text-slate-600">
    <p>
      Theory X and Theory Y can create very different workplace
      environments. A manager who follows Theory X generally relies
      more on supervision, instructions, rules, and performance
      control. A manager who follows Theory Y places greater emphasis
      on trust, employee participation, responsibility, and
      opportunities for independent decision-making.
    </p>
    <p>
      Neither approach is without challenges. Strict supervision
      may be useful when work requires consistency or involves
      inexperienced employees, but excessive control can restrict
      initiative. Greater autonomy can encourage creativity and
      ownership, but it also requires capable employees, clear
      expectations, and appropriate accountability.
    </p>
  </div>

  <div className="mt-8 grid gap-6 lg:grid-cols-2">
    {/* Theory X */}
    <div className="overflow-hidden rounded-3xl border border-orange-200 bg-white">
      <div className="border-b border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-700">
            <Eye size={25} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
              Theory X Approach
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Control And Close Supervision
            </h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Managers assume employees generally need direction,
          monitoring, and external motivation to complete their work.
        </p>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h4 className="mb-3 flex items-center gap-2 font-bold text-red-700">
            <AlertTriangle size={19} />
            Workplace Difficulties
          </h4>
          <ul className="space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Employees may become dependent on managers for even routine decisions.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Excessive monitoring can create pressure, reduce trust, and lower morale.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Employees may avoid suggesting new ideas or taking responsibility.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Managers may spend too much time checking and correcting routine work.
            </li>
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-emerald-700">
            <Lightbulb size={19} />
            Workplace Opportunities
          </h4>
          <ul className="space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Clear instructions can help inexperienced employees understand their responsibilities.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Close monitoring can help identify errors and performance problems early.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Standard procedures can support consistency in repetitive or highly regulated work.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Defined authority and responsibilities can make accountability easier to establish.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-orange-50 p-4">
          <p className="text-sm leading-6 text-orange-900">
            <strong>Practical example:</strong> In a manufacturing
            unit, close supervision and standard operating procedures
            can help workers follow safety requirements and maintain
            consistent product quality. However, unnecessary control
            over every small decision may discourage experienced
            workers from improving processes.
          </p>
        </div>
      </div>
    </div>

    {/* Theory Y */}
    <div className="overflow-hidden rounded-3xl border border-blue-200 bg-white">
      <div className="border-b border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <UserCheck size={25} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Theory Y Approach
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Trust And Employee Autonomy
            </h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Managers believe employees can take responsibility,
          exercise self-direction, and find satisfaction in meaningful work.
        </p>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h4 className="mb-3 flex items-center gap-2 font-bold text-red-700">
            <AlertTriangle size={19} />
            Workplace Difficulties
          </h4>
          <ul className="space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Some employees may struggle when given responsibility without sufficient guidance.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Unclear authority can lead to confusion about who makes important decisions.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Different working styles and independent decisions may create coordination challenges.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-red-500">•</span>
              Managers may find it difficult to maintain consistency without clear standards and accountability.
            </li>
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-emerald-700">
            <Lightbulb size={19} />
            Workplace Opportunities
          </h4>
          <ul className="space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Employee participation can generate new ideas and practical improvements.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Greater responsibility can develop decision-making and leadership skills.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Trust and autonomy can strengthen ownership, motivation, and engagement.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 text-emerald-600">•</span>
              Employees can identify problems and respond more quickly within their areas of responsibility.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-blue-50 p-4">
          <p className="text-sm leading-6 text-blue-900">
            <strong>Practical example:</strong> In a software
            development team, employees may be allowed to suggest
            technical solutions and organize parts of their work
            independently. This can encourage innovation and ownership,
            although clear deadlines, coordination, and quality standards
            are still necessary.
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* Direct Workplace Comparison */}
  <div className="mt-9 overflow-hidden rounded-3xl border border-slate-200 bg-white">
    <div className="border-b border-slate-200 bg-slate-50 p-5 sm:p-6">
      <h3 className="text-lg font-bold text-slate-900">
        Theory X Vs Theory Y: Workplace Comparison
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        How the two approaches can influence everyday working conditions.
      </p>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="p-4 font-bold text-slate-700">Workplace Area</th>
            <th className="p-4 font-bold text-orange-700">Theory X</th>
            <th className="p-4 font-bold text-blue-700">Theory Y</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-600">
          {[
            ["Decision-making", "Mostly manager-led", "More employee participation"],
            ["Supervision", "Close monitoring", "Greater self-direction"],
            ["Motivation", "Often external rewards or penalties", "Greater emphasis on internal motivation"],
            ["Innovation", "May be restricted by excessive control", "Can grow through freedom and participation"],
            ["Accountability", "Driven by rules and direct oversight", "Supported by ownership and agreed goals"],
            ["Main challenge", "Dependence and reduced initiative", "Coordination and unclear responsibility"],
            ["Best opportunity", "Consistency and procedural control", "Creativity and employee development"],
          ].map(([area, x, y]) => (
            <tr key={area}>
              <td className="p-4 font-bold text-slate-800">{area}</td>
              <td className="p-4">{x}</td>
              <td className="p-4">{y}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>

  {/* Practical Management Insight */}
  <div className="mt-8 rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 sm:p-7">
    <div className="flex items-start gap-3">
      <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
        <Scale size={24} />
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          Can Managers Use Both Approaches?
        </h3>
        <p className="mt-2 leading-7 text-slate-600">
          Yes. Effective management does not always require choosing
          only Theory X or only Theory Y. A manager may use closer
          supervision for safety-critical tasks, inexperienced
          employees, or strict compliance requirements, while giving
          experienced employees greater freedom to solve problems,
          contribute ideas, and manage their responsibilities.
        </p>
        <p className="mt-3 leading-7 text-slate-600">
          The practical challenge is to provide enough direction to
          maintain standards without unnecessarily limiting employee
          initiative. The appropriate balance depends on the task,
          employee experience, workplace conditions, and level of risk.
        </p>
      </div>
    </div>
  </div>
</section>


        {/* Examples */}
        <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>REAL-LIFE APPLICATIONS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Real-World Examples Of Theory X And Theory Y
          </h2>

          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            These examples show how two managers might respond differently
            to the same workplace situation. They are illustrative scenarios,
            not claims about particular companies or individuals.
          </p>

          <div className="space-y-5">
            {workplaceScenarios.map((scenario, index) => (
              <div key={scenario.title} className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <span className="font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{scenario.title}</h3>
                </div>

                <div className="p-5">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-500">THE SITUATION</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{scenario.situation}</p>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                      <p className="text-xs font-bold text-rose-700">A THEORY X-ORIENTED RESPONSE</p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{scenario.xResponse}</p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                      <p className="text-xs font-bold text-emerald-700">A THEORY Y-ORIENTED RESPONSE</p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{scenario.yResponse}</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <p className="text-xs font-bold text-blue-700">WHAT THIS EXAMPLE TEACHES</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{scenario.lesson}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
<AdSlot />
        {/* Reality */}
        <section id="reality" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>UNDERSTANDING THE REALITY</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Limitations Of Theory X And Theory Y: What Does Real Management Require?
          </h2>

          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Theory X and Theory Y are useful for understanding managerial
            assumptions, but real organisations are more complicated than
            two simple categories. Employee behaviour is influenced by
            experience, working conditions, skills, incentives, leadership,
            personal circumstances, and the nature of the job.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-amber-800">
                <AlertTriangle size={21} />
                <h3 className="font-bold">People Are Not All The Same</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Employees have different levels of experience, confidence,
                knowledge, interests, and support needs. A management method
                that works well for one person may not work equally well for
                another.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Scale size={21} />
                <h3 className="font-bold">Control Is Sometimes Necessary</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Safety rules, legal obligations, financial controls, quality
                standards, and critical deadlines may require strict
                procedures and supervision. Responsibility does not remove
                the need for accountability.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-800">
                <Eye size={21} />
                <h3 className="font-bold">Excessive Control Can Create Problems</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Unnecessary monitoring and limited decision-making freedom
                may reduce trust, initiative, learning opportunities, and
                employee engagement.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-800">
                <Lightbulb size={21} />
                <h3 className="font-bold">Freedom Needs Clear Expectations</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Giving employees independence without clear goals, training,
                resources, or accountability can create confusion rather than
                better performance.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-violet-800">
                <Brain size={21} />
                <h3 className="font-bold">Management Can Influence Behaviour</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                If employees are constantly denied responsibility, they may
                have fewer opportunities to develop independent judgement.
                Workplace behaviour is not determined only by personal
                motivation.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-cyan-800">
                <RefreshCw size={21} />
                <h3 className="font-bold">Managers May Need Different Approaches</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                The same organisation may need detailed guidance for a
                new employee, autonomy for an experienced professional, and
                strict procedures for a safety-critical task.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-3xl border border-slate-200 bg-slate-900 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white">
              The Practical Reality: Effective Management Requires Balance
            </h3>
            <p className="mt-3 leading-8 text-slate-200">
              A good manager does not blindly choose control or freedom.
              They understand the task, employee capabilities, risks, and
              organisational goals. They provide direction when it is
              necessary and encourage independence when people are ready
              and the work allows it.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="border-t border-slate-100 py-12">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-9">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Conclusion: Understand People Before Deciding How To Manage Them
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Theory X and Theory Y help explain how managers' beliefs about
              employees can influence supervision, motivation, responsibility,
              and workplace culture. Theory X gives greater emphasis to
              external direction and control, while Theory Y recognises the
              potential for self-direction, responsibility, and participation.
            </p>
            <p className="mt-3 max-w-4xl leading-8 text-slate-600">
              Their greatest practical value is not choosing one theory for
              every situation. It is understanding that management decisions
              should reflect the people, work, risks, and conditions involved.
              Effective leadership combines clear expectations, appropriate
              accountability, trust, and opportunities for people to
              contribute.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-100 py-12">
          <SectionLabel>COMMON QUESTIONS</SectionLabel>
          <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Theory X And Theory Y
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "Who Developed Theory X And Theory Y?",
                a: "Douglas McGregor introduced Theory X and Theory Y in his 1960 book The Human Side of Enterprise.",
              },
              {
                q: "What Is The Main Difference Between Theory X And Theory Y?",
                a: "Theory X assumes employees generally need stronger external direction and control, while Theory Y recognises their potential for self-direction, responsibility, and commitment under suitable conditions.",
              },
              {
                q: "Is Theory X A Bad Management Style?",
                a: "Not automatically. Clear direction, monitoring, and rules may be appropriate in some situations. Problems can arise when excessive control is applied unnecessarily or employees are given no opportunity to develop independence.",
              },
              {
                q: "Is Theory Y Always Better Than Theory X?",
                a: "Theory Y offers a more participative view of employee potential, but it does not mean every task should be managed without supervision. Effective management depends on the work, risks, employee capabilities, and organisational needs.",
              },
              {
                q: "Can A Manager Use Both Theory X And Theory Y?",
                a: "Yes. Managers may provide close guidance where a task requires it while also encouraging employee participation, initiative, and responsibility in other situations.",
              },
              {
                q: "How Do Theory X And Theory Y Affect Employee Motivation?",
                a: "They influence how managers design work and provide direction, autonomy, feedback, and responsibility. These conditions can affect employee experiences and motivation, although outcomes also depend on many other factors.",
              },
              {
                q: "Why Are Theory X And Theory Y Important In Management?",
                a: "They encourage managers to examine their assumptions about people and understand how those assumptions influence leadership decisions, organisational practices, and workplace relationships.",
              },
            ].map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none pr-6 font-bold text-slate-900 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-xl text-blue-600 transition group-open:rotate-45">+</span>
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
