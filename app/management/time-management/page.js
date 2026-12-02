
import Link from "next/link";
import {
  AlarmClock,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock,
  Coffee,
  Focus,
  Hourglass,
  Lightbulb,
  ListChecks,
  Pause,
  RefreshCw,
  Target,
  Timer,
  TrendingUp,
  Zap,ShieldCheck,Smartphone,MessageCircle,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Time Management: How To Stop Wasting Time And Get Important Things Done? | PriceTag HUB",
  description:
    "Always busy but struggling to finish important tasks? Learn practical time management skills, prioritisation, planning methods, time-blocking, real-world examples, common mistakes, and how to use your time more effectively.",
};

const learningTopics = [
  { label: "What Is Time Management?", id: "meaning" },
  { label: "Why You Struggle To Manage Time", id: "problems" },
  { label: "Important Time Management Skills", id: "skills" },
  { label: "The Priority Matrix", id: "priority-matrix" },
  { label: "How To Plan Your Day", id: "daily-planning" },
  { label: "Practical Time Management Techniques", id: "techniques" },
  { label: "Real-World Examples", id: "examples" },
  { label: "The Reality Of Time Management", id: "reality" },
];

const skills = [
  {
    icon: Target,
    title: "Setting Priorities",
    color: "bg-blue-100 text-blue-700",
    description:
      "Identifying which tasks deserve attention first instead of treating every request as equally important.",
    example:
      "Completing an assignment due tomorrow before organising an optional activity.",
  },
  {
    icon: CalendarDays,
    title: "Planning And Scheduling",
    color: "bg-violet-100 text-violet-700",
    description:
      "Deciding when important activities will happen and creating a realistic structure for your day or week.",
    example:
      "Reserving a specific morning period for focused work.",
  },
  {
    icon: Focus,
    title: "Managing Attention",
    color: "bg-amber-100 text-amber-700",
    description:
      "Protecting concentration by reducing unnecessary interruptions and switching between tasks less frequently.",
    example:
      "Silencing notifications while preparing a report.",
  },
  {
    icon: Timer,
    title: "Estimating Time",
    color: "bg-emerald-100 text-emerald-700",
    description:
      "Understanding how long activities may take and allowing enough time for completion.",
    example:
      "Planning 90 minutes for a task that cannot realistically be completed in 20 minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Avoiding Procrastination",
    color: "bg-rose-100 text-rose-700",
    description:
      "Recognising unnecessary delays and making it easier to begin important work.",
    example:
      "Starting with the first 10 minutes of a difficult task instead of postponing it.",
  },
  {
    icon: RefreshCw,
    title: "Adapting To Change",
    color: "bg-cyan-100 text-cyan-700",
    description:
      "Adjusting your schedule when unexpected responsibilities or delays occur.",
    example:
      "Moving a lower-priority task when an urgent family responsibility appears.",
  },
];

const dailySteps = [
  {
    number: "01",
    title: "Identify",
    color: "border-blue-200 bg-blue-50",
    text: "Write down the tasks and responsibilities that need your attention.",
  },
  {
    number: "02",
    title: "Prioritise",
    color: "border-violet-200 bg-violet-50",
    text: "Separate important and urgent work from tasks that can wait.",
  },
  {
    number: "03",
    title: "Schedule",
    color: "border-amber-200 bg-amber-50",
    text: "Give important tasks realistic time blocks and include breaks.",
  },
  {
    number: "04",
    title: "Execute",
    color: "border-emerald-200 bg-emerald-50",
    text: "Work on one priority at a time and reduce avoidable interruptions.",
  },
  {
    number: "05",
    title: "Review",
    color: "border-rose-200 bg-rose-50",
    text: "Check what was completed and adjust the next day's plan.",
  },
];

