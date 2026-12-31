
import Link from "next/link";
import {
  Youtube,
  Facebook,
  Video,
  MessageCircle,
  ThumbsUp,
  UserPlus,
  Users,
  CalendarCheck,
  Clock,
  ClipboardList,
  Cloud,
  Smartphone,
  Monitor,
  Wifi,
  Upload,
  Play,
  CheckCircle2,
  ArrowRight,
  Database,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  FileText,
  Bell,
  Building2,
  Laptop,
  Globe,
  UserCheck,
  CalendarDays,
  Download,
  Share2,
  Eye,
  HardDrive,
} from "lucide-react";

export const metadata = {
  title: "Cloud Computing Examples: YouTube, Facebook & HRMS Explained | PriceTag HUB",
  description:
    "Understand cloud computing through real-world examples like watching YouTube, uploading videos, Facebook interactions, online file access and employee HRMS attendance and leave management.",
};

const learningLinks = [
  {
    title: "What Is Cloud Computing?",
    href: "/cloud-computing/",
    description: "Understand the basic concept.",
  },
  {
    title: "How Cloud Computing Works",
    href: "/how-cloud-computing-works/",
    description: "Understand how online services respond to users.",
  },
  {
    title: "Types Of Cloud Computing",
    href: "/types-of-cloud-computing/",
    description: "Explore the different cloud environments.",
  },
  {
    title: "Cloud Computing Services",
    href: "/cloud-computing-services/",
    description: "Understand the services businesses use.",
  },
  {
    title: "IaaS Vs PaaS Vs SaaS",
    href: "/iaas-vs-paas-vs-saas/",
    description: "Compare the three service models.",
  },
];

const examples = [
  {
    number: "01",
    title: "Watching Videos On YouTube",
    icon: Youtube,
    color: "red",
    situation:
      "You open YouTube on your phone, search for a video and press Play.",
    explanation:
      "The video is made available to your device through YouTube's online service. You can watch it without keeping the entire video collection stored on your phone.",
    actions: [
      "Search for a video.",
      "Press Play.",
      "Watch the video over the internet.",
    ],
    reality:
      "You are using an online service to access content whenever you need it. Your phone is the viewing device; it does not need to contain every video you watch.",
  },
  {
    number: "02",
    title: "Uploading A YouTube Short",
    icon: Upload,
    color: "purple",
    situation:
      "You record a short video, select it in YouTube and upload it to your channel.",
    explanation:
      "After uploading, YouTube processes and makes the video available through its service. Later, viewers can access it from their own devices.",
    actions: [
      "Select a recorded video.",
      "Upload and publish it.",
      "Viewers watch it from their devices.",
    ],
    reality:
      "The video does not have to remain on your phone for other people to watch it after publication. Your local copy and the online published version are separate things.",
  },
  {
    number: "03",
    title: "Commenting, Liking And Subscribing",
    icon: MessageCircle,
    color: "blue",
    situation:
      "You watch a YouTube video, write a comment, press Like and subscribe to the channel.",
    explanation:
      "These actions are handled through YouTube's online service. When you return later, your account can show your subscriptions and previous interactions.",
    actions: [
      "Write a comment.",
      "Press Like.",
      "Subscribe to a channel.",
    ],
    reality:
      "Your interaction is not limited to the screen where you performed it. Account-based activities can remain available when you sign in on another supported device.",
  },
  {
    number: "04",
    title: "Using Facebook",
    icon: Facebook,
    color: "indigo",
    situation:
      "You open Facebook, scroll through posts, upload a photograph, react to a post or send a message.",
    explanation:
      "Facebook provides these activities through an online platform. Other users can access shared content and interact with it through their own accounts and devices.",
    actions: [
      "View posts and updates.",
      "Upload a photograph.",
      "React, comment or share.",
    ],
    reality:
      "You do not need to manually send your post to every person's phone. The platform makes eligible content available to the intended audience through its service.",
  },
  {
    number: "05",
    title: "Employee Attendance Through HRMS",
    icon: CalendarCheck,
    color: "emerald",
    situation:
      "An employee opens the company's HRMS application and marks attendance, applies for leave, requests a short leave or submits an On Duty (OD) request.",
    explanation:
      "The employee and authorized HR staff can use the online HRMS service to access attendance and leave-related information. The application provides a common place to submit and review requests.",
    actions: [
      "Mark daily attendance.",
      "Apply for leave or short leave.",
      "Submit an OD request.",
    ],
    reality:
      "An employee may submit a request from one location while an authorized manager reviews it from another. The service helps keep the work process connected without requiring both people to use the same computer.",
  },
  {
    number: "06",
    title: "Accessing Files Online",
    icon: FileText,
    color: "amber",
    situation:
      "You save a document in an online storage service at the office and open it later from your laptop or phone.",
    explanation:
      "The online service makes the file available to your signed-in devices, subject to its access and sharing settings.",
    actions: [
      "Save a document online.",
      "Sign in on another device.",
      "Open or download the document.",
    ],
    reality:
      "You do not always need to carry a USB drive or email the same document to yourself. Online access can make the same file available across devices.",
  },
];

