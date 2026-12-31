
import {
  Cloud,
  Smartphone,
  Monitor,
  Wifi,
  Upload,
  Play,
  AlertCircle,
  FileText,
  Building2,
  Laptop,
  Globe,
  CalendarCheck,
  Clock,
  ShieldCheck,
  Users,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Video,
  Bell,
  ClipboardCheck,
  UserCheck,
  RefreshCw,
  ShoppingCart,
  HardDrive,
  Image,
  Search,
} from "lucide-react";

export const metadata = {
  title: "Cloud Computing Examples | Real-Life Uses of Cloud Services",
  description:
    "Understand cloud computing through real-world examples such as YouTube, Facebook, HRMS, Google Drive, online shopping, and video meetings.",
};

const learningLinks = [
  {
    id: "youtube",
    label: "YouTube Example",
    description: "Watch videos, upload content, and interact.",
  },
  {
    id: "facebook",
    label: "Facebook Example",
    description: "Share posts, photos, and communicate.",
  },
  {
    id: "hrms",
    label: "HRMS Example",
    description: "Manage attendance, leave, and employee records.",
  },
  {
    id: "storage",
    label: "Online Storage",
    description: "Access files from different devices.",
  },
  {
    id: "shopping",
    label: "Online Shopping",
    description: "Explore products and place orders.",
  },
  {
    id: "meetings",
    label: "Video Meetings",
    description: "Attend meetings from different locations.",
  },
  {
    id: "reality",
    label: "What Happens in Reality",
    description: "Understand what these examples have in common.",
  },
];

const examples = [
  {
    id: "youtube",
    number: "01",
    title: "YouTube: Watching and Uploading Videos",
    subtitle: "A familiar example of using cloud services every day.",
    icon: Play,
    accent: "red",
    intro:
      "Imagine opening YouTube on your mobile phone. You can watch a video, upload your own video, subscribe to a channel, or write a comment. You are using a service that can be accessed through the internet.",
    actions: [
      {
        icon: Play,
        title: "Watch a video",
        description:
          "You select a video, and the service delivers video content to your device so you can watch it.",
      },
      {
        icon: Upload,
        title: "Upload a video",
        description:
          "You choose a video from your phone or computer and submit it through the platform.",
      },
      {
        icon: MessageCircle,
        title: "Comment and subscribe",
        description:
          "You interact with videos and channels using your account.",
      },
    ],
    takeaway:
      "You do not need to maintain your own video-delivery platform to watch or share videos. You access the service through the internet.",
  },
  {
    id: "facebook",
    number: "02",
    title: "Facebook: Sharing and Connecting",
    subtitle: "A social platform used by people across the world.",
    icon: Users,
    accent: "blue",
    intro:
      "Suppose you open Facebook and share a photograph from your phone. Your friends may see the post on their own devices. You can also like posts, write comments, and exchange messages.",
    actions: [
      {
        icon: Image,
        title: "Share a photo",
        description:
          "Select a photograph and publish it through your account.",
      },
      {
        icon: MessageCircle,
        title: "Comment on a post",
        description:
          "Write a comment and participate in a conversation.",
      },
      {
        icon: Users,
        title: "Connect with people",
        description:
          "View updates and interact with people using the platform.",
      },
    ],
    takeaway:
      "People using different devices and internet connections can access the same online social platform.",
  },
  {
    id: "hrms",
    number: "03",
    title: "HRMS: Managing Employee Activities",
    subtitle: "An example from an ordinary office environment.",
    icon: Building2,
    accent: "violet",
    intro:
      "Imagine a company using an HRMS application. Employees can open the application from an authorised device and perform everyday work-related activities without relying on paper forms for every request.",
    actions: [
      {
        icon: CalendarCheck,
        title: "Mark attendance",
        description:
          "An employee records their attendance through the available application.",
      },
      {
        icon: FileText,
        title: "Apply for leave",
        description:
          "An employee submits a leave request for the relevant dates.",
      },
      {
        icon: Clock,
        title: "Request short leave or OD",
        description:
          "An employee submits a short-leave or on-duty request through the system.",
      },
      {
        icon: UserCheck,
        title: "Check request status",
        description:
          "Employees can check whether their submitted requests have been processed.",
      },
    ],
    takeaway:
      "Employees and authorised managers can use a shared business application to manage routine activities.",
  },
  {
    id: "storage",
    number: "04",
    title: "Google Drive: Accessing Files Online",
    subtitle: "Working with documents from different devices.",
    icon: HardDrive,
    accent: "green",
    intro:
      "Suppose you upload a document to Google Drive using your laptop. Later, you open the same account on your mobile phone and access that document. You do not have to manually transfer the file between those devices.",
    actions: [
      {
        icon: Upload,
        title: "Upload a document",
        description:
          "Select a file and upload it to your online storage account.",
      },
      {
        icon: Smartphone,
        title: "Open it on another device",
        description:
          "Access the document from a phone, tablet, or another computer.",
      },
      {
        icon: Users,
        title: "Share with others",
        description:
          "Share a document with other people using the available access settings.",
      },
    ],
    takeaway:
      "Online storage makes files accessible through an account and supported devices, subject to connectivity and access permissions.",
  },
  {
    id: "shopping",
    number: "05",
    title: "Online Shopping: Buying Products",
    subtitle: "Browsing and ordering without visiting a physical store.",
    icon: ShoppingCart,
    accent: "orange",
    intro:
      "When you open an online shopping application, you can search for products, compare prices, add items to your cart, and place an order. The service connects customers with an online shopping experience.",
    actions: [
      {
        icon: Search,
        title: "Search for a product",
        description:
          "Enter a product name and explore the available results.",
      },
      {
        icon: ShoppingCart,
        title: "Add items to cart",
        description:
          "Choose products and add them to your shopping cart.",
      },
      {
        icon: CheckCircle2,
        title: "Place an order",
        description:
          "Submit your order using the available checkout process.",
      },
    ],
    takeaway:
      "Customers can browse and place orders through an online service instead of visiting a store for every purchase.",
  },
  {
    id: "meetings",
    number: "06",
    title: "Video Meetings: Working From Different Locations",
    subtitle: "Connecting people without being in the same room.",
    icon: Video,
    accent: "cyan",
    intro:
      "Imagine a team with employees working from different cities. They join an online meeting using their laptops or mobile phones. Everyone can participate in the same meeting through an internet-based service.",
    actions: [
      {
        icon: Video,
        title: "Join a meeting",
        description:
          "Open the meeting link and join using a supported device.",
      },
      {
        icon: MessageCircle,
        title: "Communicate",
        description:
          "Participants can communicate using available audio, video, and chat features.",
      },
      {
        icon: Users,
        title: "Work together",
        description:
          "People in different locations can participate in a shared discussion.",
      },
    ],
    takeaway:
      "An online meeting service helps people communicate and collaborate even when they are physically far apart.",
  },
];

