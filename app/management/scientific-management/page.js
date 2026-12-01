
import Link from "next/link";
import {
  FlaskConical,
  Target,
  Clock,
  Settings2,
  Users,
  BarChart3,
  ClipboardCheck,
  Search,
  Lightbulb,
  Factory,
  Gauge,
  Workflow,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Timer,
  UserCheck,
  Scale,
  Brain,
  Repeat,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Wrench,
  ChartNoAxesCombined,
  BookOpen,
  Zap,
  MessageSquare,
  Cog,
  CircleHelp,
  Boxes,
  RefreshCw,
  Award,
  ListChecks,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Scientific Management: Principles, Methods & Real-World Examples",
  description:
    "Understand Scientific Management, Frederick Taylor's principles, time and motion studies, work standardization, efficiency, real-world applications, benefits and limitations.",
};

const topics = [
  {
    title: "Meaning of Scientific Management",
    href: "#meaning",
    icon: FlaskConical,
    description: "Why businesses use systematic methods instead of guesswork.",
  },
  {
    title: "Frederick Winslow Taylor",
    href: "#taylor",
    icon: UserCheck,
    description: "The thinker behind the scientific management approach.",
  },
  {
    title: "Principles of Scientific Management",
    href: "#principles",
    icon: Scale,
    description: "The four principles that shape this management philosophy.",
  },
  {
    title: "Techniques of Scientific Management",
    href: "#techniques",
    icon: Settings2,
    description: "Time study, motion study, standardization and more.",
  },
  {
    title: "How It Works in Practice",
    href: "#working",
    icon: Workflow,
    description: "How an organization improves the way work gets done.",
  },
  {
    title: "Real-World Examples",
    href: "#examples",
    icon: Factory,
    description: "Understand the approach through practical business situations.",
  },
  {
    title: "Benefits and Limitations",
    href: "#advantages",
    icon: BarChart3,
    description: "Where efficiency improves and where the approach struggles.",
  },
  {
    title: "Scientific Management Today",
    href: "#modern",
    icon: Brain,
    description: "How its ideas continue to influence modern workplaces.",
  },
  {
    title: "Frequently Asked Questions",
    href: "#faqs",
    icon: CircleHelp,
    description: "Clear answers to important questions.",
  },
];

const principles = [
  {
    number: "01",
    title: "Science, Not Rule of Thumb",
    icon: FlaskConical,
    description:
      "Replace guesswork, personal habits and traditional working methods with carefully studied and tested ways of performing a task.",
    example:
      "Instead of asking workers to pack products however they prefer, a company studies different packing methods and identifies a reliable, efficient process.",
    reality:
      "The scientifically identified method must still be reviewed when technology, materials or working conditions change.",
  },
  {
    number: "02",
    title: "Harmony, Not Discord",
    icon: Users,
    description:
      "Management and workers should cooperate rather than operate as opposing groups. Both should understand that organizational success depends on their combined efforts.",
    example:
      "A factory supervisor discusses production targets with employees and works with them to remove unnecessary delays instead of simply blaming them for slow output.",
    reality:
      "Cooperation cannot exist only in company slogans. Fair treatment, realistic targets and employee participation matter.",
  },
  {
    number: "03",
    title: "Cooperation, Not Individualism",
    icon: HandshakeIcon,
    description:
      "Workers and management should actively work together to ensure that scientifically developed methods are properly implemented.",
    example:
      "Management provides suitable equipment and training, while workers follow the agreed process and share feedback about practical difficulties.",
    reality:
      "Cooperation requires trust. Employees may resist a system if they feel that efficiency improvements will only increase their workload.",
  },
  {
    number: "04",
    title: "Development of Each Person",
    icon: TrendingUp,
    description:
      "Employees should be scientifically selected, trained and developed according to their abilities so they can perform their work effectively.",
    example:
      "A company identifies the skills required for machine operation, selects suitable employees and trains them before assigning responsibilities.",
    reality:
      "Training should help employees grow, not turn them into people who can perform only one narrow repetitive task.",
  },
];

