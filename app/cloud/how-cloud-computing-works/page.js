
import Link from "next/link";
import {
  Cloud,
  Smartphone,
  Globe,
  Server,
  Database,
  ShieldCheck,
  Image as ImageIcon,
  Heart,
  MessageCircle,
  Bell,
  ArrowDown,
  ArrowRight,
  User,
  Users,
  HardDrive,
  Network,
  Search,
  Layers,
  CheckCircle2,
  Zap,
  RefreshCw,
  Activity,
  Monitor,
  Camera,
  Send,
  LockKeyhole,
} from "lucide-react";

export const metadata = {
  title:
    "How Does Cloud Computing Work? Process, Examples and Architecture | PriceTag HUB",
  description:
    "Learn how cloud computing works through a real social media example. Follow how user requests travel through the internet to cloud servers, applications, databases and storage before results return to your device.",
};

const learningGuide = [
  {
    title: "The Basic Working Process",
    href: "#basic-process",
    description: "Understand the journey of a cloud request.",
  },
  {
    title: "What Happens When You Upload A Photo",
    href: "#photo-upload",
    description: "Follow a familiar social media action.",
  },
  {
    title: "The Systems Working Behind The Scenes",
    href: "#cloud-systems",
    description: "Understand servers, databases and storage.",
  },
  {
    title: "How A Response Reaches Your Device",
    href: "#response-process",
    description: "See how the result comes back.",
  },
  {
    title: "What Happens When Many People Connect",
    href: "#many-users",
    description: "Understand how cloud services handle demand.",
  },
  {
    title: "A Practical Social Media Scenario",
    href: "#visualization",
    description: "Put the complete process together.",
  },
];

const requestSteps = [
  {
    number: "01",
    title: "You Perform An Action",
    description:
      "You open a social media app, upload a photo, like a post or send a message. Your phone prepares a request containing the information needed for that action.",
    icon: Smartphone,
    color: "blue",
  },
  {
    number: "02",
    title: "The Request Travels Through The Internet",
    description:
      "Your device sends the request over a network connection to the online service. The service's domain name is resolved to help your device reach the appropriate infrastructure.",
    icon: Globe,
    color: "violet",
  },
  {
    number: "03",
    title: "Cloud Infrastructure Receives It",
    description:
      "The request reaches the service's cloud environment. Depending on the system, network services may route it through security controls, load balancers and application servers.",
    icon: Cloud,
    color: "cyan",
  },
  {
    number: "04",
    title: "The Application Processes It",
    description:
      "Application software checks what you are asking to do, applies the required rules and communicates with databases or storage when necessary.",
    icon: Server,
    color: "indigo",
  },
  {
    number: "05",
    title: "The Result Is Sent Back",
    description:
      "The service returns the relevant result to your device. Your app then displays the updated post, feed, message or other information.",
    icon: Send,
    color: "emerald",
  },
];

const cloudSystems = [
  {
    icon: Server,
    title: "Application Servers",
    description:
      "Run the website or application logic. They decide what should happen when a user uploads a photo, likes a post or requests a feed.",
    color: "blue",
  },
  {
    icon: Database,
    title: "Databases",
    description:
      "Keep structured information such as user accounts, post details, relationships, comments and other records.",
    color: "violet",
  },
  {
    icon: HardDrive,
    title: "Cloud Storage",
    description:
      "Stores files such as uploaded photos and videos. Large media files are often stored separately from the database records describing them.",
    color: "cyan",
  },
  {
    icon: Network,
    title: "Networking And Load Balancing",
    description:
      "Help direct incoming requests to suitable systems and distribute work when many users access the service.",
    color: "emerald",
  },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-28">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}

      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function HeroDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/30 blur-3xl" />

      <div className="relative rounded-3xl border border-white/80 bg-white/80 p-5 shadow-xl shadow-blue-900/10 backdrop-blur sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Behind Every Click
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              How A Request Travels
            </p>
          </div>
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Activity size={24} />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex w-36 items-center gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-3">
            <div className="rounded-xl bg-white p-2 text-blue-700">
              <Smartphone size={23} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Your Phone</p>
              <p className="text-[10px] text-slate-500">User Request</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center py-2">
          <div className="h-5 w-px bg-blue-300" />
          <div className="flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2">
            <Globe size={15} className="text-violet-700" />
            <span className="text-xs font-bold text-violet-800">
              Internet
            </span>
          </div>
          <div className="h-5 w-px bg-blue-300" />
          <ArrowDown size={17} className="text-blue-500" />
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Cloud size={23} className="text-blue-700" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                Cloud Infrastructure
              </p>
              <p className="text-[10px] text-slate-500">
                Remote Systems
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <Network className="mx-auto text-emerald-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Routing
              </p>
            </div>
            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <Server className="mx-auto text-indigo-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Processing
              </p>
            </div>
            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <Database className="mx-auto text-violet-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Data
              </p>
            </div>
          </div>
        </div>

        <div className="my-3 flex items-center justify-center gap-2">
          <ArrowDown size={17} className="text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700">
            Response Returns
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <CheckCircle2 size={19} className="text-emerald-700" />
          <p className="text-xs font-bold text-emerald-900">
            Result Appears On Your Device
          </p>
        </div>

        <p className="mt-4 text-center text-[11px] leading-5 text-slate-500">
          A simplified view of how an online service handles a request.
        </p>
      </div>
    </div>
  );
}