const colorStyles = {
  red: {
    icon: "bg-red-100 text-red-600",
    border: "border-red-200",
    soft: "bg-red-50",
    text: "text-red-700",
    line: "bg-red-400",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600",
    border: "border-blue-200",
    soft: "bg-blue-50",
    text: "text-blue-700",
    line: "bg-blue-400",
  },
  violet: {
    icon: "bg-violet-100 text-violet-600",
    border: "border-violet-200",
    soft: "bg-violet-50",
    text: "text-violet-700",
    line: "bg-violet-400",
  },
  green: {
    icon: "bg-green-100 text-green-600",
    border: "border-green-200",
    soft: "bg-green-50",
    text: "text-green-700",
    line: "bg-green-400",
  },
  orange: {
    icon: "bg-orange-100 text-orange-600",
    border: "border-orange-200",
    soft: "bg-orange-50",
    text: "text-orange-700",
    line: "bg-orange-400",
  },
  cyan: {
    icon: "bg-cyan-100 text-cyan-600",
    border: "border-cyan-200",
    soft: "bg-cyan-50",
    text: "text-cyan-700",
    line: "bg-cyan-400",
  },
};

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
        {title}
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
  const MainIcon = example.icon;
  const styles = colorStyles[example.accent];

  return (
    <article
      id={example.id}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
        >
          <MainIcon size={28} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-widest text-blue-600">
              EXAMPLE {example.number}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span className="text-sm text-slate-500">
              Real-world application
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {example.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {example.subtitle}
          </p>

          <p className="mt-5 text-base leading-7 text-slate-700">
            {example.intro}
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {example.actions.map((action, index) => {
          const ActionIcon = action.icon;

          return (
            <div
              key={action.title}
              className={`rounded-2xl border p-4 ${styles.border} ${styles.soft}`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <ActionIcon
                    size={20}
                    className={styles.text}
                    strokeWidth={1.8}
                  />
                </div>
                <h4 className="font-bold text-slate-900">
                  {action.title}
                </h4>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {action.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <CheckCircle2
          className="mt-0.5 shrink-0 text-green-600"
          size={21}
        />
        <div>
          <p className="font-bold text-slate-900">What This Example Shows</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {example.takeaway}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CloudComputingExamplesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Cloud size={17} />
                Cloud Computing In Everyday Life
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Cloud Computing{" "}
                <span className="text-blue-600">Examples</span> In Real Life
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                You watch videos, share photographs, attend office meetings,
                and manage work through online applications. Many of these
                everyday activities involve cloud computing. Let us understand
                it through familiar examples instead of complicated technical
                definitions.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#youtube"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
                >
                  Explore Examples
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#reality"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
                >
                  Understand The Concept
                </a>
              </div>
            </div>

            {/* Hero illustration */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-5 rounded-full bg-blue-200/50 blur-3xl" />

              <div className="relative rounded-3xl border border-blue-200 bg-white/90 p-6 shadow-xl shadow-blue-900/10 sm:p-8">
                <div className="flex justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-100 text-blue-600">
                    <Cloud size={54} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="my-5 flex justify-center">
                  <div className="h-10 border-l-2 border-dashed border-blue-300" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-red-50 p-3 text-center">
                    <Play className="mx-auto text-red-500" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Videos
                    </p>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-3 text-center">
                    <Users className="mx-auto text-violet-600" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Social
                    </p>
                  </div>
                  <div className="rounded-2xl bg-green-50 p-3 text-center">
                    <Building2 className="mx-auto text-green-600" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Office
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-blue-50 p-4">
                  <Smartphone className="text-blue-600" size={24} />
                  <Wifi className="text-blue-500" size={20} />
                  <Laptop className="text-blue-600" size={26} />
                  <Monitor className="text-blue-600" size={27} />
                </div>

                <p className="mt-4 text-center text-sm text-slate-500">
                  Different services, devices, and everyday activities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning guide - hidden on mobile */}
      <section className="hidden border-b border-slate-200 bg-white lg:block">
        <div className="mx-auto max-w-6xl px-8 py-8">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Your Learning Guide
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {learningLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 group-hover:text-blue-700">
                    {link.label}
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>
                <p className="mt-2 text-sm leading-5 text-slate-500">
                  {link.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Start With Something Familiar"
            title={
              <>
                You Already Use Cloud Services In{" "}
                <span className="text-blue-600">Daily Life</span>
              </>
            }
            description="Cloud computing is not limited to large companies or technical professionals. You may use cloud-based services whenever you watch online videos, store files, communicate through social platforms, or access a business application."
          />

          <p className="text-base leading-8 text-slate-700">
            Think about the applications you open every day. You generally
            interact with them through a browser or mobile application. The
            service is made available over the internet, while the underlying
            computing resources are managed by the service provider.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            The following examples show how people use these services in
            ordinary situations. The purpose is to understand the experience
            and practical use, not the private technical design of any
            particular company.
          </p>
        </div>
      </section>

      {/* Examples */}
      <section className="mx-auto max-w-6xl space-y-8 px-5 pb-16 sm:px-8">
        {examples.map((example) => (
          <ExampleCard key={example.id} example={example} />
        ))}
      </section>

      {/* Common idea */}
      <section className="border-y border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="Connect The Examples"
            title={
              <>
                What Is The <span className="text-blue-600">Common Idea?</span>
              </>
            }
            description="YouTube, social platforms, HRMS applications, online storage, shopping platforms, and video meetings serve different purposes. However, they share a broad idea: users access services through internet-connected devices."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Smartphone size={25} />
              </div>
              <h3 className="mt-4 font-bold text-slate-900">
                1. You Use A Device
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A mobile phone, laptop, tablet, or desktop computer is used to
                access the application.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Globe size={25} />
              </div>
              <h3 className="mt-4 font-bold text-slate-900">
                2. You Access An Online Service
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The application communicates with an online service to provide
                the features you requested.
              </p>
            </div>

            <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <CheckCircle2 size={25} />
              </div>
              <h3 className="mt-4 font-bold text-slate-900">
                3. You Get A Result
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                You watch content, access a file, submit a request, or
                communicate with another person.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 rounded-2xl border border-blue-200 bg-white p-5 sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-bold text-blue-700">
              <Smartphone size={20} />
              Your Device
            </div>
            <ArrowRight className="hidden text-blue-400 sm:block" size={23} />
            <div className="flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-3 font-bold text-violet-700">
              <Wifi size={20} />
              Internet
            </div>
            <ArrowRight className="hidden text-blue-400 sm:block" size={23} />
            <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 font-bold text-green-700">
              <Cloud size={20} />
              Online Service
            </div>
          </div>
        </div>
      </section>

      {/* Reality check */}
      <section
        id="reality"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16"
      >
        <SectionHeading
          eyebrow="A Practical Reality Check"
          title={
            <>
              Cloud Computing Does Not Mean{" "}
              <span className="text-blue-600">Everything Is Automatic</span>
            </>
          }
          description="Using an online service is convenient, but it does not mean that every service works perfectly in every situation."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-3">
              <Wifi className="text-amber-700" size={24} />
              <h3 className="font-bold text-slate-900">
                Internet Connection Matters
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              If your internet connection is unavailable or unstable, accessing
              an online service may become difficult or impossible.
            </p>
          </div>

          <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
            <div className="flex items-center gap-3">
              <AlertCircle className="text-red-600" size={24} />
              <h3 className="font-bold text-slate-900">
                Services Can Experience Problems
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              An application or its service provider may experience temporary
              outages, maintenance, or technical problems.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-violet-600" size={24} />
              <h3 className="font-bold text-slate-900">
                Access Depends On Permissions
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Some information and features are available only after signing
              in or receiving the required permission.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
            <div className="flex items-center gap-3">
              <RefreshCw className="text-cyan-700" size={24} />
              <h3 className="font-bold text-slate-900">
                Updates And Availability Can Vary
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Features, availability, and performance can change depending on
              the service, device, account, and network conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Final visualization */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="One Last Practical Example"
            title={
              <>
                A Normal Workday Using{" "}
                <span className="text-blue-600">Cloud Services</span>
              </>
            }
            description="Imagine an employee using different online services throughout a normal working day. Each activity has a different purpose, but the employee accesses them through connected devices."
          />

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-8 left-5 top-8 border-l-2 border-dashed border-blue-200 sm:left-6" />

            <div className="space-y-4">
              {[
                {
                  time: "09:00 AM",
                  title: "Mark Office Attendance",
                  description: "Open the HRMS application and record attendance.",
                  icon: ClipboardCheck,
                  color: "bg-violet-100 text-violet-700",
                },
                {
                  time: "10:30 AM",
                  title: "Attend An Online Meeting",
                  description: "Join colleagues through a video meeting service.",
                  icon: Video,
                  color: "bg-cyan-100 text-cyan-700",
                },
                {
                  time: "01:00 PM",
                  title: "Access A Shared Document",
                  description: "Open a work document from online storage.",
                  icon: FileText,
                  color: "bg-green-100 text-green-700",
                },
                {
                  time: "04:00 PM",
                  title: "Watch A Training Video",
                  description: "Open a video platform to learn something new.",
                  icon: Play,
                  color: "bg-red-100 text-red-700",
                },
                {
                  time: "05:30 PM",
                  title: "Check A Leave Request",
                  description: "Return to HRMS and check the request status.",
                  icon: Bell,
                  color: "bg-orange-100 text-orange-700",
                },
              ].map((item) => {
                const ItemIcon = item.icon;

                return (
                  <div
                    key={item.time}
                    className="relative flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-5 sm:p-5"
                  >
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <ItemIcon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold tracking-wider text-blue-600">
                        {item.time}
                      </p>
                      <h3 className="mt-1 font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-sky-100 p-5 text-center">
            <Cloud className="mx-auto text-blue-600" size={32} />
            <p className="mt-3 text-lg font-bold text-slate-900">
              Different Activities. Online Services. Connected Devices.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This is how cloud computing becomes part of an ordinary day.
            </p>
          </div>
        </div>
      </section>

      {/* Related topics */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Explore Related Cloud Computing Topics
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Continue learning about the concepts behind these everyday
            services.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "What Is Cloud Computing?",
                href: "/cloud/what-is-cloud-computing",
              },
              {
                title: "How Does Cloud Computing Work?",
                href: "/cloud/how-does-cloud-computing-work",
              },
              {
                title: "Cloud Infrastructure",
                href: "/cloud/cloud-infrastructure",
              },
              {
                title: "Cloud Architecture",
                href: "/cloud/cloud-architecture",
              },
              {
                title: "Cloud Network Architecture",
                href: "/cloud/cloud-network-architecture",
              },
              {
                title: "Cloud Storage",
                href: "/cloud/cloud-storage",
              },
              {
                title: "Cloud Computing Security",
                href: "/cloud/cloud-computing-security",
              },
            ].map((topic) => (
              <a
                key={topic.href}
                href={topic.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-700">
                  {topic.title}
                </span>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-slate-400 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