function HandshakeIcon(props) {
  return <Users {...props} />;
}

const techniques = [
  {
    title: "Time Study",
    icon: Timer,
    description:
      "Measures how long a task takes under defined working conditions to establish a reasonable time standard.",
    example:
      "A packaging company measures the time needed to inspect, label and pack one product.",
    insight: "Focus: How much time does the task reasonably require?",
  },
  {
    title: "Motion Study",
    icon: Workflow,
    description:
      "Examines the movements involved in a task to remove unnecessary physical actions and improve the working process.",
    example:
      "A worker repeatedly walks across a workstation to collect tools. Rearranging the tools within reach reduces unnecessary movement.",
    insight: "Focus: Which movements are necessary?",
  },
  {
    title: "Method Study",
    icon: Search,
    description:
      "Examines different ways of performing a job and identifies the most effective method.",
    example:
      "A delivery company compares different parcel sorting arrangements to find a faster and more organized process.",
    insight: "Focus: What is the best way to perform the job?",
  },
  {
    title: "Standardization",
    icon: ClipboardCheck,
    description:
      "Establishes consistent standards for tools, equipment, materials, working procedures and conditions.",
    example:
      "A restaurant follows standardized ingredient quantities and preparation procedures to maintain consistent food quality.",
    insight: "Focus: How can consistent results be achieved?",
  },
  {
    title: "Functional Foremanship",
    icon: Users,
    description:
      "Divides supervisory responsibilities among specialized supervisors instead of placing every technical responsibility on one foreman.",
    example:
      "Different supervisors handle production planning, equipment maintenance, quality inspection and work execution.",
    insight: "Focus: Who should provide specialized guidance?",
  },
  {
    title: "Differential Piece-Rate System",
    icon: Gauge,
    description:
      "Provides different payment rates based on whether workers achieve or fall short of a defined performance standard.",
    example:
      "A worker meeting the established production standard receives a higher piece rate than a worker who does not meet it.",
    insight: "Focus: How can performance incentives influence output?",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Higher Productivity",
    text: "Organized processes can help employees complete more work using available resources.",
  },
  {
    icon: Clock,
    title: "Reduced Wastage",
    text: "Unnecessary movements, waiting time and inefficient procedures can be identified and reduced.",
  },
  {
    icon: ShieldCheck,
    title: "Consistent Quality",
    text: "Standardized procedures help businesses maintain more predictable results.",
  },
  {
    icon: BookOpen,
    title: "Better Training",
    text: "Clearly defined methods make it easier to train new employees.",
  },
  {
    icon: BarChart3,
    title: "Measurable Performance",
    text: "Defined standards allow managers to evaluate productivity using measurable indicators.",
  },
  {
    icon: Building2,
    title: "Better Resource Utilization",
    text: "Organizations can make more effective use of machines, materials and working hours.",
  },
];

const limitations = [
  {
    icon: AlertTriangle,
    title: "Excessive Focus on Output",
    text: "If productivity becomes the only priority, employee well-being, creativity and job satisfaction may suffer.",
  },
  {
    icon: Repeat,
    title: "Repetitive Work",
    text: "Highly specialized tasks can make some jobs monotonous and reduce opportunities to learn different skills.",
  },
  {
    icon: Users,
    title: "Worker Resistance",
    text: "Employees may resist new standards when they feel excluded from decisions or fear increased workload.",
  },
  {
    icon: Brain,
    title: "Limited Human Consideration",
    text: "Human motivation, emotions, relationships and individual differences cannot be understood through time measurements alone.",
  },
  {
    icon: Scale,
    title: "Unfair Performance Pressure",
    text: "Poorly designed targets and incentive systems can encourage unrealistic workloads or unhealthy competition.",
  },
  {
    icon: Settings2,
    title: "Not Suitable for Every Job",
    text: "Creative, research-oriented and unpredictable jobs cannot always be reduced to repetitive standardized procedures.",
  },
];