function StepCard({ step }) {
  const Icon = step.icon;

  const colors = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    cyan: "bg-cyan-100 text-cyan-700",
    indigo: "bg-indigo-100 text-indigo-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:gap-5 sm:p-5">
      <div className="flex shrink-0 flex-col items-center gap-2">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[step.color]}`}
        >
          <Icon size={23} />
        </div>
        <span className="text-[10px] font-bold tracking-wider text-slate-400">
          {step.number}
        </span>
      </div>

      <div className="min-w-0 pt-1">
        <h3 className="font-bold text-slate-900">{step.title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          {step.description}
        </p>
      </div>
    </div>
  );
}

function SystemCard({ item }) {
  const Icon = item.icon;

  const colors = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    cyan: "bg-cyan-50 text-cyan-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[item.color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="font-bold text-slate-900">{item.title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        {item.description}
      </p>
    </div>
  );
}

export default function HowCloudComputingWorksPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
              <Cloud size={15} />
              Cloud Computing Fundamentals
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
              How Does{" "}
              <span className="text-blue-600">Cloud Computing Work?</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              You upload a photo, like someone's post or send a message.
              Within moments, the action is processed and the result
              appears on your screen. But what happens between your tap
              and that result? Let's follow the journey through a real
              social networking service.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#basic-process"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Follow The Process
                <ArrowRight size={16} />
              </a>

              <a
                href="#photo-upload"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-white"
              >
                See A Real Example
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Step-By-Step Explanation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Social Media Example
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Practical Diagrams
              </span>
            </div>
          </div>

          <div className="relative">
            <HeroDiagram />
          </div>
        </div>
      </section>

      {/* What You Will Understand - below hero, not a sidebar */}
      <section className="hidden border-b border-slate-200 bg-white lg:block">
        <div className="mx-auto max-w-6xl px-8 py-7">
          <div className="flex items-start gap-5">
            <div className="w-52 shrink-0">
              <div className="flex items-center gap-2">
                <Layers size={19} className="text-blue-600" />
                <h2 className="font-bold text-slate-900">
                  What You Will Understand
                </h2>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Jump to any part of the explanation.
              </p>
            </div>

            <nav className="grid flex-1 grid-cols-3 gap-2">
              {learningGuide.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-bold text-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <article className="min-w-0 space-y-16">
          {/* Basic process */}
          <section>
            <SectionHeading
              id="basic-process"
              eyebrow="Start With A Single Request"
              title="The Basic Working Process Of Cloud Computing"
              description="Cloud computing is not one computer sitting somewhere and doing everything. A cloud service usually involves multiple connected systems that handle different parts of a request."
            />

            <div className="mb-7 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
              <p className="text-lg font-bold leading-8 text-slate-950 sm:text-xl">
                Your device sends a request. Remote computing systems
                process it. The service sends a response back to your device.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                That is the central idea. The actual systems involved
                depend on what you are doing and how the service has been
                designed.
              </p>
            </div>

            <div className="space-y-4">
              {requestSteps.map((step) => (
                <StepCard key={step.number} step={step} />
              ))}
            </div>
          </section>

          {/* Social media photo upload */}
          <section>
            <SectionHeading
              id="photo-upload"
              eyebrow="A Familiar Digital Activity"
              title="What Happens When You Upload A Photo To A Social Website?"
              description="Imagine opening a social networking app and sharing a photograph with your friends. Your phone is only the starting point. Several remote systems may participate in completing the action."
            />

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-violet-50 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                    <Camera size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Example: Sharing A Photograph
                    </p>
                    <h3 className="mt-1 font-bold text-slate-900">
                      From Your Phone To Your Friends
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-0 p-5 sm:p-7">
                <div className="flex gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <ImageIcon size={22} />
                    </div>
                    <div className="my-2 h-full min-h-8 w-px bg-blue-200" />
                  </div>
                  <div className="pb-7">
                    <h3 className="font-bold text-slate-900">
                      1. You Select A Photograph
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      You choose an image from your phone and press the
                      upload or share button. The app prepares the file
                      and the information associated with your post.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Globe size={22} />
                    </div>
                    <div className="my-2 h-full min-h-8 w-px bg-violet-200" />
                  </div>
                  <div className="pb-7">
                    <h3 className="font-bold text-slate-900">
                      2. Your Phone Sends The Upload
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      The app communicates with the website's servers
                      through the internet. The image data is transferred
                      to the service, often using a secure connection.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                      <Server size={22} />
                    </div>
                    <div className="my-2 h-full min-h-8 w-px bg-indigo-200" />
                  </div>
                  <div className="pb-7">
                    <h3 className="font-bold text-slate-900">
                      3. The Application Handles The Post
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Application servers check the request, apply the
                      website's rules and coordinate the work needed to
                      publish the post. The service may also check your
                      account permissions and other conditions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                      <Database size={22} />
                    </div>
                    <div className="my-2 h-full min-h-8 w-px bg-cyan-200" />
                  </div>
                  <div className="pb-7">
                    <h3 className="font-bold text-slate-900">
                      4. The Image And Post Details Are Stored
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      The image may be saved in cloud object storage,
                      while details such as the post owner, caption,
                      timestamp and image location are recorded in a
                      database. These are different jobs performed by
                      different storage systems.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Users size={22} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      5. Your Friends Can See The Post
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      When another user opens their feed, the service
                      retrieves the relevant post information and image.
                      The app displays it on their device, subject to
                      privacy settings and feed selection.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex items-start gap-3">
                <Zap className="mt-0.5 shrink-0 text-blue-700" size={21} />
                <p className="text-sm leading-7 text-slate-700">
                  <strong className="font-bold text-slate-900">
                    Notice The Difference:
                  </strong>{" "}
                  Your phone does not need to store every user's photograph
                  or run the entire social website. It communicates with
                  remote systems that handle those responsibilities.
                </p>
              </div>
            </div>
          </section>

          {/* Cloud systems */}
          <section>
            <SectionHeading
              id="cloud-systems"
              eyebrow="Different Systems, Different Jobs"
              title="What Works Behind The Scenes?"
              description="A social website does not normally use one single server for every responsibility. Its cloud environment can contain several types of resources, each performing a particular job."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {cloudSystems.map((item) => (
                <SystemCard key={item.title} item={item} />
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Layers className="mt-0.5 shrink-0 text-violet-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Why Are These Systems Separate?
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    A photograph is a large file, while a post's caption,
                    owner and timestamp are structured information.
                    Storing and managing them separately can make the
                    application easier to scale, maintain and operate.
                    The application connects these resources when it
                    needs to display the complete post.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Response */}
          <section>
            <SectionHeading
              id="response-process"
              eyebrow="The Journey Back"
              title="How Does The Result Reach Your Device?"
              description="After the cloud service has handled a request, it must deliver the information your app needs. The response is not necessarily the entire website or every file stored by the service."
            />

            <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-5 sm:p-7">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-center shadow-sm">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Database size={23} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    Data Retrieved
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    The application obtains the required post information
                    and media location.
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-white p-4 text-center shadow-sm">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Network size={23} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    Response Delivered
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    The service sends the necessary data and content
                    through the network.
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-100 bg-white p-4 text-center shadow-sm">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Smartphone size={23} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    App Displays It
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    Your device uses the received information to display
                    the post or update the screen.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-200 bg-white/80 p-4">
                <p className="text-sm leading-7 text-slate-700">
                  <strong className="font-bold text-slate-900">
                    An Everyday Example:
                  </strong>{" "}
                  When you scroll through a social media feed, the app
                  may request more posts as you move down the screen.
                  It does not necessarily download every post on the
                  platform at once.
                </p>
              </div>
            </div>
          </section>

          {/* Many users */}
          <section>
            <SectionHeading
              id="many-users"
              eyebrow="When A Service Becomes Popular"
              title="What Happens When Thousands Of People Connect?"
              description="A social website may receive requests from many users at the same time. The infrastructure must be designed to handle that demand without depending on one machine to do all the work."
            />

            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="mb-6 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800">
                  <Users size={16} />
                  Many Users At The Same Time
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { icon: Smartphone, label: "User A" },
                  { icon: Monitor, label: "User B" },
                  { icon: Smartphone, label: "User C" },
                ].map((user) => {
                  const Icon = user.icon;
                  return (
                    <div
                      key={user.label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center"
                    >
                      <Icon className="mx-auto text-blue-700" size={24} />
                      <p className="mt-2 text-xs font-bold text-slate-700">
                        {user.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col items-center py-4">
                <div className="h-5 w-px bg-blue-300" />
                <ArrowDown size={18} className="text-blue-500" />
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-5 py-3">
                  <Network size={21} className="text-violet-700" />
                  <span className="text-sm font-bold text-violet-900">
                    Load Balancer
                  </span>
                </div>
                <p className="mt-2 text-center text-xs text-slate-500">
                  Distributes incoming requests across available systems
                </p>
                <div className="h-6 w-px bg-blue-300" />
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {["Server 1", "Server 2", "Server 3"].map((server, index) => (
                  <div
                    key={server}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center"
                  >
                    <Server className="mx-auto text-emerald-700" size={24} />
                    <p className="mt-2 text-xs font-bold text-emerald-900">
                      {server}
                    </p>
                    <p className="mt-1 text-[10px] text-emerald-700">
                      Handles Requests
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <p className="text-sm leading-7 text-slate-700">
                  <strong className="font-bold text-slate-900">
                    The Practical Meaning:
                  </strong>{" "}
                  Cloud platforms can provide additional computing
                  resources and distribute workloads across multiple
                  systems. This helps services respond to changing demand.
                  The exact design depends on the application's architecture.
                </p>
              </div>
            </div>
          </section>

          {/* Reality */}
          <section>
            <SectionHeading
              id="reality"
              eyebrow="What Actually Happens"
              title="The Reality Behind Cloud Computing"
              description="The simplified diagrams explain the idea, but real cloud systems have practical limitations and additional layers of work."
            />

            <div className="space-y-4">
              <div className="flex gap-4 rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                <Globe className="mt-0.5 shrink-0 text-blue-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    The Internet Is The Connection, Not The Cloud Itself
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    The internet allows your device to communicate with
                    remote infrastructure. The cloud consists of the
                    computing, storage, networking and software resources
                    provided through that infrastructure.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
                <Activity className="mt-0.5 shrink-0 text-amber-700" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Not Every Action Needs Every Cloud Component
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Opening a cached page, loading a new photograph and
                    submitting a comment can follow different paths.
                    Some content may be delivered through a content
                    delivery network, while other requests need application
                    servers and databases.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
                <LockKeyhole
                  className="mt-0.5 shrink-0 text-violet-700"
                  size={22}
                />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Security Is Required At Multiple Stages
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Services need to protect connections, verify users,
                    control permissions and protect stored information.
                    Using a cloud provider does not automatically make
                    every application or account secure.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
                <RefreshCw
                  className="mt-0.5 shrink-0 text-rose-700"
                  size={22}
                />
                <div>
                  <h3 className="font-bold text-slate-900">
                    A Cloud Service Can Still Fail
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Internet problems, server failures, software bugs,
                    overloaded systems and configuration errors can
                    interrupt a service. Cloud infrastructure can be
                    designed for resilience, but uninterrupted availability
                    is never guaranteed.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Related topics */}
          <section>
            <SectionHeading
              eyebrow="Continue Exploring"
              title="Related Cloud Computing Concepts"
              description="Now that you understand how requests move through cloud systems, explore the technologies and services that make those systems possible."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: "What Is Cloud Computing?",
                  description: "Understand the main concept and its purpose.",
                  href: "/cloud/what-is-cloud-computing",
                },
                {
                  title: "Cloud Infrastructure",
                  description: "Explore the resources behind cloud services.",
                  href: "/cloud/cloud-infrastructure",
                },
                {
                  title: "Cloud Architecture",
                  description: "Understand how cloud components are organized.",
                  href: "/cloud/cloud-architecture",
                },
                {
                  title: "Cloud Network Architecture",
                  description: "Explore how cloud systems communicate.",
                  href: "/cloud/cloud-network-architecture",
                },
                {
                  title: "Cloud Storage",
                  description: "Learn how remote systems store files and data.",
                  href: "/cloud/cloud-storage",
                },
                {
                  title: "Cloud Computing Security",
                  description: "Understand protection and security responsibilities.",
                  href: "/cloud/cloud-computing-security",
                },
              ].map((topic) => (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-slate-500">
                      {topic.description}
                    </p>
                  </div>
                  <ArrowRight
                    size={17}
                    className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* Final visualization */}
          <section id="visualization" className="scroll-mt-28">
            <SectionHeading
              eyebrow="Put The Process Together"
              title="Imagine You Share A Photo With Your Friends"
              description="You are using a social networking website. You select a photograph, write a caption and press Share. Here is the complete journey in one view."
            />

            <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white shadow-xl shadow-blue-950/10 sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                    A Real-Life Situation
                  </p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    You Press The Share Button
                  </h3>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                  <Send size={26} className="text-cyan-300" />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-400/20 p-3 text-blue-200">
                    <User size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Your Social Profile</p>
                    <p className="text-xs text-blue-100/70">
                      Sharing a new photograph
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/20 text-violet-200">
                      <ImageIcon size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">A New Photo</p>
                      <p className="text-xs text-blue-100/70">
                        "A great day with friends!"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center py-3">
                <ArrowDown size={19} className="text-cyan-300" />
                <span className="mt-1 text-xs font-bold text-cyan-200">
                  Request Travels Through The Internet
                </span>
              </div>

              <div className="rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4">
                <div className="flex items-center gap-2">
                  <Cloud size={23} className="text-cyan-200" />
                  <p className="text-sm font-bold">Cloud Systems Do Their Work</p>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                    <Server size={21} className="text-blue-200" />
                    <p className="mt-2 text-xs font-bold">Application</p>
                    <p className="mt-1 text-[11px] leading-5 text-blue-100/70">
                      Handles the post request.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                    <HardDrive size={21} className="text-violet-200" />
                    <p className="mt-2 text-xs font-bold">Storage</p>
                    <p className="mt-1 text-[11px] leading-5 text-blue-100/70">
                      Keeps the photograph.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                    <Database size={21} className="text-emerald-200" />
                    <p className="mt-2 text-xs font-bold">Database</p>
                    <p className="mt-1 text-[11px] leading-5 text-blue-100/70">
                      Keeps post information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center py-3">
                <ArrowDown size={19} className="text-emerald-300" />
                <span className="mt-1 text-xs font-bold text-emerald-200">
                  Response Returns To The App
                </span>
              </div>

              <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-300/20 p-3 text-emerald-200">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-emerald-100">
                      Your Post Is Published
                    </p>
                    <p className="mt-1 text-xs leading-5 text-emerald-100/70">
                      Your app shows the result. Other users can see it
                      according to the post's visibility settings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-blue-100/80">
                  <span className="rounded-full bg-white/10 px-3 py-2">
                    Your Device
                  </span>
                  <ArrowRight size={14} />
                  <span className="rounded-full bg-white/10 px-3 py-2">
                    Internet
                  </span>
                  <ArrowRight size={14} />
                  <span className="rounded-full bg-white/10 px-3 py-2">
                    Cloud
                  </span>
                  <ArrowRight size={14} />
                  <span className="rounded-full bg-emerald-400/20 px-3 py-2 text-emerald-200">
                    Result
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Closing */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">
              The Main Idea To Remember
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              Cloud computing works by connecting your device to remote
              computing resources through a network. Your request is
              handled by the appropriate application and infrastructure,
              information is retrieved or stored when needed, and the
              result is delivered back to your device.
            </p>

            <Link
              href="/cloud/cloud-infrastructure"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
            >
              Explore Cloud Infrastructure
              <ArrowRight size={16} />
            </Link>
          </section>
        </article>
      </div>
    </main>
  );
}