const colorStyles = {
  red: {
    icon: "bg-red-100 text-red-600",
    border: "border-red-100",
    number: "text-red-600",
  },
  purple: {
    icon: "bg-purple-100 text-purple-600",
    border: "border-purple-100",
    number: "text-purple-600",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600",
    border: "border-blue-100",
    number: "text-blue-600",
  },
  indigo: {
    icon: "bg-indigo-100 text-indigo-600",
    border: "border-indigo-100",
    number: "text-indigo-600",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-600",
    border: "border-emerald-100",
    number: "text-emerald-600",
  },
  amber: {
    icon: "bg-amber-100 text-amber-600",
    border: "border-amber-100",
    number: "text-amber-600",
  },
};

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {children}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function ExampleCard({ example }) {
  const Icon = example.icon;
  const styles = colorStyles[example.color];

  return (
    <article
      id={`example-${example.number}`}
      className={`scroll-mt-24 rounded-2xl border ${styles.border} bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-7`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
        >
          <Icon size={25} strokeWidth={2} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className={`text-sm font-bold ${styles.number}`}>
              EXAMPLE {example.number}
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-950">
            {example.title}
          </h3>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <p className="mb-1 text-sm font-bold text-slate-800">
            The Everyday Situation
          </p>
          <p className="text-base leading-7 text-slate-600">
            {example.situation}
          </p>
        </div>

        <div>
          <p className="mb-1 text-sm font-bold text-slate-800">
            Where Cloud Computing Fits
          </p>
          <p className="text-base leading-7 text-slate-600">
            {example.explanation}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="mb-3 text-sm font-bold text-slate-800">
            What You Actually Do
          </p>
          <div className="space-y-2">
            {example.actions.map((action) => (
              <div key={action} className="flex items-start gap-2">
                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-blue-600"
                />
                <p className="text-sm leading-6 text-slate-700">{action}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <p className="mb-1 text-sm font-bold text-blue-800">
            Real-World Understanding
          </p>
          <p className="text-sm leading-6 text-slate-700">
            {example.reality}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CloudComputingExamplesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:p-9 lg:p-11">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-9 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
                <Cloud size={16} />
                Everyday Technology Explained
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Cloud Computing{" "}
                <span className="text-blue-700">Examples</span>
                <span className="block text-slate-950">
                  In Everyday Life
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                You watch videos, upload photos, use social media and mark
                office attendance through apps. Many of these everyday
                activities rely on cloud computing. Let's understand the idea
                through situations you already know.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-sm">
                  Real-world examples
                </span>
                <span className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-sm">
                  Beginner friendly
                </span>
                <span className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-sm">
                  Everyday applications
                </span>
              </div>
            </div>

            {/* HERO ICON DIAGRAM */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-lg backdrop-blur-sm sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Your Digital Activities
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Connected through online services
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
                    <Cloud size={24} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-red-50 p-4 text-center">
                    <Youtube
                      size={27}
                      className="mx-auto text-red-600"
                    />
                    <p className="mt-2 text-sm font-bold text-slate-800">
                      YouTube
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Videos</p>
                  </div>
                  <div className="rounded-2xl bg-indigo-50 p-4 text-center">
                    <Facebook
                      size={27}
                      className="mx-auto text-indigo-600"
                    />
                    <p className="mt-2 text-sm font-bold text-slate-800">
                      Facebook
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Social posts</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 p-4 text-center">
                    <CalendarCheck
                      size={27}
                      className="mx-auto text-emerald-600"
                    />
                    <p className="mt-2 text-sm font-bold text-slate-800">
                      HRMS
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Attendance</p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-4 text-center">
                    <FileText
                      size={27}
                      className="mx-auto text-amber-600"
                    />
                    <p className="mt-2 text-sm font-bold text-slate-800">
                      Online Files
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Documents</p>
                  </div>
                </div>

                <div className="my-4 flex justify-center">
                  <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                    <Globe size={17} />
                    Online Services
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2">
                    <Smartphone size={19} className="text-slate-600" />
                    <span className="text-xs font-bold text-slate-700">
                      Phone
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2">
                    <Laptop size={19} className="text-slate-600" />
                    <span className="text-xs font-bold text-slate-700">
                      Laptop
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">
                Illustrative view of everyday cloud-based activities
              </p>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND - DESKTOP ONLY */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-4">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Your Learning Guide
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              What You Will Understand
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Use these links to jump directly to the part you want to explore.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {[
              ["YouTube Video Watching", "#example-01"],
              ["Uploading A YouTube Short", "#example-02"],
              ["Likes, Comments And Subscriptions", "#example-03"],
              ["Facebook Activities", "#example-04"],
              ["Employee Attendance Through HRMS", "#example-05"],
              ["Accessing Files Online", "#example-06"],
              ["What These Examples Have In Common", "#common-idea"],
              ["What Cloud Computing Does Not Mean", "#reality-check"],
              ["A Practical Everyday Scenario", "#visualization"],
            ].map(([title, href]) => (
              <a
                key={href}
                href={href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <span>{title}</span>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-slate-400 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mt-12">
          <SectionHeading eyebrow="Start With Familiar Activities">
            What Are Real-World Examples Of Cloud Computing?
          </SectionHeading>

          <div className="max-w-4xl space-y-4 text-base leading-8 text-slate-600">
            <p>
              Think about the last time you watched a YouTube video, uploaded a
              photograph to Facebook or checked your attendance through an
              office application. You used a digital service without needing
              to manage the technology behind it.
            </p>
            <p>
              Cloud computing is one of the technologies that makes many such
              online services possible. It allows users and organizations to
              access computing resources and digital services over a network,
              instead of depending only on resources available on their own
              devices.
            </p>
            <p>
              The easiest way to understand it is to look at what people
              actually do with these services.
            </p>
          </div>
        </section>

        {/* EXAMPLES */}
        <section className="mt-14">
          <SectionHeading
            eyebrow="Everyday Examples"
            description="These examples focus on familiar user activities. You do not need to understand the service provider's internal systems to recognize where cloud computing fits."
          >
            6 Common Examples Of Cloud Computing
          </SectionHeading>

          <div className="grid gap-5">
            {examples.map((example) => (
              <ExampleCard key={example.number} example={example} />
            ))}
          </div>
        </section>

        {/* COMMON IDEA DIAGRAM */}
        <section id="common-idea" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="Connect The Examples"
            description="Different applications may serve different purposes, but the user experience has a common pattern."
          >
            What Do These Cloud Computing Examples Have In Common?
          </SectionHeading>

          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Smartphone size={29} />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  1. You Take An Action
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Watch, upload, comment, share or submit a request.
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <Cloud size={29} />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  2. An Online Service Responds
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The service makes the requested content or function
                  available.
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Monitor size={29} />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  3. You Get The Result
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Watch the video, see the post or check the submitted
                  information.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-blue-700">
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Your Device
              </span>
              <ArrowRight size={17} />
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Online Service
              </span>
              <ArrowRight size={17} />
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Your Result
              </span>
            </div>

            <p className="mt-5 text-center text-xs leading-5 text-slate-500">
              Simplified conceptual illustration. Actual services can involve
              additional steps and processes.
            </p>
          </div>
        </section>

        {/* REALITY CHECK */}
        <section id="reality-check" className="mt-16 scroll-mt-24">
          <SectionHeading eyebrow="Important To Understand">
            What Cloud Computing Does Not Mean
          </SectionHeading>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-5">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-rose-600" size={23} />
                <h3 className="text-lg font-bold text-slate-900">
                  It Does Not Mean Everything Is Online
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                A phone can still store photographs, documents and downloaded
                videos locally. Cloud access and local storage can work
                together.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
              <div className="flex items-center gap-3">
                <Wifi className="text-amber-600" size={23} />
                <h3 className="text-lg font-bold text-slate-900">
                  It Does Not Mean Internet Is Never Needed
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Many cloud-based activities require an internet connection. If
                the connection is unavailable, some online functions may stop
                working until access returns.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-purple-600" size={23} />
                <h3 className="text-lg font-bold text-slate-900">
                  It Does Not Automatically Mean Complete Privacy
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Online services have their own account, access and privacy
                controls. Users should understand what they share and who can
                access it.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex items-center gap-3">
                <RefreshCw className="text-blue-600" size={23} />
                <h3 className="text-lg font-bold text-slate-900">
                  It Does Not Guarantee Every Service Is Always Available
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Online platforms can experience maintenance, interruptions or
                technical problems. Cloud-based services are not immune to
                downtime.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="Imagine This Situation"
            description="A familiar workday scenario brings the examples together."
          >
            A Day At The Office: Where You Use Cloud Computing
          </SectionHeading>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                  <Building2 size={27} />
                </div>
                <div>
                  <p className="text-sm text-blue-700">
                    A Simple Workplace Scenario
                  </p>
                  <h3 className="text-xl font-bold text-slate-950">
                    Meet An Office Employee
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <CalendarCheck size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Morning — Marks Attendance
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The employee opens the HRMS app and records attendance
                      before starting work.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <FileText size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Afternoon — Opens A Document
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The employee accesses a work document through an online
                      service.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Clock size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Later — Applies For Short Leave
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The employee submits a short-leave request through the
                      company's HRMS application.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                    <Youtube size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Evening — Watches YouTube
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      At home, the employee watches a video and leaves a
                      comment using the same phone.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <div className="flex items-center gap-2 text-blue-800">
                  <Cloud size={21} />
                  <p className="font-bold">The Bigger Picture</p>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The employee used different online services for work and
                  personal activities. This is how cloud computing becomes
                  part of ordinary life: people use services to complete tasks
                  without managing the computing resources behind them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RELATED TOPICS */}
        <section className="mt-16 border-t border-slate-200 pt-10">
          <SectionHeading eyebrow="Continue Learning">
            Explore Related Cloud Computing Topics
          </SectionHeading>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {learningLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {link.title}
                  </h3>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-slate-400 group-hover:text-blue-600"
                  />
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {link.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