const faqs = [
  {
    q: "What Is Scientific Management in Simple Words?",
    a: "Scientific Management is an approach to managing work by studying tasks systematically and identifying effective methods instead of depending mainly on guesswork or traditional habits.",
  },
  {
    q: "Who Is Known as the Father of Scientific Management?",
    a: "Frederick Winslow Taylor is widely known as the Father of Scientific Management because of his work on systematic work analysis, efficiency and management principles.",
  },
  {
    q: "What Are the Four Principles of Scientific Management?",
    a: "The four principles are science instead of rule of thumb, harmony instead of discord, cooperation instead of individualism, and development of each person to their greatest efficiency and prosperity.",
  },
  {
    q: "What Is the Difference Between Time Study and Motion Study?",
    a: "Time study measures the time required to perform a task under specified conditions. Motion study examines the movements involved and identifies unnecessary actions.",
  },
  {
    q: "Is Scientific Management Still Used Today?",
    a: "Yes. Its ideas continue to influence manufacturing, logistics, quality control, workflow design and process improvement. Modern organizations, however, generally combine efficiency methods with employee participation and human-centered management.",
  },
  {
    q: "Does Scientific Management Mean Making Workers Work Faster?",
    a: "No. Its original purpose was to improve the efficiency of work through systematic methods. Simply increasing speed without considering working conditions, safety and employee well-being is a misuse of the approach.",
  },
  {
    q: "What Is the Main Difference Between Scientific and Traditional Management?",
    a: "Traditional management may rely heavily on experience, established habits and individual judgment. Scientific Management uses systematic observation, analysis and standardized methods to improve how work is performed.",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-8 max-w-3xl">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-blue-700">
        {Icon && <Icon size={17} />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon size={22} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function RealityNote({ children }) {
  return (
    <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-900">
        <Lightbulb size={17} />
        Reality Check
      </div>
      <p className="text-sm leading-7 text-amber-950">{children}</p>
    </div>
  );
}

function DiagramNode({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center shadow-sm">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon size={21} />
      </div>
      <p className="text-xs font-bold text-slate-800 sm:text-sm">{title}</p>
      {description && (
        <p className="mt-1 text-[11px] leading-4 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-blue-400">
      <ArrowRight size={19} />
    </div>
  );
}

export default function ScientificManagementPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 px-5 py-10 sm:px-9 sm:py-12 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-800">
              <FlaskConical size={15} />
              MANAGEMENT CONCEPTS
            </div>

           <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
  Scientific <span className="text-blue-700">Management</span>: Making Work{" "}
  <span className="text-blue-700">More Efficient</span> Through Science
</h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
              Why do some businesses complete more work with the same
              resources while others struggle with delays, unnecessary
              movements and inconsistent results?
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Scientific Management explores how organizations study work,
              identify better methods, establish standards and improve
              productivity. Discover the thinking of Frederick Winslow Taylor
              and how these ideas still influence modern businesses.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#meaning"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800"
              >
                Understand the Concept
                <ArrowUpRight size={17} />
              </a>
              <a
                href="#examples"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
              >
                Explore Real Examples
              </a>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-100/70 backdrop-blur sm:p-6">
              <div className="mb-5 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  The Scientific Approach
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  From Work Analysis To Better Results
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <DiagramNode
                  icon={Search}
                  title="Study Work"
                  description="Observe the task"
                />
                <DiagramNode
                  icon={Timer}
                  title="Measure"
                  description="Analyze time and motion"
                />
                <DiagramNode
                  icon={Settings2}
                  title="Improve"
                  description="Find better methods"
                />
                <DiagramNode
                  icon={ClipboardCheck}
                  title="Standardize"
                  description="Set work procedures"
                />
              </div>

              <div className="my-4 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-200">
                  <Target size={29} />
                </div>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-sm font-bold text-blue-900">
                  <TrendingUp size={18} />
                  Improved Productivity
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Better processes, measurable performance and effective
                  resource utilization
                </p>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <RefreshCw size={13} />
                Continuous improvement
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND - HIDDEN ON MOBILE */}
      <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block lg:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <BookOpen size={21} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="text-sm text-slate-500">
              Navigate directly to the concepts that matter.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <a
                key={topic.href}
                href={topic.href}
                className="group flex gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/60"
              >
                <Icon
                  size={19}
                  className="mt-1 shrink-0 text-blue-700"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-800">
                    {topic.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {topic.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="meaning" className="scroll-mt-24 py-14">
        <SectionHeading
          eyebrow="01 — UNDERSTANDING THE IDEA"
          title="What Is Scientific Management?"
          description="The central idea is simple: before expecting people to work harder, first examine whether the work itself can be performed better."
          icon={FlaskConical}
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 leading-8 text-slate-700">
            <p>
              <strong>Scientific Management</strong> is a management approach
              that uses systematic observation, measurement, analysis and
              experimentation to discover efficient ways of performing work.
            </p>

            <p>
              Instead of allowing every employee to perform the same task
              using a different personal method, management studies the work
              and identifies a suitable procedure that can be taught and
              followed consistently.
            </p>

            <p>
              The approach became particularly influential during the
              Industrial Revolution, when factories needed to manage growing
              production, machinery, large workforces and operational
              complexity.
            </p>

            <p>
              Its best-known contributor, Frederick Winslow Taylor, argued
              that work should be studied systematically rather than managed
              primarily through habit and guesswork.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
            <h3 className="mb-4 font-bold text-slate-900">
              A Simple Business Situation
            </h3>

            <div className="space-y-4">
              <div className="rounded-xl bg-white p-4">
                <p className="mb-1 text-xs font-bold uppercase text-slate-400">
                  Without systematic analysis
                </p>
                <p className="text-sm leading-6 text-slate-700">
                  Workers use different methods, tools are poorly arranged,
                  delays remain unnoticed and production varies.
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-amber-700">
                  <AlertTriangle size={16} />
                  Unnecessary inefficiency
                </div>
              </div>

              <div className="rounded-xl bg-white p-4">
                <p className="mb-1 text-xs font-bold uppercase text-slate-400">
                  With systematic analysis
                </p>
                <p className="text-sm leading-6 text-slate-700">
                  Work is observed, unnecessary steps are removed, suitable
                  tools are provided and a standard method is introduced.
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-green-700">
                  <CheckCircle2 size={16} />
                  More organized operations
                </div>
              </div>
            </div>
          </div>
        </div>

        <RealityNote>
          Scientific Management does not mean that every employee should
          work like a machine. Its original concern was improving the
          organization of work. Treating employees as replaceable machines
          misses the human side of management.
        </RealityNote>
      </section>
<AdSlot />
      {/* TAYLOR */}
      <section id="taylor" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="02 — THE THINKER BEHIND THE THEORY"
          title="Frederick Winslow Taylor: The Father of Scientific Management"
          description="Taylor wanted organizations to replace informal working habits with methods developed through observation and analysis."
          icon={UserCheck}
        />

        <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white">
            <div>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <UserCheck size={30} />
              </div>
              <p className="text-sm font-medium text-blue-100">
                1856 – 1915
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                Frederick Winslow Taylor
              </h3>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                American mechanical engineer and management thinker who
                developed influential ideas about work measurement and
                industrial efficiency.
              </p>
            </div>

            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Important Publication
              </p>
              <p className="mt-2 font-semibold">
                The Principles of Scientific Management
              </p>
              <p className="mt-1 text-sm text-blue-100">Published in 1911</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-bold text-slate-900">
              What Was Taylor Trying To Solve?
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600">
              <p>
                During Taylor's industrial experience, he observed that work
                was often performed using informal methods. Employees could
                use different techniques, and managers did not always have a
                reliable understanding of how tasks should be organized.
              </p>
              <p>
                He believed that carefully studying work could reveal better
                methods and establish clearer expectations for both workers
                and management.
              </p>
              <p>
                His work included experiments involving the handling of
                materials, work methods and the relationship between output
                and incentives.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-bold text-blue-900">
                The Central Shift
              </p>
              <p className="mt-1 text-sm leading-7 text-blue-800">
                From managing through personal experience alone to managing
                through systematic study and evidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section id="principles" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="03 — THE FOUNDATION"
          title="Four Principles of Scientific Management"
          description="Taylor's approach was built around four important principles that describe how management and employees should organize work together."
          icon={Scale}
        />

        <div className="space-y-5">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={24} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-widest text-blue-600">
                      PRINCIPLE {item.number}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      <div className="rounded-xl bg-slate-50 p-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                          Practical Example
                        </p>
                        <p className="text-sm leading-6 text-slate-700">
                          {item.example}
                        </p>
                      </div>
                      <div className="rounded-xl bg-amber-50 p-4">
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
                          <Lightbulb size={15} />
                          Real-World Consideration
                        </p>
                        <p className="text-sm leading-6 text-amber-950">
                          {item.reality}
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

      {/* TECHNIQUES */}
      <section id="techniques" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="04 — PUTTING THE THEORY INTO ACTION"
          title="Techniques of Scientific Management"
          description="Principles explain what management should aim for. Techniques explain how organizations can put those ideas into practice."
          icon={Settings2}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techniques.map((item) => (
            <InfoCard
              key={item.title}
              icon={item.icon}
              title={item.title}
            >
              <p>{item.description}</p>
              <div className="mt-3 rounded-lg bg-blue-50 p-3 text-blue-900">
                <p className="text-xs font-bold uppercase tracking-wide">
                  Example
                </p>
                <p className="mt-1 text-xs leading-6">{item.example}</p>
              </div>
              <p className="mt-3 font-semibold text-blue-700">
                {item.insight}
              </p>
            </InfoCard>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-slate-900">
            An Important Distinction
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="font-bold text-blue-800">Time Study</p>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Measures the time required to complete a task under specified
                conditions.
              </p>
            </div>
            <div>
              <p className="font-bold text-blue-800">Motion Study</p>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Examines the physical movements involved and identifies
                unnecessary actions.
              </p>
            </div>
          </div>
        </div>

        <RealityNote>
          Time and motion studies are not interchangeable. A task can be
          completed quickly but still involve unnecessary or unsafe
          movements. Good process improvement considers both efficiency
          and working conditions.
        </RealityNote>
      </section>
<AdSlot />
      {/* WORKING PROCESS */}
      <section id="working" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="05 — THE PRACTICAL PROCESS"
          title="How Does Scientific Management Work?"
          description="Consider a factory where employees are taking too long to pack products. Instead of immediately demanding higher output, management investigates the process."
          icon={Workflow}
        />

        <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                n: "01",
                title: "Identify the Problem",
                icon: AlertTriangle,
                text: "Notice delays, inconsistent production or unnecessary resource use.",
              },
              {
                n: "02",
                title: "Observe the Work",
                icon: Search,
                text: "Study how employees currently perform the task.",
              },
              {
                n: "03",
                title: "Measure and Analyze",
                icon: Timer,
                text: "Examine time, movement, tools and different working methods.",
              },
              {
                n: "04",
                title: "Develop a Better Method",
                icon: Lightbulb,
                text: "Identify and test a more effective process.",
              },
              {
                n: "05",
                title: "Train and Standardize",
                icon: ClipboardCheck,
                text: "Teach the method and establish suitable working standards.",
              },
              {
                n: "06",
                title: "Monitor and Improve",
                icon: ChartNoAxesCombined,
                text: "Evaluate results and make adjustments when necessary.",
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.n}
                  className="rounded-2xl border border-blue-100 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-blue-600">
                      STEP {step.n}
                    </span>
                    <Icon size={22} className="text-blue-700" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-blue-700 p-4 text-center text-sm font-semibold text-white">
            <RefreshCw size={18} />
            Measure Results → Learn → Adjust → Improve Again
          </div>
        </div>
      </section>

      {/* REAL WORLD EXAMPLES */}
      <section id="examples" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="06 — BEYOND THEORY"
          title="Scientific Management in Real-World Business Situations"
          description="The value of this approach becomes easier to understand when we look at ordinary business operations."
          icon={Factory}
        />

        <div className="space-y-5">
          <article className="grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
            <div className="flex min-h-40 flex-col justify-center bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white">
              <Factory size={32} />
              <h3 className="mt-4 text-xl font-bold">Manufacturing</h3>
              <p className="mt-1 text-sm text-blue-100">Production line</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Business Problem
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Employees repeatedly move between machines to collect tools
                and materials, causing delays.
              </p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-700">
                Scientific Approach
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Management studies the workflow, measures unnecessary
                movement and reorganizes workstation layouts.
              </p>
              <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-900">
                <strong>Possible Result:</strong> Less unnecessary movement,
                smoother production and better use of working time.
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
            <div className="flex min-h-40 flex-col justify-center bg-gradient-to-br from-indigo-700 to-blue-600 p-6 text-white">
              <Boxes size={32} />
              <h3 className="mt-4 text-xl font-bold">E-Commerce</h3>
              <p className="mt-1 text-sm text-blue-100">Order fulfillment</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Business Problem
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Warehouse employees spend excessive time locating products
                and preparing customer orders.
              </p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-700">
                Scientific Approach
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Management studies order-picking routes, product locations
                and packing procedures. Frequently ordered items can be
                positioned strategically.
              </p>
              <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-900">
                <strong>Possible Result:</strong> More organized picking,
                fewer unnecessary movements and faster order preparation.
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
            <div className="flex min-h-40 flex-col justify-center bg-gradient-to-br from-sky-700 to-cyan-700 p-6 text-white">
              <Building2 size={32} />
              <h3 className="mt-4 text-xl font-bold">Restaurant</h3>
              <p className="mt-1 text-sm text-blue-100">Kitchen operations</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Business Problem
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                During busy hours, employees struggle to coordinate food
                preparation and orders.
              </p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-700">
                Scientific Approach
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                The restaurant studies preparation sequences, ingredient
                placement, task responsibilities and standard recipes.
              </p>
              <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-900">
                <strong>Possible Result:</strong> More predictable preparation
                and consistent customer experiences.
              </div>
            </div>
          </article>
        </div>

        <RealityNote>
          These are illustrative applications of Taylor's ideas, not claims
          that every company named or every modern business operation follows
          his original system. Modern process improvement uses many
          management approaches that developed after Taylor.
        </RealityNote>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="07 — BUSINESS IMPACT"
          title="Advantages of Scientific Management"
          description="When implemented responsibly, systematic work analysis can improve how an organization uses its people, time and resources."
          icon={TrendingUp}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <InfoCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </InfoCard>
          ))}
        </div>
      </section>
<AdSlot />
      {/* LIMITATIONS */}
      <section id="limitations" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="08 — THE OTHER SIDE"
          title="Limitations of Scientific Management"
          description="A process can be efficient on paper but still create problems for the people expected to follow it."
          icon={AlertTriangle}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {limitations.map((item) => (
            <InfoCard
              key={item.title}
              icon={item.icon}
              title={item.title}
            >
              {item.text}
            </InfoCard>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-1 shrink-0 text-amber-700" size={23} />
            <div>
              <h3 className="font-bold text-amber-950">
                The Productivity Trap
              </h3>
              <p className="mt-2 text-sm leading-7 text-amber-950">
                Imagine a factory that increases its production target every
                month but never improves equipment, training or working
                conditions. Output pressure may rise, but employee fatigue,
                mistakes and turnover can eventually damage the business.
              </p>
              <p className="mt-3 text-sm font-semibold leading-7 text-amber-950">
                Real efficiency means improving the system, not simply
                demanding more from people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MODERN APPLICATION */}
      <section id="modern" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="09 — THE MODERN PERSPECTIVE"
          title="Is Scientific Management Relevant Today?"
          description="Taylor's original environment was industrial manufacturing, but the underlying interest in studying and improving work remains relevant."
          icon={Brain}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Cog className="text-blue-700" size={21} />
              Ideas That Continue
            </h3>
            <ul className="mt-5 space-y-4">
              {[
                "Measuring operational performance",
                "Standardizing repeatable processes",
                "Reducing unnecessary work and delays",
                "Training employees for specific tasks",
                "Using data to improve productivity",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Brain className="text-indigo-700" size={21} />
              What Modern Management Adds
            </h3>
            <ul className="mt-5 space-y-4">
              {[
                "Employee participation in decisions",
                "Workplace safety and well-being",
                "Creativity and problem-solving",
                "Flexible working arrangements",
                "Technology and automation",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            The Modern Interpretation
          </p>
          <h3 className="mt-3 text-xl font-bold sm:text-2xl">
            Efficiency Should Work For People, Not Against Them
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-blue-100">
            Modern organizations can retain the value of measurement,
            standardization and process improvement while giving employees
            greater responsibility, flexibility and opportunities to
            contribute ideas.
          </p>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="10 — CLEARING THE CONFUSION"
          title="Scientific Management vs Traditional Management"
          description="The main difference is how work methods and decisions are developed."
          icon={Scale}
        />

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[580px] text-left text-sm">
            <thead className="bg-blue-50 text-slate-900">
              <tr>
                <th className="p-4 font-bold">Area</th>
                <th className="p-4 font-bold">Traditional Approach</th>
                <th className="p-4 font-bold">Scientific Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {[
                ["Work methods", "Often based on established habits", "Studied and tested systematically"],
                ["Decision-making", "May depend heavily on experience", "Uses observation and analysis"],
                ["Performance", "May lack clearly measured standards", "Uses defined performance standards"],
                ["Training", "Can be informal", "Planned and method-oriented"],
                ["Improvement", "May be gradual or experience-driven", "Uses systematic investigation"],
                ["Consistency", "Can vary between workers", "Aims for standardized procedures"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={`p-4 leading-6 ${
                        index === 0
                          ? "font-semibold text-slate-800"
                          : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-6 text-slate-500">
          Note: This is a simplified comparison. Traditional management
          practices are diverse and do not always lack measurement or
          systematic methods.
        </p>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-24 border-t border-slate-100 py-14">
        <SectionHeading
          eyebrow="11 — COMMON QUESTIONS"
          title="Frequently Asked Questions About Scientific Management"
          description="Important concepts explained in straightforward language."
          icon={CircleHelp}
        />

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details
              key={item.q}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition open:border-blue-200 open:bg-blue-50/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                <span className="flex items-start gap-3">
                  <span className="text-sm font-bold text-blue-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </span>
                <span className="text-xl text-blue-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-slate-200 pt-4 pl-8 text-sm leading-7 text-slate-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="border-t border-slate-100 py-14">
        <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Award size={25} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-blue-700">
            The Bigger Picture
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
            Better Work Begins With Understanding The Work
          </h2>

          <div className="mt-5 max-w-3xl space-y-4 text-sm leading-7 text-slate-700">
            <p>
              Scientific Management introduced an important shift in
              management thinking: productivity should not depend only on
              individual effort, traditional habits or managerial
              assumptions. Work itself should be examined and improved.
            </p>
            <p>
              Frederick Winslow Taylor's principles and techniques helped
              establish the foundations of systematic work measurement,
              standardization and industrial efficiency.
            </p>
            <p>
              However, efficiency is not the same as maximum output at any
              cost. Sustainable organizational performance also requires
              capable employees, fair working conditions, safety, cooperation
              and continuous learning.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#meaning"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Review the Concept
              <ArrowRight size={17} />
            </a>
            <span className="text-xs font-medium text-slate-500">
              Knowledge, organized.
            </span>
          </div>
        </div>
      </section>

    </main>
  );
}
