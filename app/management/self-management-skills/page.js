
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Compass,
  Focus,
  Heart,
  Lightbulb,
  ListChecks,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Self-Management Skills: How to Manage Your Time, Emotions & Actions Better? | PriceTag HUB",
  description:
    "Struggling with procrastination, distractions, emotional reactions, or inconsistent habits? Understand self-management skills, practical strategies, real-world examples, and how to manage your time, emotions, decisions, and daily actions more effectively.",
};

const learningTopics = [
  { label: "What Are Self-Management Skills?", id: "meaning" },
  { label: "Why Self-Management Matters", id: "importance" },
  { label: "Core Self-Management Skills", id: "core-skills" },
  { label: "The Self-Management Process", id: "process" },
  { label: "How To Develop These Skills", id: "development" },
  { label: "Real-World Examples", id: "examples" },
  { label: "The Reality Of Self-Management", id: "reality" },
];

const coreSkills = [
  {
    icon: Clock,
    title: "Time Management",
    color: "bg-blue-100 text-blue-700",
    description:
      "Deciding how to use your available time instead of allowing distractions and unplanned activities to control your day.",
    example:
      "A student decides to study for one hour before opening social media.",
  },
  {
    icon: Heart,
    title: "Emotional Regulation",
    color: "bg-rose-100 text-rose-700",
    description:
      "Recognising emotions and choosing a thoughtful response rather than reacting immediately.",
    example:
      "An employee receives criticism but listens before responding defensively.",
  },
  {
    icon: Target,
    title: "Goal Setting",
    color: "bg-amber-100 text-amber-700",
    description:
      "Turning broad ambitions into clear, realistic outcomes and smaller actions.",
    example:
      "Instead of saying 'I want to improve my skills', someone plans 30 minutes of practice each day.",
  },
  {
    icon: Focus,
    title: "Self-Discipline",
    color: "bg-violet-100 text-violet-700",
    description:
      "Following through on important actions even when they are not immediately enjoyable.",
    example:
      "A person completes an important task before watching entertainment.",
  },
  {
    icon: Brain,
    title: "Stress Management",
    color: "bg-emerald-100 text-emerald-700",
    description:
      "Recognising pressure, understanding its sources, and using healthy ways to handle it.",
    example:
      "Someone breaks a large workload into smaller tasks instead of panicking.",
  },
  {
    icon: RefreshCw,
    title: "Adaptability",
    color: "bg-cyan-100 text-cyan-700",
    description:
      "Adjusting plans when situations change without completely abandoning the goal.",
    example:
      "When a meeting is delayed, a professional uses the available time for another priority.",
  },
  {
    icon: ShieldCheck,
    title: "Responsibility",
    color: "bg-orange-100 text-orange-700",
    description:
      "Accepting ownership of your choices, commitments, mistakes, and responsibilities.",
    example:
      "A team member acknowledges a missed deadline and communicates a recovery plan.",
  },
  {
    icon: Lightbulb,
    title: "Self-Awareness",
    color: "bg-pink-100 text-pink-700",
    description:
      "Understanding your behaviour, strengths, limitations, emotional triggers, and recurring patterns.",
    example:
      "Someone notices that they lose concentration when working with phone notifications enabled.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Become Aware",
    color: "border-blue-300 bg-blue-50 text-blue-700",
    description:
      "Notice what you are doing, feeling, thinking, and avoiding. You cannot manage a pattern that you do not recognise.",
  },
  {
    number: "02",
    title: "Set A Direction",
    color: "border-violet-300 bg-violet-50 text-violet-700",
    description:
      "Identify what matters and decide what outcome you want to achieve.",
  },
  {
    number: "03",
    title: "Make A Plan",
    color: "border-amber-300 bg-amber-50 text-amber-700",
    description:
      "Break the goal into manageable actions, priorities, and realistic time blocks.",
  },
  {
    number: "04",
    title: "Take Action",
    color: "border-emerald-300 bg-emerald-50 text-emerald-700",
    description:
      "Start with the next useful action instead of waiting for perfect motivation or conditions.",
  },
  {
    number: "05",
    title: "Review & Adjust",
    color: "border-rose-300 bg-rose-50 text-rose-700",
    description:
      "Observe what worked, identify what interrupted progress, and improve your approach.",
  },
];

