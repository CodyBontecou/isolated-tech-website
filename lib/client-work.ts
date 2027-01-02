import { APP_CATALOG, PLATFORM_ORDER } from "@/lib/app-catalog";

export interface ClientWorkCaseStudy {
  /** Matches the APP_CATALOG slug when the project is one of our apps. */
  slug: string;
  /** Built for a client, or one of our own products. */
  kind: "client" | "product";
  client: string;
  headline: string;
  summary: string;
  primaryUrl: string;
  previewImage: string;
  services: string[];
  outcomes: string[];
  stack: string[];
  before?: {
    label: string;
    /** Leave out once the old site is offline, so it is not linked or captured again. */
    url?: string;
    previewImage: string;
  };
  after?: {
    label: string;
    url: string;
    previewImage: string;
  };
}

export const CLIENT_WORK: ClientWorkCaseStudy[] = [
  {
    slug: "healthmd",
    kind: "product",
    client: "Health.md",
    headline: "Your health data, in files you own.",
    summary:
      "An app for iPhone, iPad, Apple Watch, Mac and Android that exports Apple Health and Health Connect data to Markdown, CSV, JSON or Obsidian.",
    primaryUrl: "https://healthmd.app",
    previewImage: "/assets/screenshots/healthmd-site.jpg",
    services: ["Product Design", "iOS, Mac + Android Apps", "Website", "App Store Releases"],
    outcomes: [
      "Live on the App Store, the Mac App Store and Google Play",
      "Separate native codebases for Apple and Android",
      "Open source on GitHub"
    ],
    stack: ["Swift", "Kotlin"]
  },
  {
    slug: "ugc-community",
    kind: "product",
    client: "ugc.community",
    headline: "A job board for paid creator work.",
    summary:
      "Brands post jobs, every listing is reviewed before it goes live, and creators apply with a reusable profile.",
    primaryUrl: "https://ugc.community",
    previewImage: "/assets/screenshots/ugc-community.jpg",
    services: ["Product Design", "Web App", "Payments", "API"],
    outcomes: [
      "Search, creator profiles, applications and a review queue",
      "Paid featured listings through Stripe",
      "Public REST API with documentation"
    ],
    stack: ["Next.js", "Cloudflare Workers", "D1", "Stripe"]
  },
  {
    slug: "roofbrite",
    kind: "client",
    client: "Roof Brite Hawaii",
    headline: "A dated local-business site, redesigned.",
    summary:
      "A full redesign for a pressure washing and roof treatment business on the Big Island, with clear services and an easy way to ask for a quote on a phone.",
    primaryUrl: "https://www.roofbritehawaii.com/",
    previewImage: "/assets/screenshots/roofbrite.jpg",
    services: ["Web Design", "Copywriting", "Development"],
    outcomes: [
      "Each service explained in its own section",
      "Customer reviews and one consistent look throughout",
      "A quote button in the header, so getting in touch is always one tap away"
    ],
    stack: ["Next.js", "Vercel"],
    before: {
      label: "Before",
      previewImage: "/assets/screenshots/roofbrite-legacy.jpg"
    },
    after: {
      label: "After",
      url: "https://www.roofbritehawaii.com/",
      previewImage: "/assets/screenshots/roofbrite.jpg"
    }
  },
  {
    slug: "talasofilia",
    kind: "client",
    client: "Talasofilia Pilates",
    headline: "A calm website for a Pilates studio.",
    summary:
      "A website for a studio in Puerto Escondido that helps new students find classes, check prices and book.",
    primaryUrl: "https://talasofiliapilates.com/",
    previewImage: "/assets/screenshots/talasofilia.jpg",
    services: ["Web Design", "Development"],
    outcomes: [
      "Classes and prices that are easy to find on a first visit",
      "A quiet, photo-led design that matches the studio",
      "Designed for phones as well as desktops"
    ],
    stack: ["Custom Frontend"]
  },
  {
    slug: "voxboard",
    kind: "product",
    client: "Vox.md",
    headline: "Get a thought into your notes in seconds.",
    summary:
      "A quick-capture app for Obsidian and Markdown. It takes text, links, photos, scans and voice notes, and transcribes speech on the device.",
    primaryUrl: "https://vox.isolated.tech",
    previewImage: "/assets/screenshots/vox-site.jpg",
    services: ["Product Design", "iOS, Mac + Android Apps", "Website", "App Store Releases"],
    outcomes: [
      "Live on the App Store, the Mac App Store and Google Play",
      "Voice transcription that runs on the device",
      "Keyboard, widgets, Shortcuts and an Apple Watch app"
    ],
    stack: ["Swift", "Apple Speech", "Whisper"]
  },
  {
    slug: "syncmd",
    kind: "product",
    client: "GitSync.md",
    headline: "A real Git client for your phone.",
    summary:
      "Clone, edit, commit and push from an iPhone, iPad or Android phone. People use it to sync Obsidian vaults and publish notes to GitHub.",
    primaryUrl: "https://gitsync.md",
    previewImage: "/assets/screenshots/gitsync-site.jpg",
    services: ["Product Design", "iOS + Android Apps", "Website", "App Store Releases"],
    outcomes: [
      "Live on the App Store and Google Play",
      "Review changes and resolve conflicts on the phone",
      "Open source on GitHub"
    ],
    stack: ["Swift", "Kotlin"]
  },
  {
    slug: "whereday",
    kind: "product",
    client: "Whereday",
    headline: "Location history that stays on your phone.",
    summary:
      "Records visits and GPS routes on the device, shows each day on a map, and exports to GPX, CSV, GeoJSON or JSON.",
    primaryUrl: "https://whereday.com",
    previewImage: "/assets/screenshots/whereday-site.jpg",
    services: ["Product Design", "iOS + Android Apps", "Website", "App Store Releases"],
    outcomes: [
      "Live on the App Store and Google Play",
      "No account and no server",
      "Open source on GitHub"
    ],
    stack: ["Swift", "Kotlin"]
  },
  {
    slug: "thumble",
    kind: "product",
    client: "Thumble",
    headline: "Your phone, as a game controller.",
    summary:
      "Turns a phone into an Xbox-style gamepad for games on a computer, with a layout you can move, resize and remap.",
    primaryUrl: "https://thumble.io",
    previewImage: "/assets/screenshots/thumble-site.jpg",
    services: ["Product Design", "Mobile Apps", "Desktop Receiver", "Website"],
    outcomes: [
      "Scan a code to pair, with no account",
      "A Mac receiver, with Windows and Linux previews",
      "Open source on GitHub"
    ],
    stack: ["Swift", "Kotlin", "JavaScript"]
  },
  {
    slug: "myself-md",
    kind: "product",
    client: "myself.md",
    headline: "Personal data, ready for AI agents.",
    summary:
      "Lets AI assistants read the health, screen time and location data you choose to share, with access you approve.",
    primaryUrl: "https://myself.md",
    previewImage: "/assets/screenshots/myself-md-site.jpg",
    services: ["Product Design", "Web App", "API", "Developer Tools"],
    outcomes: [
      "Connects to AI assistants through MCP",
      "REST API, JavaScript SDK and command-line tool",
      "Open source on GitHub"
    ],
    stack: ["JavaScript", "Swift", "Kotlin"]
  },
  {
    slug: "elide",
    kind: "product",
    client: "Elide",
    headline: "Edit audio and video like text.",
    summary:
      "Turns speech into a transcript on the device. Delete the words you don't want and the matching media is cut.",
    primaryUrl: "https://elide.isolated.tech",
    previewImage: "/assets/screenshots/elide-site.jpg",
    services: ["Product Design", "iOS App", "Website", "App Store Release"],
    outcomes: [
      "Live on the App Store",
      "Transcription and export run on the device",
      "Built on the open-source Rescript project"
    ],
    stack: ["Tauri", "Rust", "TypeScript", "Swift"]
  },
  {
    slug: "imghost",
    kind: "product",
    client: "imghost",
    headline: "From photo to link in a few taps.",
    summary:
      "Upload an image from the iPhone Share Sheet and copy a direct link as a plain URL, Markdown, HTML or a custom format.",
    primaryUrl: "https://imghost.isolated.tech",
    previewImage: "/assets/screenshots/imghost-site.jpg",
    services: ["Product Design", "iOS + Mac Apps", "Backend", "Website"],
    outcomes: [
      "Live on the App Store and the Mac App Store",
      "Image hosting and storage we built and run",
      "Export a whole library as a ZIP"
    ],
    stack: ["Swift", "TypeScript", "Cloudflare R2"]
  },
  {
    slug: "instareply",
    kind: "product",
    client: "Instarep.ly",
    headline: "A reply keyboard for creators.",
    summary:
      "An iOS keyboard that drafts replies to copied comments and messages, ready to edit before you send.",
    primaryUrl: "https://instareply.isolated.tech",
    previewImage: "/assets/screenshots/instareply-site.jpg",
    services: ["Product Design", "iOS App", "Website", "App Store Release"],
    outcomes: [
      "Live on the App Store",
      "Replies are generated on the device",
      "No account needed"
    ],
    stack: ["Swift", "Apple Intelligence"]
  }
];

export const WORK_STATS = {
  apps: APP_CATALOG.length,
  platforms: PLATFORM_ORDER.length,
  deliveryModel: "Design + build"
};