const techniques = [
  {
    title: "Time Blocking",
    description:
      "Assign a specific period to a particular activity. Instead of writing 'work on project', schedule a realistic block such as 10:00 AM to 11:00 AM for the project.",
    example:
      "A professional reserves 9:00 AM to 10:30 AM for focused work before checking routine messages.",
    icon: CalendarDays,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Pomodoro Technique",
    description:
      "Work with focused intervals followed by short breaks. A common starting pattern is 25 minutes of work and a 5-minute break. The duration can be adjusted to suit the task.",
    example:
      "A student completes four focused study intervals with short breaks, then takes a longer rest.",
    icon: Timer,
    color: "bg-rose-100 text-rose-700",
  },
  {
    title: "The Two-Minute Rule",
    description:
      "If a small task genuinely takes about two minutes and does not interrupt an important priority, consider completing it immediately rather than creating unnecessary reminders.",
    example:
      "Replying to a simple confirmation message or putting an important document in its proper place.",
    icon: Zap,
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Task Batching",
    description:
      "Group similar activities together so you do not repeatedly switch between unrelated types of work.",
    example:
      "Answering routine emails in two planned sessions instead of checking the inbox every few minutes.",
    icon: ListChecks,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Time Auditing",
    description:
      "Observe how you actually spend your time for a few days. Compare your real behaviour with your intended schedule to identify hidden time drains.",
    example:
      "Discovering that frequent phone checks consume much more time than expected.",
    icon: BarChart3,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Buffer Time",
    description:
      "Keep some unassigned time between activities so delays, unexpected work, and short recovery periods do not destroy your entire schedule.",
    example:
      "Leaving 15 minutes between appointments instead of planning meetings back-to-back.",
    icon: Coffee,
    color: "bg-cyan-100 text-cyan-700",
  },
];