const developmentTips = [
  {
    title: "Start With One Behaviour",
    description:
      "Do not attempt to transform your entire routine in one day. Choose one recurring problem, such as checking your phone during work, and improve it first.",
  },
  {
    title: "Create A Realistic Daily Plan",
    description:
      "Identify two or three important tasks. Give them a specific time and leave room for unexpected responsibilities.",
  },
  {
    title: "Reduce Environmental Distractions",
    description:
      "Put your phone away, silence unnecessary notifications, and prepare the materials you need before beginning an important task.",
  },
  {
    title: "Learn To Pause Before Reacting",
    description:
      "When you feel angry, anxious, or frustrated, pause and identify what triggered the emotion. Then decide what response is appropriate.",
  },
  {
    title: "Build Repeatable Habits",
    description:
      "Connect a new behaviour to an existing routine. For example, review tomorrow's priorities immediately after finishing dinner.",
  },
  {
    title: "Track Progress Without Obsession",
    description:
      "Use a simple checklist or weekly review. Look for patterns rather than judging yourself based on one unproductive day.",
  },
];

const scenarios = [
  {
    title: "A Student Who Keeps Procrastinating",
    problem:
      "A student plans to study at 7 PM but repeatedly watches videos and postpones the work.",
    response:
      "The student identifies the distraction, puts the phone in another room, and begins with a 25-minute study session.",
    skill: "Self-discipline, time management, and focus",
    outcome:
      "The student makes starting easier and gradually builds a more consistent study routine.",
  },
  {
    title: "An Employee Facing Workplace Pressure",
    problem:
      "An employee receives multiple urgent requests and starts feeling overwhelmed.",
    response:
      "Instead of attempting everything simultaneously, the employee checks deadlines, discusses priorities with the manager, and divides the work into steps.",
    skill: "Stress management, prioritisation, and communication",
    outcome:
      "Work becomes more organised, and expectations become clearer.",
  },
  {
    title: "Someone Reacting Angrily During An Argument",
    problem:
      "A person becomes upset when a family member disagrees with their decision.",
    response:
      "They recognise the emotional reaction, pause the conversation briefly, and return to it when they can explain their perspective calmly.",
    skill: "Emotional regulation and self-awareness",
    outcome:
      "The disagreement can be discussed without immediately escalating the situation.",
  },
  {
    title: "A Person Trying To Build A New Habit",
    problem:
      "Someone wants to exercise regularly but stops after missing a few days.",
    response:
      "They reduce the initial target to a manageable 15-minute routine and schedule it at a consistent time.",
    skill: "Goal setting, adaptability, and consistency",
    outcome:
      "The habit becomes easier to restart and maintain, even after occasional interruptions.",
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

export default function SelfManagementSkillsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-12 lg:py-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Brain size={16} />
                Personal Development & Psychology
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Self-Management Skills:{" "}
                <span className="text-blue-600">How Can You Manage</span>{" "}
                Your Time,{" "}
                <span className="text-blue-600">Emotions</span>, And Actions Better?
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Do you struggle to stay focused, control emotional reactions,
                complete important tasks, or maintain consistent habits?
                Self-management helps you take greater responsibility for your
                behaviour and make better decisions in everyday situations.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Clock className="mr-1 inline" size={15} /> Manage Your Time
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Heart className="mr-1 inline" size={15} /> Regulate Emotions
                </span>
                <span className="rounded-full border border-blue-200 bg-white px-4 py-2">
                  <Target className="mr-1 inline" size={15} /> Achieve Goals
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-lg shadow-blue-100/70 backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Your Inner Control System</p>
                    <p className="mt-1 text-xs text-slate-500">From awareness to action</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Compass size={22} />
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-center text-white">
                  <Brain className="mx-auto mb-2" size={30} />
                  <p className="font-bold">Self-Awareness</p>
                  <p className="mt-1 text-xs text-blue-100">Understand your thoughts and behaviour</p>
                </div>

                <div className="flex justify-center py-2 text-blue-500">
                  <ArrowDown size={22} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4 text-center">
                    <Heart className="mx-auto mb-2 text-violet-600" size={24} />
                    <p className="text-sm font-bold text-slate-800">Manage Emotions</p>
                    <p className="mt-1 text-xs text-slate-500">Respond thoughtfully</p>
                  </div>
                  <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-center">
                    <Target className="mx-auto mb-2 text-amber-600" size={24} />
                    <p className="text-sm font-bold text-slate-800">Manage Goals</p>
                    <p className="mt-1 text-xs text-slate-500">Choose priorities</p>
                  </div>
                </div>

                <div className="flex justify-center py-2 text-blue-500">
                  <ArrowDown size={22} />
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={23} />
                  </div>
                  <p className="font-bold text-slate-900">Consistent Actions</p>
                  <p className="mt-1 text-xs text-slate-600">Better daily decisions and progress</p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A simplified learning model of how self-management connects
                  awareness, regulation, and action.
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
            What Are Self-Management Skills?
          </h2>
          <div className="max-w-4xl space-y-4 text-base leading-8 text-slate-600">
            <p>
              Self-management skills are the abilities that help people
              understand, organise, and regulate their thoughts, emotions,
              behaviour, time, and responsibilities to achieve personal or
              professional goals.
            </p>
            <p>
              In simple terms, self-management means taking an active role in
              deciding how you respond to situations and how you use your
              available resources. These resources include your time, attention,
              energy, knowledge, and abilities.
            </p>
            <p>
              Consider two people who both have an important task to complete.
              One person waits until they feel motivated, gets distracted, and
              repeatedly postpones the task. The other identifies the next
              action, reduces distractions, and begins even without feeling
              completely motivated. The difference is not necessarily talent.
              It may be the way they manage themselves.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-700">
                <Activity size={21} />
                <h3 className="font-bold">Without Effective Self-Management</h3>
              </div>
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                <li>• Important tasks are frequently postponed.</li>
                <li>• Emotions influence decisions without reflection.</li>
                <li>• Distractions interrupt priorities.</li>
                <li>• Plans change without a clear reason.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={21} />
                <h3 className="font-bold">With Effective Self-Management</h3>
              </div>
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                <li>• Tasks are organised according to priority.</li>
                <li>• Emotional reactions are recognised and managed.</li>
                <li>• Attention is directed towards important work.</li>
                <li>• Plans are reviewed and adjusted when needed.</li>
              </ul>
            </div>
          </div>

          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-500">
            This comparison describes common behavioural patterns, not fixed
            personality types. Everyone can experience both situations.
          </p>
        </section>
<AdSlot />
        {/* Importance */}
        <section id="importance" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>WHY IT MATTERS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Are Self-Management Skills Important?
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Daily life constantly demands decisions. You may need to complete
            work, respond to people, manage unexpected problems, learn new
            things, and balance personal responsibilities. Without a way to
            organise your responses, even simple responsibilities can become
            difficult to handle.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={Target}
              title="Better Goal Achievement"
              description="You can convert ambitions into manageable actions and maintain progress instead of depending entirely on motivation."
              color="bg-blue-100 text-blue-700"
            />
            <InfoCard
              icon={Clock}
              title="Improved Time Use"
              description="You become more aware of how time is spent and can give important tasks the attention they need."
              color="bg-violet-100 text-violet-700"
            />
            <InfoCard
              icon={Heart}
              title="Healthier Emotional Responses"
              description="You learn to recognise emotional triggers and choose responses that are less likely to create unnecessary problems."
              color="bg-rose-100 text-rose-700"
            />
            <InfoCard
              icon={Zap}
              title="Greater Consistency"
              description="You can continue useful routines even when motivation, mood, or circumstances are not ideal."
              color="bg-amber-100 text-amber-700"
            />
            <InfoCard
              icon={MessageCircle}
              title="Better Relationships"
              description="Managing your reactions and responsibilities can improve communication, reliability, and cooperation."
              color="bg-emerald-100 text-emerald-700"
            />
            <InfoCard
              icon={TrendingUp}
              title="Personal Growth"
              description="You become better at identifying mistakes, learning from experience, and changing ineffective behaviours."
              color="bg-cyan-100 text-cyan-700"
            />
          </div>
        </section>

        {/* Core Skills */}
        <section id="core-skills" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>THE ESSENTIAL ABILITIES</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            8 Important Self-Management Skills
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Self-management is not one single ability. It is a combination of
            related skills that work together. Some help you manage your
            internal experiences, while others help you organise external
            responsibilities and actions.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreSkills.map((skill) => {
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

          <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">How These Skills Work Together</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Imagine preparing for an important examination. Self-awareness
              helps you recognise your weak areas. Goal setting gives you a
              target. Time management organises your study schedule. Focus and
              self-discipline help you study. Stress management helps you deal
              with pressure, while adaptability helps you change the plan when
              necessary. One situation can involve several self-management
              skills at the same time.
            </p>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>FROM THINKING TO ACTION</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            The Self-Management Process
          </h2>
          <p className="mb-8 max-w-4xl leading-8 text-slate-600">
            Effective self-management is an ongoing cycle. You recognise what
            is happening, decide what needs to change, take action, and learn
            from the result. You can repeat this process whenever a new
            challenge appears.
          </p>

          {/* Process Diagram */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">A Practical Improvement Cycle</h3>
                <p className="mt-1 text-sm text-slate-500">A repeatable approach to managing yourself</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                <RefreshCw size={23} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <div key={step.number} className="relative">
                  <div className={`h-full rounded-2xl border p-4 ${step.color}`}>
                    <p className="text-xs font-bold opacity-75">STEP {step.number}</p>
                    <h4 className="mt-3 font-bold text-slate-900">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                  </div>
                  {index !== processSteps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white text-blue-600 shadow-sm">
                      <ArrowRight size={15} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-blue-200 bg-white p-4 text-center">
              <p className="text-sm font-bold text-blue-700">
                Review The Result → Learn → Adjust Your Next Action
              </p>
              <p className="mt-1 text-xs text-slate-500">
                The process repeats as your circumstances and goals change.
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-6">
            {processSteps.map((step) => (
              <div key={step.number} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 max-w-4xl leading-7 text-slate-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
<AdSlot />
        {/* Development */}
        <section id="development" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>PUTTING IT INTO PRACTICE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            How To Develop Self-Management Skills
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Self-management can improve through repeated practice and
            reflection. You do not need a complicated productivity system.
            Start by identifying one behaviour that creates difficulty in your
            daily life and make a realistic change.
          </p>

          <div className="space-y-4">
            {developmentTips.map((tip, index) => (
              <div key={tip.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <span className="font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <div className="flex items-center gap-2 text-emerald-800">
              <CheckCircle2 size={22} />
              <h3 className="font-bold">A Simple Daily Practice</h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              At the beginning of your day, identify your three most important
              tasks. During the day, notice what distracts you or affects your
              decisions. At the end of the day, ask yourself: What did I
              complete? What interrupted my progress? What can I change
              tomorrow? This small review can help you understand your
              behaviour and improve your next decisions.
            </p>
          </div>
        </section>

        {/* Real World Examples */}
        <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-12">
          <SectionLabel>REAL-LIFE APPLICATIONS</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Real-World Examples Of Self-Management
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Self-management becomes easier to understand when you see how it
            influences ordinary decisions. These situations show how people
            can respond differently to common challenges.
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
                    <p className="text-xs font-bold text-blue-700">A SELF-MANAGEMENT RESPONSE</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{scenario.response}</p>
                  </div>
                  <div className="rounded-xl bg-violet-50 p-4">
                    <p className="text-xs font-bold text-violet-700">SKILLS INVOLVED</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.skill}</p>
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
            The Reality Of Self-Management: What People Often Overlook
          </h2>
          <p className="mb-7 max-w-4xl leading-8 text-slate-600">
            Self-management is often presented as a matter of discipline and
            willpower. But real life is more complicated. People have
            different responsibilities, resources, energy levels, personal
            circumstances, and unexpected challenges.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-amber-800">
                <Lightbulb size={21} />
                <h3 className="font-bold">Motivation Is Not Always Available</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                You will not feel motivated every day. A realistic routine,
                clear priorities, and manageable starting actions can help you
                continue even when enthusiasm is low.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Clock size={21} />
                <h3 className="font-bold">Time Cannot Always Be Controlled</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Emergencies, family responsibilities, delays, and changing
                priorities can disrupt a schedule. Good self-management
                includes adapting rather than treating every change as failure.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-rose-800">
                <Heart size={21} />
                <h3 className="font-bold">Emotions Cannot Simply Be Switched Off</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Managing emotions does not mean suppressing sadness, anger, or
                anxiety. It means recognising what you feel and choosing
                appropriate ways to respond.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-violet-800">
                <RefreshCw size={21} />
                <h3 className="font-bold">Consistency Does Not Mean Perfection</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Missing a workout, delaying a task, or having an unproductive
                day does not erase previous progress. The ability to restart
                and adjust is part of effective self-management.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-800">
                <Brain size={21} />
                <h3 className="font-bold">Your Environment Also Matters</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Constant interruptions, excessive workload, unclear
                expectations, and lack of support can make self-management
                harder. Not every problem can be solved through individual
                discipline alone.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-cyan-800">
                <ShieldCheck size={21} />
                <h3 className="font-bold">Self-Management Is Not Self-Punishment</h3>
              </div>
              <p className="text-sm leading-7 text-slate-700">
                Constantly criticising yourself for mistakes can make progress
                harder. Responsible self-management includes realistic
                expectations, rest, boundaries, and learning from setbacks.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
            <h3 className="text-xl font-bold">The Most Important Reality</h3>
            <p className="mt-3 leading-8 text-slate-200">
              You cannot control everything that happens around you. You can,
              however, work on how you prepare, how you respond, what actions
              you choose, and how you learn from the results. That is the
              practical foundation of self-management.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-t border-slate-100 py-12">
          <SectionLabel>THE LONG-TERM VALUE</SectionLabel>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Where Can Self-Management Skills Help?
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard
              icon={Brain}
              title="Personal Life"
              description="Manage personal responsibilities, routines, habits, and everyday decisions."
              color="bg-violet-100 text-violet-700"
            />
            <InfoCard
              icon={Wallet}
              title="Financial Decisions"
              description="Plan spending, follow a budget, and avoid impulsive financial choices."
              color="bg-emerald-100 text-emerald-700"
            />
            <InfoCard
              icon={Activity}
              title="Education"
              description="Organise study time, maintain focus, and handle examination pressure."
              color="bg-blue-100 text-blue-700"
            />
            <InfoCard
              icon={Target}
              title="Professional Life"
              description="Meet commitments, manage workloads, and respond constructively to challenges."
              color="bg-amber-100 text-amber-700"
            />
          </div>
        </section>

        {/* Conclusion */}
        <section className="border-t border-slate-100 py-12">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-9">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Conclusion: Manage Yourself Before Trying To Manage Everything
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Self-management skills help you take greater responsibility for
              your time, emotions, decisions, habits, and actions. They are
              useful in personal life, education, and professional environments
              because they help turn intentions into practical behaviour.
            </p>
            <p className="mt-3 max-w-4xl leading-8 text-slate-600">
              You do not need to become perfectly organised or emotionally
              controlled. Start by understanding your behaviour, improving one
              recurring difficulty, and reviewing your progress. Small,
              repeatable improvements can gradually create more effective
              ways of managing everyday life.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-100 py-12">
          <SectionLabel>COMMON QUESTIONS</SectionLabel>
          <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Self-Management Skills
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What Are The Most Important Self-Management Skills?",
                a: "Important self-management skills include self-awareness, time management, emotional regulation, self-discipline, goal setting, stress management, adaptability, and responsibility.",
              },
              {
                q: "Can Self-Management Skills Be Learned?",
                a: "Yes. People can develop these skills through practice, feedback, reflection, realistic goal setting, and changes to daily routines and environments.",
              },
              {
                q: "Is Self-Management The Same As Self-Discipline?",
                a: "No. Self-discipline is one part of self-management. Self-management is broader and also includes emotional regulation, planning, time management, self-awareness, and adaptability.",
              },
              {
                q: "How Can I Improve My Self-Management Skills Every Day?",
                a: "Start by setting a few priorities, reducing distractions, noticing your emotional reactions, completing manageable actions, and reviewing what worked at the end of the day.",
              },
              {
                q: "Why Do People Struggle With Self-Management?",
                a: "Common difficulties include unclear goals, distractions, stress, unrealistic plans, competing responsibilities, inconsistent routines, and limited support. The reasons can differ from person to person.",
              },
              {
                q: "Are Self-Management Skills Important At Work?",
                a: "Yes. They can help employees organise tasks, meet commitments, handle pressure, adapt to change, communicate responsibly, and work more independently.",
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