const scenarios = [
  {
    title: "A Student With Multiple Subjects",
    problem:
      "A student has an examination approaching, several chapters to revise, and assignments to submit. They keep switching between subjects without completing any one task.",
    response:
      "They list the deadlines, identify difficult topics, schedule focused study sessions, and reserve time for revision.",
    skills: "Prioritisation, scheduling, and focus",
    outcome:
      "Study becomes more organised, and the student can see which subjects still need attention.",
  },
  {
    title: "An Employee With Too Many Meetings",
    problem:
      "An employee spends much of the day in meetings and responds to messages but has little time left for important project work.",
    response:
      "They identify which meetings require their participation, discuss priorities with their manager, and reserve uninterrupted time for project tasks.",
    skills: "Prioritisation, communication, and time blocking",
    outcome:
      "More time becomes available for meaningful work instead of allowing the calendar to control the entire day.",
  },
  {
    title: "A Business Owner Handling Everything",
    problem:
      "A small business owner handles customers, payments, marketing, administration, and daily operations. Important development work is repeatedly postponed.",
    response:
      "They group routine activities, schedule essential business tasks, and delegate suitable responsibilities where possible.",
    skills: "Delegation, planning, and task batching",
    outcome:
      "The owner gets a clearer picture of daily responsibilities and can protect time for long-term business improvements.",
  },
  {
    title: "Someone Balancing Work And Family",
    problem:
      "A person has a full-time job, family responsibilities, and personal goals. A rigid schedule frequently becomes impossible to follow.",
    response:
      "They identify essential commitments, create flexible time blocks, and leave room for unexpected family needs.",
    skills: "Adaptability, realistic planning, and prioritisation",
    outcome:
      "The schedule becomes more practical because it reflects real responsibilities rather than an idealised routine.",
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

export default function TimeManagementPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-12 lg:py-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Clock size={16} />
                Productivity & Personal Development
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Time Management:{" "}
                <span className="text-blue-600">How Can You Stop Wasting Time</span>{" "}
                And Get Important Things Done?
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Do you stay busy throughout the day but still struggle to
                complete important work? Distractions, unclear priorities,
                unrealistic schedules, and procrastination can make time feel
                insufficient. Learn how to organise your day, protect your
                attention, and make better use of the time available to you.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Target className="mr-1 inline" size={15} /> Set Priorities
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Focus className="mr-1 inline" size={15} /> Reduce Distractions
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <CheckCircle2 className="mr-1 inline" size={15} /> Finish Important Work
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-lg shadow-blue-100/70 backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Control Your Priorities</p>
                    <p className="mt-1 text-xs text-slate-500">A day organised around what matters</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <AlarmClock size={22} />
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-center text-white">
                  <Clock className="mx-auto mb-2" size={30} />
                  <p className="font-bold">Available Time</p>
                  <p className="mt-1 text-xs text-blue-100">The same 24 hours in every day</p>
                </div>

                <div className="flex justify-center py-2 text-blue-500">
                  <ArrowDown size={22} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4 text-center">
                    <Target className="mx-auto mb-2 text-rose-600" size={24} />
                    <p className="text-sm font-bold text-slate-800">Priorities</p>
                    <p className="mt-1 text-xs text-slate-500">What matters most?</p>
                  </div>
                  <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-center">
                    <CalendarDays className="mx-auto mb-2 text-amber-600" size={24} />
                    <p className="text-sm font-bold text-slate-800">Planning</p>
                    <p className="mt-1 text-xs text-slate-500">When will it happen?</p>
                  </div>
                </div>

                <div className="flex justify-center py-2 text-blue-500">
                  <ArrowDown size={22} />
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={23} />
                  </div>
                  <p className="font-bold text-slate-900">Meaningful Progress</p>
                  <p className="mt-1 text-xs text-slate-600">Important work gets completed</p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A simplified model showing how available time becomes useful
                  progress through priorities and planning.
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
            What Is Time Management?
          </h2>

          <div className="max-w-4xl space-y-4 text-base leading-8 text-slate-600">
            <p>
              Time management is the process of planning, organising, and
              controlling how you use your available time to complete
              responsibilities, achieve goals, and make room for important
              activities.
            </p>
            <p>
              It does not mean making every minute productive. It means making
              deliberate decisions about what deserves your attention, when
              you should do it, and how much time you can realistically give
              it.
            </p>
            <p>
              Consider someone who works for eight hours but spends much of
              the day switching between messages, meetings, social media, and
              unrelated tasks. They may feel busy without completing their
              most important responsibilities. Another person may complete
              fewer activities but give focused attention to the work that
              matters most. The difference is often the quality of how time
              and attention are managed.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-700">
                <Zap size={21} />
                <h3 className="font-bold">Being Busy Without Direction</h3>
              </div>
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                <li>• Starting many tasks without completing priorities.</li>
                <li>• Checking messages whenever they arrive.</li>
                <li>• Underestimating how long work will take.</li>
                <li>• Leaving important activities until the last moment.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={21} />
                <h3 className="font-bold">Using Time With Intention</h3>
              </div>
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                <li>• Identifying the most important work first.</li>
                <li>• Giving focused time to demanding activities.</li>
                <li>• Allowing realistic time for completion.</li>
                <li>• Reviewing and adjusting the schedule.</li>
              </ul>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Problems */}
        <section id="problems" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>WHY TIME FEELS INSUFFICIENT</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Do You Struggle To Manage Your Time?
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Running out of time is not always caused by having too much work.
            Sometimes the real problem is unclear priorities, repeated
            interruptions, unrealistic expectations, or habits that consume
            attention without creating meaningful progress.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={Smartphone}
              title="Constant Digital Distractions"
              description="Frequent notifications, social media, and repeated phone checking interrupt concentration and consume time."
              color="bg-rose-100 text-rose-700"
            />
            <InfoCard
              icon={ListChecks}
              title="No Clear Priorities"
              description="When every task appears equally important, it becomes difficult to decide what should be completed first."
              color="bg-blue-100 text-blue-700"
            />
            <InfoCard
              icon={Hourglass}
              title="Poor Time Estimation"
              description="Tasks often take longer than expected, leaving insufficient time for other responsibilities."
              color="bg-amber-100 text-amber-700"
            />
            <InfoCard
              icon={Pause}
              title="Procrastination"
              description="Difficult, boring, or uncomfortable tasks are delayed while easier activities receive attention."
              color="bg-violet-100 text-violet-700"
            />
            <InfoCard
              icon={RefreshCw}
              title="Too Much Multitasking"
              description="Switching between unrelated activities repeatedly can reduce concentration and increase mistakes."
              color="bg-cyan-100 text-cyan-700"
            />
            <InfoCard
              icon={CalendarDays}
              title="Unrealistic Scheduling"
              description="Filling every available minute leaves no room for delays, breaks, or unexpected responsibilities."
              color="bg-emerald-100 text-emerald-700"
            />
          </div>

          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-slate-900">A Common Situation</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              You sit down to complete an important task. A message arrives,
              so you check it. One message leads to another application, then
              a short video, and finally another unrelated activity. When you
              return to the original task, time has passed and your attention
              has shifted. The issue is not just the minutes spent on the
              phone; repeated interruptions can also make it harder to regain
              concentration.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>THE ESSENTIAL ABILITIES</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            6 Important Time Management Skills
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Effective time management is not just about using a calendar or
            making a to-do list. It involves several connected abilities that
            help you decide what to do, protect your attention, and respond
            when plans change.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div key={skill.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${skill.color}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{skill.title}</h3>
                  <p className="text-sm leading-7 text-slate-600">{skill.description}</p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold text-slate-500">REAL-LIFE EXAMPLE</p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{skill.example}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Priority Matrix */}
        <section id="priority-matrix" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>A BETTER WAY TO CHOOSE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            The Time Management Priority Matrix
          </h2>
          <p className="mb-6 max-w-4xl leading-8 text-slate-600">
            One of the most useful ways to organise tasks is to separate them
            by urgency and importance. The Eisenhower Matrix helps you avoid
            spending your entire day responding to urgent requests while
            ignoring activities that matter in the long term.
          </p>

          {/* Matrix Diagram */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-5 sm:p-7">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">The Urgent–Important Matrix</h3>
              <p className="mt-1 text-sm text-slate-500">
                Decide what deserves action, planning, delegation, or removal.
              </p>
            </div>

            <div className="mb-3 text-center text-xs font-bold uppercase tracking-wide text-slate-500">
              Importance Increases Upward
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-rose-700">
                  <AlarmClock size={20} />
                  <span className="text-xs font-bold">QUADRANT 1</span>
                </div>
                <h4 className="font-bold text-slate-900">Urgent + Important</h4>
                <p className="mt-2 text-sm font-bold text-rose-700">DO FIRST</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Serious deadlines, urgent problems, and immediate essential
                  responsibilities.
                </p>
                <p className="mt-3 rounded-lg bg-white/80 p-2 text-xs text-slate-700">
                  Example: Submitting an assignment due today.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-700">
                  <Target size={20} />
                  <span className="text-xs font-bold">QUADRANT 2</span>
                </div>
                <h4 className="font-bold text-slate-900">Important + Not Urgent</h4>
                <p className="mt-2 text-sm font-bold text-blue-700">SCHEDULE</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Long-term goals, learning, health, planning, and
                  relationship-building.
                </p>
                <p className="mt-3 rounded-lg bg-white/80 p-2 text-xs text-slate-700">
                  Example: Preparing for an examination weeks in advance.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-amber-700">
                  <MessageCircle size={20} />
                  <span className="text-xs font-bold">QUADRANT 3</span>
                </div>
                <h4 className="font-bold text-slate-900">Urgent + Less Important</h4>
                <p className="mt-2 text-sm font-bold text-amber-700">DELEGATE OR LIMIT</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Interruptions and requests that feel urgent but do not
                  require your personal attention.
                </p>
                <p className="mt-3 rounded-lg bg-white/80 p-2 text-xs text-slate-700">
                  Example: A routine request that another team member can handle.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-emerald-700">
                  <Pause size={20} />
                  <span className="text-xs font-bold">QUADRANT 4</span>
                </div>
                <h4 className="font-bold text-slate-900">Neither Urgent Nor Important</h4>
                <p className="mt-2 text-sm font-bold text-emerald-700">REDUCE OR REMOVE</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Activities that consume time without contributing much to
                  your priorities.
                </p>
                <p className="mt-3 rounded-lg bg-white/80 p-2 text-xs text-slate-700">
                  Example: Mindlessly scrolling when you intended to work.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-blue-200 bg-white p-4">
              <p className="text-sm font-bold text-blue-700">The Important Insight</p>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Do not let urgent activities consume all your attention.
                Regularly scheduling important but non-urgent work can reduce
                the number of last-minute emergencies.
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-500">
            The matrix is a decision-making guide, not an automatic rule.
            Some tasks may move between categories as deadlines and
            circumstances change. Leisure and rest are also valuable; they
            should not automatically be treated as wasted time.
          </p>
        </section>
<AdSlot />
        {/* Daily Planning */}
        <section id="daily-planning" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>TURN PLANNING INTO ACTION</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            How To Plan Your Day Effectively
          </h2>
          <p className="mb-8 max-w-4xl leading-8 text-slate-600">
            A useful daily plan should tell you what matters, when you will
            work on it, and what can be moved if something unexpected happens.
            It should provide direction without becoming a rigid timetable.
          </p>

          {/* Daily Planning Diagram */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Five Steps To A More Organised Day</h3>
                <p className="mt-1 text-sm text-slate-500">A practical daily workflow</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                <CalendarDays size={23} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {dailySteps.map((step, index) => (
                <div key={step.number} className="relative">
                  <div className={`h-full rounded-2xl border p-4 ${step.color}`}>
                    <p className="text-xs font-bold text-slate-500">STEP {step.number}</p>
                    <h4 className="mt-3 font-bold text-slate-900">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                  </div>
                  {index !== dailySteps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white text-blue-600 shadow-sm">
                      <ArrowRight size={15} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <h3 className="mb-4 text-xl font-bold text-slate-900">
              Example Of A Realistic Daily Schedule
            </h3>
            <p className="mb-4 max-w-4xl text-sm leading-7 text-slate-600">
              The following is an illustrative schedule for someone with a
              regular daytime work routine. It is not a universal timetable.
              Adjust it according to your responsibilities and working hours.
            </p>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              {[
                ["7:00 AM – 8:00 AM", "Morning routine and preparation", "bg-blue-100 text-blue-700"],
                ["8:00 AM – 10:00 AM", "Important focused work", "bg-violet-100 text-violet-700"],
                ["10:00 AM – 10:30 AM", "Break and messages", "bg-amber-100 text-amber-700"],
                ["10:30 AM – 1:00 PM", "Main work and responsibilities", "bg-emerald-100 text-emerald-700"],
                ["1:00 PM – 2:00 PM", "Lunch and rest", "bg-cyan-100 text-cyan-700"],
                ["2:00 PM – 4:30 PM", "Meetings, routine tasks, and follow-ups", "bg-rose-100 text-rose-700"],
                ["4:30 PM – 5:00 PM", "Review and prepare for tomorrow", "bg-indigo-100 text-indigo-700"],
                ["Evening", "Personal time, family, exercise, and relaxation", "bg-orange-100 text-orange-700"],
              ].map(([time, activity, color]) => (
                <div key={time} className="grid gap-2 border-b border-slate-100 p-4 last:border-b-0 sm:grid-cols-[190px_1fr] sm:items-center">
                  <p className="text-sm font-bold text-slate-700">{time}</p>
                  <div>
                    <span className={`inline-flex rounded-lg px-3 py-2 text-sm ${color}`}>
                      {activity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-slate-900">Do Not Schedule Every Minute</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Keep some flexible time for unexpected work, delays, and rest.
              A schedule that leaves no room for real life may look organised
              on paper but become difficult to follow in practice.
            </p>
          </div>
        </section>

        {/* Techniques */}
        <section id="techniques" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>PRACTICAL METHODS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            6 Practical Time Management Techniques
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Different methods solve different time-management problems. You
            do not need to use every technique. Choose the one that addresses
            your biggest difficulty and adapt it to your daily routine.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {techniques.map((technique) => {
              const Icon = technique.icon;
              return (
                <div key={technique.title} className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${technique.color}`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{technique.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{technique.description}</p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-500">HOW IT LOOKS IN REAL LIFE</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{technique.example}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Examples */}
        <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>REAL-LIFE APPLICATIONS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Real-World Examples Of Time Management
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Time management looks different depending on a person's
            responsibilities. The goal is not to follow one perfect routine.
            It is to make better decisions within the situation you actually
            face.
          </p>

          <div className="space-y-5">
            {scenarios.map((scenario, index) => (
              <div key={scenario.title} className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <span className="font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{scenario.title}</h3>
                </div>
                <div className="grid gap-4 p-5 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-rose-700">THE CHALLENGE</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{scenario.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-700">A PRACTICAL RESPONSE</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{scenario.response}</p>
                  </div>
                  <div className="rounded-xl bg-violet-50 p-4">
                    <p className="text-xs font-bold text-violet-700">SKILLS INVOLVED</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.skills}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-xs font-bold text-emerald-700">POSSIBLE OUTCOME</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.outcome}</p>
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
            The Reality Of Time Management: What People Often Overlook
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Time-management advice often focuses on productivity, discipline,
            and planning. But real life includes uncertainty, personal
            responsibilities, fatigue, health, and circumstances that cannot
            always be controlled.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-amber-800">
                <Clock size={21} />
                <h3 className="font-bold">Being Busy Does Not Mean Being Productive</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                A full calendar can create the feeling of progress, but
                activities do not have equal value. Focus on meaningful
                outcomes rather than counting how many tasks you complete.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Target size={21} />
                <h3 className="font-bold">Not Every Task Deserves Equal Attention</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Spending too much time on minor activities can delay
                important responsibilities. Prioritisation matters as much
                as scheduling.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-800">
                <Coffee size={21} />
                <h3 className="font-bold">Rest Is Not Wasted Time</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Breaks, sleep, recreation, and personal time support
                well-being and the ability to work effectively. A routine
                without recovery is difficult to sustain.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-violet-800">
                <RefreshCw size={21} />
                <h3 className="font-bold">Plans Will Sometimes Fail</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Unexpected responsibilities and delays are normal. A useful
                schedule should be adjustable, not something that makes you
                feel unsuccessful whenever a change occurs.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-800">
                <Brain size={21} />
                <h3 className="font-bold">Attention Is As Important As Time</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Having an hour available does not guarantee an hour of
                focused work. Energy, concentration, interruptions, and task
                difficulty all influence what can realistically be completed.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-cyan-800">
                <ListChecks size={21} />
                <h3 className="font-bold">Some Problems Require More Than Personal Planning</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Excessive workload, unrealistic deadlines, staff shortages,
                and constant workplace interruptions may require
                organisational changes, not simply better individual time
                management.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
            <h3 className="text-xl font-bold">The Most Important Reality</h3>
            <p className="mt-3 leading-8 text-slate-200">
              You cannot create more than 24 hours in a day. You can, however,
              make more intentional decisions about how you use your time,
              what you prioritise, what you reduce, and when you allow
              yourself to rest. Effective time management is about making
              better choices, not trying to control every minute.
            </p>
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="border-t border-slate-100 py-12">
          <SectionLabel>AVOID THESE COMMON TRAPS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Common Time Management Mistakes
          </h2>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            {[
              ["Making An Overloaded To-Do List", "Writing down too many tasks without deciding which ones matter most."],
              ["Multitasking Constantly", "Switching between unrelated activities and repeatedly losing concentration."],
              ["Ignoring Breaks", "Working continuously until tiredness affects attention and performance."],
              ["Saying Yes To Everything", "Accepting additional responsibilities without considering existing commitments."],
              ["Planning Without Taking Action", "Spending too much time organising tasks instead of starting them."],
              ["Never Reviewing Your Schedule", "Repeating an ineffective routine without identifying what needs to change."],
            ].map(([title, description], index) => (
              <div key={title} className="flex gap-4 border-b border-slate-100 p-5 last:border-b-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  <span className="font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Conclusion */}
        <section className="border-t border-slate-100 py-12">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-9">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Conclusion: Make Time For What Actually Matters
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Time management is not about working continuously or completing
              the largest possible number of tasks. It is about recognising
              priorities, organising responsibilities, protecting your
              attention, and making realistic decisions about your available
              time.
            </p>
            <p className="mt-3 max-w-4xl leading-8 text-slate-600">
              Start with a simple plan, focus on the most important task,
              reduce avoidable distractions, and review your progress. You do
              not need a perfect schedule. You need a practical system that
              works with your real life and can adapt when circumstances
              change.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-100 py-12">
          <SectionLabel>COMMON QUESTIONS</SectionLabel>
          <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Time Management
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What Are The Most Important Time Management Skills?",
                a: "Important skills include setting priorities, planning, scheduling, estimating time, managing attention, avoiding procrastination, and adapting to unexpected changes.",
              },
              {
                q: "How Can I Stop Wasting Time?",
                a: "Identify where your time goes, reduce unnecessary interruptions, set clear priorities, and schedule focused periods for important activities. Start with one distraction or habit rather than changing everything at once.",
              },
              {
                q: "What Is The Best Time Management Technique?",
                a: "There is no single best technique for everyone. Time blocking can help with scheduling, the Pomodoro Technique can support focused work, and the Eisenhower Matrix can help prioritise tasks.",
              },
              {
                q: "What Is The 80/20 Rule In Time Management?",
                a: "The 80/20 principle, also known as the Pareto principle, suggests that a relatively small number of activities may contribute to a large share of results. It can encourage people to identify high-value work, but the exact 80/20 ratio is not guaranteed.",
              },
              {
                q: "Why Is Time Management Important For Students?",
                a: "It can help students organise study sessions, prepare for examinations, meet assignment deadlines, reduce last-minute pressure, and balance education with other responsibilities.",
              },
              {
                q: "Does Time Management Mean Working All The Time?",
                a: "No. Effective time management also includes rest, sleep, recreation, family responsibilities, and flexible time. Sustainable productivity requires recovery.",
              },
              {
                q: "How Can I Manage My Time When I Have Too Much Work?",
                a: "List your responsibilities, identify deadlines and importance, discuss conflicting priorities where necessary, and decide what can be delayed, delegated, or reduced. Sometimes the workload itself needs to be addressed.",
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
