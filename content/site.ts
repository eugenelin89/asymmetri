import { stanford } from "./stanford";
export { stanford } from "./stanford";

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavItem = { label: string; href: string };
export type PrimaryNavItem = NavItem & { children?: readonly NavItem[] };
export type LabsProject = {
  name: string;
  description: string;
  status: string;
  detail?: NavItem;
  source?: NavItem;
  license?: NavItem;
};

export const divisions = {
  sports: {
    label: "Sports",
    name: "Asymmetri Sports",
    path: "/sports",
    actionLabel: "Explore Sports",
    description: "Technology for athletes, coaches and teams.",
    product: { name: "Asymmetri Motion", path: "/motion" },
  },
  labs: {
    label: "Labs",
    name: "Asymmetri Labs",
    path: "/labs",
    actionLabel: "Explore Labs",
    description: "A playground for open-source experiments.",
    product: { name: "BotSquad", path: "/botsquad" },
  },
} as const;

export const botsquadStructure = {
  overview: { label: 'BotSquad', navLabel: 'Overview', href: '/botsquad' },
  research: { label: 'BotSquad Research', navLabel: 'Research', href: '/botsquad/research' },
  investment: { label: 'BotSquad Trade', navLabel: 'Trade', href: '/botsquad/trade' },
  ask: { label: 'Ask BotSquad', navLabel: 'Ask BotSquad', href: '/botsquad/ask' },
} as const;

export const vancouver = {
  name: "Vancouver",
  navLabel: "Vancouver, City in Progress",
  path: "/labs/vancouver",
  tagline: "Explore the city. See what's changing.",
  status: "Vancouver V0.5 — Experimental",
  description: "A small, open-source 3D city experiment. Explore False Creek with progressive steering, a clearer phone view and three neighbourhood routes.",
  source: { label: "View Vancouver source", href: "https://github.com/eugenelin89/asymmetri/tree/main/projects/vancouver" },
  license: { label: "MIT code · open government data", href: "https://github.com/eugenelin89/asymmetri/blob/main/projects/vancouver/THIRD_PARTY_NOTICES.md" },
  metadata: { title: "Vancouver — Explore False Creek | Asymmetri Labs", description: "Explore eastern False Creek in an experimental 3D Vancouver. Aerial navigation, arcade driving and source-backed landmarks. An independent Asymmetri Labs project." },
} as const;

const surreyName = "Surrey, City of Adventure";

export const surrey = {
  name: surreyName,
  path: "/labs/surrey",
  tagline: "Survive the streets. Discover the stories.",
  status: "V0.6 — Open Roads",
  description: "An experimental open-world adventure set in a fictionalized Surrey City Centre.",
  source: { label: "View Surrey source", href: "https://github.com/eugenelin89/asymmetri/tree/main/projects/surrey" },
  license: { label: "MIT code · City open data", href: "https://github.com/eugenelin89/asymmetri/blob/main/projects/surrey/THIRD_PARTY_NOTICES.md" },
  dataLicence: "https://opendata-surrey.hub.arcgis.com/pages/55089a19491a4fe59a41e059fd8af708",
  manifest: "/surrey/v0.6-2026-10-30/manifest.json",
  metadata: { title: `${surreyName} | Asymmetri Labs`, description: "Explore a fictionalized Surrey City Centre on foot, by car or from above. Choose eight roadside destinations across 17 km of connected road paths, follow GPS and complete five fictional stories. Free browser adventure with local saves." },
} as const;

export const richmond = {
  name: "Richmond Learns to Drive",
  path: "/labs/richmond",
  tagline: "Deliver food. Explore Richmond. Earn a living. Expect the unexpected.",
  status: "V0.1 — Playable preview",
  description: "Drive, walk and deliver food across a stylized Richmond. Visit original mall and airport interiors, shop with fictional CAD and explore a fictional open-airfield sandbox.",
  source: { label: "View Richmond source", href: "https://github.com/eugenelin89/asymmetri/tree/main/projects/richmond" },
  license: { label: "MIT code · OpenStreetMap ODbL data", href: "https://github.com/eugenelin89/asymmetri/blob/main/projects/richmond/THIRD_PARTY_NOTICES.md" },
  manifest: "/richmond/v0.1-2026-10-30/manifest.json",
  guide: "https://github.com/eugenelin89/asymmetri/blob/main/projects/richmond/README.md",
  metadata: { title: "Richmond Learns to Drive | Asymmetri Labs", description: "Deliver food and explore Richmond in an experimental browser game based on OpenStreetMap geography, with original mall and airport interiors and local saves." },
} as const;

export const ubc = {
  name: "UBC Virtual Campus",
  weatherLicence: { label: "Environment and Climate Change Canada data licence", href: "https://eccc-msc.github.io/open-data/licence/readme_en/" },
  path: "/labs/ubc",
  tagline: "Explore the University of British Columbia, virtually.",
  status: "V0.5 — Campus community",
  description: "Explore a campus built from official UBC geography, nine reconstructed interiors and educational guides. Visit Beaty’s whale display, Irving’s study spaces and the Christmas walk to the AMS Nest. Independent and unofficial.",
  source: { label: "View UBC source", href: "https://github.com/eugenelin89/asymmetri/tree/main/projects/ubc" },
  license: { label: "MIT code · UBC public-domain GIS", href: "https://github.com/eugenelin89/asymmetri/blob/main/projects/ubc/THIRD_PARTY_NOTICES.md" },
  metadata: { title: "UBC Virtual Campus | Asymmetri Labs", description: "Explore the University of British Columbia, virtually. An independent 3D campus research preview with walkable reconstructed interiors and educational guides." },
} as const;

export const cwru = {
  name: "Case Western Reserve Virtual Campus",
  path: "/labs/cwru",
  tagline: "Explore Case Western Reserve University, virtually.",
  status: "University Circle · Campus explorer",
  description: "Walk through University Circle, explore reconstructed landmark interiors, and meet source-linked academic characters. Follow the Christmas lights from Kelvin Smith Library into the Tinkham Veale commons. Independent and unofficial.",
  source: { label: "View CWRU source", href: "https://github.com/eugenelin89/asymmetri/tree/main/projects/cwru" },
  license: { label: "MIT code · ODbL geography", href: "https://github.com/eugenelin89/asymmetri/blob/main/projects/cwru/THIRD_PARTY_NOTICES.md" },
  metadata: { title: "Case Western Reserve Virtual Campus | Asymmetri Labs", description: "Explore an independent 3D reconstruction of Case Western Reserve University, with walk-through landmarks, academic encounters and seasonal walks." },
} as const;

export const gisApps = {
  name: "Virtual Worlds",
  path: "/labs/gis",
  description: "Explore campuses and cities through open-source maps, 3D reconstructions and playable experiments.",
  status: "Experimental campus and city projects",
  metadata: {
    title: "Virtual Worlds | Asymmetri Labs",
    description: "Explore virtual campuses and cities, from UBC, Stanford and Case Western Reserve to Vancouver, Surrey and Richmond. Discover how public geographic data becomes interactive 3D places.",
  },
  introduction: "Real places, rebuilt for exploration. Walk through university campuses, discover cities and explore interactive worlds built from public map data.",
  projectsHeading: "Choose a world to explore",
  projects: [
    { name: stanford.name, description: stanford.description, status: stanford.status,
      detail: { label: "Explore Stanford", href: stanford.path }, source: stanford.source, license: stanford.license },
    { name: cwru.name, description: cwru.description, status: cwru.status,
      detail: { label: "Explore Case Western", href: cwru.path }, source: cwru.source, license: cwru.license },
    {
      name: ubc.name,
      description: ubc.description,
      status: ubc.status,
      detail: { label: "Explore UBC", href: ubc.path },
      source: ubc.source,
      license: ubc.license,
    },
    {
      name: vancouver.navLabel,
      description: vancouver.description,
      status: vancouver.status,
      detail: { label: "Explore Vancouver", href: vancouver.path },
      source: vancouver.source,
      license: vancouver.license,
    },
    {
      name: surrey.name,
      description: surrey.description,
      status: surrey.status,
      detail: { label: "Play Surrey", href: surrey.path },
      source: surrey.source,
      license: surrey.license,
    },
    {
      name: richmond.name,
      description: richmond.description,
      status: richmond.status,
      detail: { label: "Play Richmond", href: richmond.path },
      source: richmond.source,
      license: richmond.license,
    },
  ] satisfies readonly LabsProject[],
  reconstruction: {
    heading: "How do we reconstruct the streets and buildings?",
    introduction: "We start with geographic records, then make deliberate modelling choices. The map supplies the layout; the interactive world adds simplified surfaces, building volumes and original scenery.",
    steps: [
      {
        title: "Start with public geography",
        body: "Public sources, including city open data and OpenStreetMap, provide street centre lines, building footprints and other available layers, such as parks, shorelines and sidewalks. We select a bounded area and record the sources, retrieval dates and licences for each published snapshot.",
      },
      {
        title: "Turn map lines into streets",
        body: "Geographic coordinates become local positions measured in metres. Street lines gain width to form pavement; sidewalks and junctions are simplified for exploration. We check the movement surfaces against buildings and, where present, water. Widths and clearance adjustments remain modelling choices.",
      },
      {
        title: "Build up from the footprints",
        body: "A footprint describes a building's outline on the ground. We raise that outline into a simple 3D volume, using source height fields or carefully matched historical LiDAR heights where available, and illustrative heights elsewhere. LiDAR measures distance with laser pulses; matching an old measurement to a footprint does not make it a current survey.",
      },
      {
        title: "Add character and check the result",
        body: "Original procedural facades, roofs, trees and landmark models make the scene readable. We check geometry, collisions and routes, then publish compact, versioned data with source records and processing notes. Visual detail is an interpretation, not evidence of architectural accuracy.",
      },
    ],
    limitsHeading: "What the models can tell you",
    limits: [
      {
        title: vancouver.navLabel,
        body: "The False Creek model combines 2015 building footprints with selected historical height measurements and illustrative heights. Terrain is flat; street widths, some footprint trims and decorative details are approximations. Bridges are view-only. It is an exploration experiment, not a current survey or real-world navigation tool.",
      },
      {
        title: surrey.name,
        body: "City of Surrey road surfaces, curbs, paths and footprints supply the layout. Building-height units are verified as metres and matched to official records; measurement dates and methods remain unknown. Terrain stays flat because the elevation datum is unverified. Facades and landmarks are artistic reconstructions. The stories and characters are fictional; game access and events do not describe real property access, crime or neighbourhood safety.",
      },
      {
        title: richmond.name,
        body: "OpenStreetMap supplies roads, footprints, water and airport surfaces. Heights, road widths and bridge elevations include approximations. Entrances, interior plans, people and delivery stories are original fiction. The open-airfield game connection does not describe real airport access.",
      },
    ],
    sourcesNote: "Each project's source and licence links above explain its datasets, processing and limitations. The city pages retain their own detailed credits.",
  },
} as const;

const contactEmail = "info@asymmetri.co";

export const site = {
  company: {
    name: "Asymmetri",
    siteUrl: "https://asymmetri.co",
    contactEmail,
    descriptor: "Technology for individuals and small teams",
  },
  metadata: {
    themeColor: "#0C1111",
    title: "Asymmetri | Build an Asymmetric Advantage",
    description:
      "Technology that gives people and small teams more capability. Asymmetri Sports builds sports technology; Asymmetri Labs explores experimental, open-source work.",
    socialHeadline: "Build an asymmetric advantage.",
    socialSupport:
      "Technology for individuals and small teams.",
  },
  navigation: [
    {
      label: "Sports", href: divisions.sports.path,
      children: [
        { label: divisions.sports.name, href: divisions.sports.path },
        { label: divisions.sports.product.name, href: divisions.sports.product.path },
        { label: "Motion product family", href: "/sports#motion-family" },
      ],
    },
    {
      label: "Labs", href: divisions.labs.path,
      children: [
        { label: divisions.labs.name, href: divisions.labs.path },
        { label: gisApps.name, href: gisApps.path },
      ],
    },
  ] satisfies PrimaryNavItem[],
  companyNavigation: [
    { label: "About Asymmetri", href: "/about" },
    { label: divisions.sports.name, href: divisions.sports.path },
    { label: divisions.labs.name, href: divisions.labs.path },
    { label: divisions.sports.product.name, href: divisions.sports.product.path },
    { label: gisApps.name, href: gisApps.path },
    { label: vancouver.name, href: vancouver.path },
    { label: surrey.name, href: surrey.path },
    { label: richmond.name, href: richmond.path },
  ] satisfies NavItem[],
  footerNavigation: [
    { label: "Motion tutorial", href: "/tutorial" },
    { label: "Motion privacy", href: "/privacy" },
    { label: "Motion support", href: "/support" },
  ] satisfies NavItem[],
} as const;

export const sports = {
  ...divisions.sports,
  metadata: {
    title: "Asymmetri Sports | Technology for Athletes, Coaches and Teams",
    description: "Sports technology grounded in coaching. Explore Motion v1.2 for pitching review, history and reference comparison, plus Hitting in development and the planned Team app.",
  },
  hero: {
    eyebrow: divisions.sports.name,
    headline: "A closer look at the game.",
    support:
      "Technology for athletes, coaches and teams. Our work began with a phone camera and a pitch to review. Asymmetri Motion carries that approach into a growing family of baseball tools.",
  },
  story: {
    eyebrow: "Where it began",
    headline: "It started with a phone camera.",
    paragraphs: [
      "I was coaching baseball and coordinating a division when I started recording pitchers in slow motion on my phone. I would go through deliveries frame by frame, looking at movement and timing.",
      "We would try a small adjustment, record another pitch and compare it with the earlier one. Later, I tried affordable wearable sensors to look at things the video couldn’t show as clearly.",
      "Having something we could look at together helped the conversation. A player could see the moment we were discussing. As a coach, I still had to decide what it meant and what to work on next.",
      "The review took a lot of time, and finding useful evidence depended on knowing where to look. I wanted to make that part easier with the phone we already had. That’s where Asymmetri Motion began. The sensor experiments remain part of the research; Motion works with iPhone video.",
    ],
  },
  approach: {
    eyebrow: "Working with a coach",
    headline: "From recording to review.",
    introduction:
      "Motion brings this approach into one iPhone workflow, from recording a pitch to revisiting the evidence with a coach.",
    steps: [
      {
        title: "Capture",
        body: "Record high-frame-rate video on a supported iPhone or import from Photos. Back and Side framing guides and optional Recording Setups help prepare the next recording.",
      },
      {
        title: "Look closely",
        body: "Confirm the exact pitching moments. On-device pose analysis connects available projected 2D measurements to annotated evidence, with camera view and throwing arm kept in context.",
      },
      {
        title: "Review together",
        body: "Revisit your history, study an authorized reference delivery, or share a Pitch Review PDF with selected evidence and notes. Coaches interpret the observations and guide training; parents gain context to support the process.",
      },
    ],
    principle:
      "A recorded difference starts a conversation. Coaches bring the judgment and context.",
  },
  closing: {
    eyebrow: "Talk to us",
    headline: "There’s more to a pitch than a measurement.",
    body: "How do you review movement with your athletes? We’d like to hear what helps, what takes too long and what you wish you could see.",
  },
  images: {
    pitchingDelivery: {
      src: "/images/baseball/pitching-delivery.webp",
      alt: "A pitcher follows through on the mound as the baseball travels toward the plate.",
      width: 2400,
      height: 1600,
    } satisfies SiteImage,
  },
} as const;

export type ProductStep = { title: string; body: string; note?: string };

export const productStatusLabels = {
  current: "Available now",
  preparing: "Preparing for release",
  development: "In development",
  planned: "Planned",
} as const;
export type ProductStatus = keyof typeof productStatusLabels;
export type MotionFamilyProduct = {
  id: string;
  name: string;
  status: ProductStatus;
  description: string;
  detail: string;
  link?: NavItem;
};

// Product-family names and release states live here; the released Store app is Asymmetri Motion.
export const motionFamily = {
  name: divisions.sports.product.name,
  headline: "One Motion family. Individual and team perspectives.",
  introduction: "Asymmetri Motion for pitching is available on the App Store, Hitting is in development, and one professional Team app is planned. The family shares review technology while keeping pitching and hitting distinct.",
  individual: {
    label: "Individual",
    description: "Separate, focused apps for one athlete.",
    products: [
      {
        id: "pitching", name: "Pitching", status: "current",
        description: "The Motion experience for iPhone: capture, projected 2D measurements, pitching history, Reference Study, event-aligned comparison and review sharing.",
        detail: "Asymmetri Motion is available now on the Apple App Store for iPhone.",
        link: { label: "Explore the pitching experience", href: "/motion#how-it-works" },
      },
      {
        id: "hitting", name: "Hitting", status: "development",
        description: "A separate individual app in development for swing capture and review, manual event marks, notes, Reference Study, comparison and sharing.",
        detail: "Hitting measurements remain experimental. Real-footage validation and release preparation are still in progress; the app is not publicly available.",
      },
    ] satisfies MotionFamilyProduct[],
  },
  professional: {
    label: "Professional",
    description: "One app for coaches working with multiple athletes.",
    product: {
      id: "team", name: "Team", status: "planned",
      description: "A professional Motion app built around one account, organization, roster and Athlete identity system, with required Team Cloud for shared records and cross-device work.",
      detail: "Planned for coaches and rosters. Team Pitching, Team Hitting and Team Baseball are entitlement configurations inside this one app.",
    } satisfies MotionFamilyProduct,
    entitlements: [
      { name: "Team Pitching", description: "Pitching module" },
      { name: "Team Hitting", description: "Hitting module" },
      { name: "Team Baseball", description: "Both modules" },
    ],
    continuity: "Adding the second module keeps the same account, organization, roster, Athlete identities and Cloud data.",
    cloud: "Team Cloud will use finite, quota-aware storage. Exact plans and storage allowances are still to be decided.",
  },
  future: {
    title: "Further ahead",
    body: "Planned Dual View capture pairs two iPhones for reviewing two views of a pitch, with one phone controlling the Companion Camera. It is outside v1.2 and does not promise 3D reconstruction. Team productionization, Enterprise expansion and deeper Mechanics Lab work remain later directions.",
  },
  note: "Pitching is available as Asymmetri Motion. Hitting and Team describe the product direction; their final names and launch dates are not yet announced.",
} as const;

// Owner-approved vocabulary now verified in accepted Motion 1.2 (4), October 21, 2026.
// Scientific identities and event-specific definitions remain unchanged; see MOTION_PRODUCT_REVIEW.md.
export const motionMeasurements = {
  eyebrow: "By view and event",
  headline: "What Motion tracks",
  support: "Motion measures specific parts of the pitching delivery at repeatable moments. Tracking the same measurements across pitches helps you see how mechanics change over time, compare different periods, and return to the video behind every result.",
  groups: [
    { view: "Side View", event: "Front Foot Contact", items: [
      { title: "Stride Length", body: "Tracks the distance between the feet at Front Foot Contact relative to the pitcher's setup reference. Follow it across pitches to see how the stride changes from session to session or during different periods of training." },
      { title: "Front Leg Block", body: "Tracks the position of the lead leg when the front foot first lands. This gives you a repeatable look at how bent or extended the lead knee is as the pitcher moves into the final part of the delivery." },
      { title: "Trunk Tilt", body: "Tracks the position of the torso at Front Foot Contact using the relationship between the shoulders and hips. Follow it across pitches to see how trunk position at landing changes over time." },
    ] },
    { view: "Side View", event: "Ball Release", items: [
      { title: "Front Leg Block", body: "Tracks lead-leg position again at Ball Release. Comparing this with Front Foot Contact helps show how the lead leg changes between landing and release, while repeated measurements let you follow that pattern over time." },
      { title: "Trunk Tilt", body: "Tracks torso position at Ball Release. Together with the Front Foot Contact measurement, it gives you two repeatable snapshots of trunk position during an important part of the delivery." },
    ] },
    { view: "Back View", event: "Front Foot Contact", items: [
      { title: "2D Lateral Trunk Lean", body: "Tracks the side-to-side position of the torso at Front Foot Contact using the relationship between the shoulders and hips. Follow it over time to see whether trunk position at landing is changing." },
    ] },
    { view: "Back View", event: "Ball Release", items: [
      { title: "2D Shoulder–Upper Arm Angle", body: "Tracks the relationship between the shoulder line and the throwing upper arm at Ball Release. It gives you a repeatable way to follow how the upper arm is positioned as the ball is released." },
      { title: "2D Throwing-Side Shoulder–Wrist Orientation", body: "Tracks the direction from the throwing-side shoulder toward the wrist at Ball Release. Following this measurement across pitches can help reveal changes in the position and direction of the throwing arm at release." },
    ] },
  ],
  note: "For exact measurement methods and technical definitions, see Settings → About → Measurements in the app. Camera setup, event selection, and pose estimation can affect comparisons.",
} as const;

export const motion = {
  name: divisions.sports.product.name,
  path: divisions.sports.product.path,
  headline: "Measure. Track. Compare. Learn.",
  descriptor: "Pitching mechanics, tracked over time. For iPhone.",
  platform: "iPhone · iOS 17 or later",
  device: "iPhone",
  operatingSystem: "iOS 17 or later",
  releaseStatus: productStatusLabels[motionFamily.individual.products[0].status],
  releaseStatement: motionFamily.individual.products[0].detail,
  access: {
    path: "/motion/try",
    appStoreUrl: "https://apps.apple.com/us/app/asymmetri-motion/id6825059131",
    label: "Download on the App Store",
    eligibility: "iPhone · iOS 17 or later",
    note: "Available now. Opens the Apple App Store.",
  },
  metadata: {
    title: "Asymmetri Motion | Track Pitching Mechanics Over Time",
    description:
      "Motion v1.2 for iPhone: track pitching mechanics, study reference video, compare the same event and share selected evidence. Available now on the Apple App Store.",
  },
  icon: {
    src: "/brand/motion-pitcher.png",
    alt: "Asymmetri Motion icon: an illustrated pitcher in a high-knee windup, framed by a teal motion arc.",
    width: 1024,
    height: 1024,
  } satisfies SiteImage,
  socialImage: "/brand/motion-pitcher.png",
  introduction: {
    eyebrow: "Product",
    paragraphs: [
      "Record a pitch or import video from Photos. Choose the camera view and throwing arm, mark the important moments, and inspect the available projected 2D measurements.",
      "Build a pitching history with notes and recorded performance context. Study an authorized reference delivery, compare it with your own pitch at the same marked event, and preview selected evidence in a Pitch Review PDF before sharing.",
    ],
    link: { label: "Explore Asymmetri Motion", href: "/motion" },
  },
  hero: {
    eyebrow: "An Asymmetri Sports product · Motion v1.2",
    support:
      "Track pitching mechanics over time and return to the evidence behind each result. Study a reference delivery, compare the same moment, and bring better questions to your coach.",
    philosophy: "Motion gives you measurements and evidence. You and your coach decide what they mean.",
    link: { label: "How Motion works", href: "#how-it-works" },
  },
  gap: {
    eyebrow: "Why repeat the measurement?",
    headline: "Track what changes",
    items: [
      { title: "One pitch", body: "A measurement describes one observation: one pitch, a particular event, and the image you recorded." },
      { title: "Repeated pitches", body: "Repeating the same measurement makes differences visible. Keep the camera view and event selection as consistent as you can." },
      { title: "A history", body: "Investigate whether a difference persists, whether one pitch was an outlier, and what else changed during the same period." },
    ] satisfies ProductStep[],
    questions: "Has my Stride Length changed? Is my Front Leg Block different? Does my Trunk Tilt look consistent across several sessions? Start with a question, then inspect the pitches behind it.",
  },
  measurements: motionMeasurements,
  workflow: {
    eyebrow: "How it works",
    headline: "A loop you can return to.",
    steps: [
      {
        title: "Record or import",
        body: "Choose Record Pitch or Import Video from Photos. Back and Side View framing guides help you keep the pitcher in view. Optional Recording Setups reuse your view and guide choices.",
        note: "Direct recording uses supported 240 or 120 fps camera modes. Availability depends on the iPhone. A Recording Setup is guidance, not camera calibration.",
      },
      {
        title: "Mark the same meaningful events",
        body: "Confirm Camera View and Throwing Arm. Scrub and fine-adjust to Front Foot Contact and Ball Release; Side View also uses a Setup Reference. Choose and confirm each exact frame so you can revisit the same event across pitches.",
      },
      {
        title: "Measure",
        body: "Choose Analyze Pitch for the available on-device, projected 2D measurements. Results depend on the view, your inputs and visible landmarks. If several people appear, Pitcher Selection lets you identify the pitcher to analyze.",
      },
      {
        title: "Build history",
        body: "Repeat the workflow across comparable recordings. My Pitches keeps each observation with its video, marks, results and evidence.",
      },
      {
        title: "Compare",
        body: "Use Explore to inspect two pitches, follow a measurement over time or compare two periods. New investigations start with all saved history; narrow the dates when needed. Save a question as a Saved View to return to it.",
      },
      {
        title: "Look at performance and context",
        body: "Examine measurements alongside the velocity, pitch type, location and result you recorded. Ask what changed during the same period.",
      },
      {
        title: "Return to the evidence",
        body: "Open the contributing pitch, exact event frame and saved annotated image. Check the landmarks and reference lines behind a difference. Save evidence to Photos or share it deliberately.",
      },
      {
        title: "Learn with your coach",
        body: "Bring the observations to a conversation. You and your coach decide what they mean, what to investigate next and what to keep tracking.",
      },
    ] satisfies ProductStep[],
  },
  evidence: {
    eyebrow: "Behind a measurement",
    headline: "See where the number came from.",
    support:
      "A change in history is worth looking at closely. Follow a measurement back to its pitch, exact event frame, and the landmarks and reference lines used to calculate it.",
    chain: [
      { title: "Source video", body: "The pitch you recorded or imported." },
      { title: "Exact selected frame", body: "A specific image you can return to." },
      { title: "Human-confirmed moment", body: "The pitching moment you marked." },
      { title: "Projected 2D measurement", body: "Geometry from the video image." },
      { title: "Annotated evidence", body: "The landmarks and lines behind the result." },
      { title: "Pitch history", body: "Saved observations to revisit and compare." },
    ] satisfies ProductStep[],
    closing:
      "History stays connected to individual observations. Review the saved evidence before interpreting a pattern; if a source or evidence is unavailable, Motion shows that state.",
  },
  history: {
    eyebrow: "Your pitching history",
    headline: "From one pitch to a pattern.",
    support: "Explore is central to the work: follow your own measurements over time, then open the observations behind a difference.",
    items: [
      { title: "Compare two pitches", body: "Inspect a difference directly with A/B marked frames or a supported measurement. Open either pitch to review its evidence." },
      { title: "Follow a measurement over time", body: "Measurement history starts with all saved history. Narrow the date window and other filters to investigate a question, then check the individual pitches behind a chart or summary." },
      { title: "Compare periods", body: "Use Two periods to investigate what changed between earlier and later training dates. Save the question and its settings as a Saved View." },
    ] satisfies ProductStep[],
    note: "Saved Views retain their chosen date windows and filters. Keep the view, framing and event selection comparable. A date is not proof of a session, and a numerical difference alone does not establish improvement.",
  },
  performance: {
    eyebrow: "What changed with it?",
    headline: "Mechanics + performance",
    support: "Mechanics history becomes more useful when you can investigate what else was happening during those pitches.",
    items: [
      { title: "Add the context you know", body: "Record velocity and its source, pitch type, chart-relative pitch location and outcome in Pitch Context. These are manual entries; Motion does not derive ball speed or determine the outcome from video." },
      { title: "Look alongside the measurement", body: "Inspect recorded velocity and location with an exact measurement in Chart, Table or A/B comparison. Use supported context filters to narrow the pitches you are investigating. Leave unknown context unrecorded." },
      { title: "Ask a specific question", body: "Did Stride Length change during a period of increased recorded velocity? Do harder pitches show a different 2D Lateral Trunk Lean in Back View? Do pitches with different outcomes share an observable pattern?" },
    ] satisfies ProductStep[],
    note: "A relationship does not prove causation. Motion surfaces evidence for investigation. The athlete and coach decide what it means.",
  },
  study: {
    eyebrow: "Study and compare in v1.2",
    headline: "Study a reference. Compare the same moment.",
    items: [
      { title: "Notes and pitch context", body: "Keep Athlete Notes and Pitch Notes alongside your work. Add pitch type, reported velocity, chart-relative location and result yourself; these are recorded context, not video-derived measurements." },
      { title: "Reference Study", body: "Import authorized footage from Photos or Files into a separate Reference Library. Save and loop a delivery interval, step through the original frames, zoom for inspection, and add event marks, bookmarks and Reference Notes." },
      { title: "Compare With My Pitch", body: "Review one personal pitch alongside a Reference. Use independent playback or align their manually marked Front Foot Contact or Ball Release for linked review. Saved Comparisons keep the pair and settings, reopen paused, and require deliberate alignment." },
      { title: "Share a review", body: "Preview a Pitch Review PDF with your selected context, measurements and evidence. Notes, athlete display name and marked frames are included only when selected. Share Original Video is a separate action." },
    ] satisfies ProductStep[],
    note: "Reference comparison follows source-video time. Edited or slow-motion clips can differ from physical capture timing. References stay separate from your measurement history; Motion does not calculate the Reference subject’s biomechanics or identify an ideal delivery.",
    link: { label: "Learn Reference Study and comparison", href: "/tutorial#reference-study" },
  },
  limits: {
    eyebrow: "Before you interpret a result",
    headline: "Measurements and evidence, not a mechanics grade.",
    items: [
      { title: "Camera position matters", body: "Measurements describe projected 2D geometry in the video image. Camera position and perspective affect what you see. Motion does not produce anatomical 3D biomechanics or laboratory-calibrated measurements." },
      { title: "Landmarks can be missing", body: "Pose landmarks are estimates, and you confirm the pitching moments. Missing landmarks or unresolved ambiguity can leave a measurement unavailable. Motion does not fill the gap with an invented result." },
      { title: "A coach brings the context", body: "You and your coach interpret the evidence. Motion does not label mechanics good or bad, prescribe changes, predict injury or provide medical advice." },
    ] satisfies ProductStep[],
  },
  privacy: {
    eyebrow: "Storage and privacy",
    headline: "Your pitching record, on your iPhone.",
    paragraphs: [
      "No account is required. Pitch videos, optional Athlete Profile details, notes, context, analysis, References and Saved Comparisons are stored locally. Apple Vision performs pose analysis on the device.",
      "There is no app-owned advertising, tracking or analytics SDK, and no Asymmetri-operated upload or cloud-sync system for your local pitch records.",
      "Photos copies, iCloud, device backups and sharing follow the services and settings you use. You choose when to save or share annotated evidence; those separate copies have their own handling.",
    ],
    link: { label: "Read the Privacy Policy", href: "/privacy" },
  },
  coaching: {
    eyebrow: "At the next practice",
    audiences: [
      { title: "Pitchers", body: "See your work more clearly." },
      { title: "Coaches", body: "Inspect the evidence. Bring your judgment." },
      { title: "Parents", body: "Find context to support development alongside a coach." },
    ] satisfies ProductStep[],
  },
} as const;

export type UtilitySection = {
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  ordered?: boolean;
  closing?: readonly string[];
  link?: NavItem;
};

export type UtilityPageContent = {
  title: string;
  description: string;
  introduction: readonly string[];
  effectiveDate?: { label: string; value: string };
  contactLabel: string;
  related: NavItem;
  sections: readonly UtilitySection[];
};

export const motionPages = {
  privacy: {
    title: "Asymmetri Motion Privacy Policy",
    description:
      "How Asymmetri Motion handles local pitching videos and analysis, Apple services and sharing, website visits, TestFlight access requests, and support email.",
    effectiveDate: { label: "November 11, 2026", value: "2026-11-11" },
    introduction: [
      "Asymmetri operates Asymmetri Motion, a pitching video and motion-analysis app for iPhone. This policy distinguishes information in the app from website visits, TestFlight access requests, support email, and Apple or other services you choose to use.",
      "Asymmetri does not sell personal information.",
    ],
    contactLabel: "Privacy contact",
    related: { label: "Asymmetri Motion Support", href: "/support" },
    sections: [
      {
        id: "information-in-the-app",
        heading: "Information in the app",
        paragraphs: [
          "The app stores information on your iPhone for pitch review, organization and projected 2D analysis, including:",
        ],
        items: [
          "Videos you record or import and the pitch observations that organize them. Imported originals may contain audio and embedded metadata; the app also retains the selected Photos item's local identifier and date.",
          "Optional Athlete Profile information: name, date of birth, throwing arm, batting side, positions, and dated height and weight entries and corrections.",
          "Camera view, throwing arm, Setup Reference and event marks, pitcher selection, detected pose landmarks and confidence, projected 2D measurements and analysis history.",
          "Rendered, annotated evidence images, recording setups, saved views and preferences.",
          "Optional Athlete Notes and Pitch Notes, and manually entered Pitch Context such as pitch type, reported velocity and its source, chart-relative location and result. Explorer Saved Views retain your chosen review settings.",
          "Authorized footage imported from Photos or Files into a separate Reference Library, with optional user-entered metadata, study intervals, event marks, bookmarks and notes.",
          "Saved Comparisons containing the chosen personal pitch and Reference pair and comparison settings. These configurations do not duplicate videos or create measurement records for the Reference subject.",
        ],
        closing: [
          "Apple Vision processes analysis on your device. No account is required. The app has no Asymmetri-operated server-upload or cloud-sync feature for these records and does not send your videos, Athlete Profile or analysis records to Asymmetri for remote analysis.",
          "The app has no app-owned analytics SDK, advertising or tracking system, or crash-reporting SDK. It does not sell your locally stored app data. Local diagnostic messages may still be produced; Apple may handle system diagnostics under its own services and your settings.",
        ],
      },
      {
        id: "camera-photos-sharing",
        heading: "Camera, Photos, Files and sharing",
        paragraphs: [
          "Camera access enables rear-camera pitching video. Direct recording does not use the microphone; imported originals can contain audio.",
          "Photos access lets the app obtain your selected original video and copy it into app storage. After saving a recording locally, the app attempts to add a separate copy to Photos, subject to permission. You can also save annotated evidence to Photos. A failed Photos copy does not remove a locally saved pitch.",
          "Review Camera and Photos permissions in iOS Settings. Denying access can prevent the corresponding recording, import or Photos-save operation.",
          "Reference import from Files uses the system document picker and makes an app-owned local source copy. The selected file provider or Photos/iCloud may download an original according to that service's settings.",
          "Sharing sends an annotated image and its visible information to the recipient or service you choose through the system share sheet. Check the image before sharing; the recipient or service controls its copy.",
          "Share Analysis can create a temporary Pitch Review PDF from one personal pitch, selected context, current measurements and verified evidence. Individual notes, the athlete display name and marked frames are included only when you select them. Preview the report before sharing. Reference videos and Reference Notes are not included in personal Share Analysis.",
          "Share Original Video is a separate action. Sharing sends only the output you choose through the system share sheet; external services and recipients control their copies.",
        ],
      },
      {
        id: "apple-services-backups",
        heading: "Apple services and device backups",
        paragraphs: [
          "Photos may download selected originals from iCloud, Photos copies may sync through iCloud Photos, and app data may be included in device backups. These behaviors depend on Apple services and your device/account settings. The app does not exclude its data from ordinary device backups.",
          "Apple, backup providers and services you choose for sharing handle their copies under their own privacy practices. Asymmetri Motion does not control those copies or guarantee deletion when you remove something in the app.",
          "We use the analytics, crash and diagnostic information, ratings, reviews and customer feedback Apple makes available to operate, debug and improve Asymmetri Motion. The app includes no app-owned or third-party analytics or crash-reporting SDK. We do not use this information for advertising or profiling, or combine it with personally identifiable athlete information for those purposes. Apple handles information through its own services and privacy practices; some feedback you choose to send may include comments, contact details or screenshots.",
        ],
      },
      {
        id: "retention-deletion",
        heading: "Retention and deletion",
        paragraphs: [
          "App records remain locally until you delete the relevant records or remove the app's local data. Deleting a pitch removes it from My Pitches and deletes its app-owned video, marks, analysis history and annotated evidence. If file cleanup cannot finish, the app explains that files remain and offers Try Cleanup Again.",
          "Deleting a pitch does not delete your separate Athlete Profile or independent Photos, backup or shared copies. Profile corrections can retain earlier entries.",
          "Deleting a Reference removes that Reference and its app-owned source and study information; personal pitches and their scientific history remain separate. Deleting a saved Comparison removes its configuration without deleting either source. A saved Comparison can become unavailable if a source is missing; the app does not silently substitute another video. Notes and context can be edited through their own controls.",
          "Deleting the app and its local data removes records from that installation. Reinstalling alone does not guarantee recovery; restoring a backup may restore earlier data. A Photos video or exported evidence image does not preserve complete analysis history. These operations do not provide a secure-erasure guarantee.",
        ],
      },
      {
        id: "young-athletes",
        heading: "Children and young athletes",
        paragraphs: [
          "Asymmetri Motion is intended for pitchers, coaches and parents, including use involving youth athletes. Videos and profiles may include children or teenagers; the app processes those records locally in the same way as other pitch information.",
          "Parents, guardians and authorized adults should supervise recording and sharing involving minors. Only use footage you have permission to record, import or share. Do not send identifiable footage of a minor to support unless intentionally needed and authorized by the parent or guardian.",
        ],
      },
      {
        id: "website",
        heading: "The asymmetri.co website",
        paragraphs: [
          "The website provides public information, email links and a link to the Apple App Store. It has no site-owned analytics, advertising, marketing trackers, tracking pixels, or browser storage for tracking or profiling. It has no embedded signup or support form, visitor accounts, or website database. Site fonts and images are served locally. The Motion page loads an embedded YouTube player and its media from Google-controlled services. Following the App Store link connects you to Apple, whose terms and privacy practices apply.",
          "The website is hosted on a DigitalOcean server. Website hosting and server infrastructure may process standard technical request information, such as IP address, browser/request information, requested URLs and request times, as needed to deliver, operate and protect the website. This infrastructure processing is separate from the app's on-device records.",
          "We use website information only to operate and support the informational site, not for advertising, profiling, sale or sharing for unrelated purposes. Our DigitalOcean server has access/error logging and system/service logs. Exact total retention across the host, server and other infrastructure copies is not currently established. We do not promise a fixed deletion period for those logs.",
        ],
      },
      {
        id: "website-media",
        heading: "Website videos",
        paragraphs: [
          "The Asymmetri Motion product page displays an introduction from Asymmetri's YouTube channel. The embedded player loads automatically when you visit the page, connecting your browser to YouTube before you press Play. The video does not autoplay.",
          "The website uses YouTube's privacy-enhanced player at youtube-nocookie.com. YouTube and Google may process information such as your IP address, browser information and interactions when the player loads and when you play the video, and may use storage or serve advertising under their policies. Privacy-enhanced mode does not mean no data collection or advertising.",
          "Watch on YouTube opens the corresponding video on YouTube, where Google's policies apply. These website videos do not change the Motion app's local data handling. This is not a privacy policy for the BotSquad application.",
        ],
        link: { label: "Google privacy policy", href: "https://policies.google.com/privacy" },
      },
      {
        id: "testflight-access",
        heading: "Previous TestFlight access requests",
        paragraphs: [
          "Before the App Store release, the website linked to a Google Form for TestFlight requests. The website now links to the App Store. The earlier form requested your first and last name, email address, iPhone model and iOS version, and permission to contact you about beta access; your role in baseball was optional. Google processes form interactions under its own privacy practices.",
          "Responses are stored in Google Forms and a private Google Sheet. We use them to review device compatibility, manage invitations and follow up about installation or beta participation. This is not a marketing mailing-list signup. When inviting you through TestFlight, we provide your name and email address to Apple; Apple handles TestFlight under its own terms and privacy practices.",
          "Provide your own contact details. Parents or guardians requesting access for a young athlete should use their own details. Do not submit athlete footage, health information or a child's personal information through this form.",
          `You can withdraw your request or ask us to delete the access-request information we hold by emailing ${site.company.contactEmail}. Google and Apple control their own service records and copies.`,
        ],
        link: { label: "Google privacy policy", href: "https://policies.google.com/privacy" },
      },
      {
        id: "support-email",
        heading: "Support email",
        paragraphs: [
          "Support is provided by email at info@asymmetri.co using Gmail. Asymmetri Motion's owner is the only human operator with access to the support inbox. Email providers process correspondence under their own service terms and privacy practices.",
          "We use your email address, message and chosen attachments only to respond to support requests and debug reported issues. Start with a written description. You may provide redacted screenshots and relevant logs; remove unnecessary personal information. We request athlete video only when needed for the issue and when you are authorized to share it. Obtain parent or guardian authorization for identifiable footage involving a minor. Sending a video is not required to ask for help, and support permission does not authorize public reuse.",
          "Our support policy is to delete attachments within 30 days after the issue is resolved and message threads within 90 days after resolution. Where an attachment cannot be removed separately, we delete the containing message within the shorter period and retain only a necessary text summary for the remainder of the message-retention period. You can request deletion by emailing info@asymmetri.co; we verify that the request comes from the sender before acting. These periods describe our handling of the inbox and retained support copies, not guaranteed erasure from email-provider systems, independent backups or senders' copies.",
        ],
      },
      {
        id: "privacy-questions",
        heading: "Privacy questions and requests",
        paragraphs: [
          "For privacy questions, requests about information sent to us, or concerns about a child's information sent to support, email us with the subject “Asymmetri Motion privacy”. Describe the request without private athlete footage. We cannot remotely access or delete records held only in your app.",
        ],
        link: {
          label: site.company.contactEmail,
          href: `mailto:${site.company.contactEmail}`,
        },
      },
      {
        id: "policy-updates",
        heading: "Policy updates",
        paragraphs: [
          "We may update this policy as the app or our practices change. Updates will appear on this page with a revised effective date.",
          "November 11, 2026: Motion is available on the Apple App Store. Website download links replace the TestFlight request link. The previous-request disclosure and deletion contact remain available; app and support-email handling are unchanged.",
          "October 22, 2026: the Motion introduction player now loads when you visit the product page, before you press Play. Playback remains under your control. App, TestFlight and support-email handling are unchanged.",
          "October 21, 2026: added coverage for the external Google Form, private response sheet and TestFlight invitation follow-up. The app's local data handling and existing support-email policy are unchanged.",
          "October 6, 2026: added Motion 1.2 coverage for Notes, Pitch Context, References, Files import, Saved Comparisons and PDF/original-video sharing. Website, Apple-service and support-email handling remains unchanged.",
          "September 28, 2026: updated website coverage for optional, user-activated YouTube introductions and the Asymmetri Labs portfolio. The Motion app, Apple services and support-email handling described in the September 19, 2026 policy are unchanged.",
        ],
      },
    ],
  },
  support: {
    title: "Asymmetri Motion Support",
    description:
      "Help with Asymmetri Motion for iPhone: recording, import, notes, results, Reference Study, comparisons, sharing and local data.",
    introduction: [
      "Asymmetri Motion for iPhone helps you record or import pitching videos, mark key moments, inspect projected 2D measurements and keep notes beside saved evidence. You can also study authorized Reference footage and compare it with your own pitch.",
      "Results describe measurements projected from the video image. They are not anatomical 3D measurements, medical advice, injury diagnosis or automatic coaching.",
      "For help, email us with the details below. Response times may vary.",
    ],
    contactLabel: "Email support",
    related: { label: "Asymmetri Motion Privacy Policy", href: "/privacy" },
    sections: [
      {
        id: "getting-started",
        heading: "Getting started",
        link: { label: "Follow the complete interactive tutorial", href: "/tutorial" },
        ordered: true,
        items: [
          "From My Pitches, choose Record Pitch to record a new video, or Import Video to select one from Photos.",
          "Select Camera View and Throwing Arm. Back View is footage from behind the pitcher; Side View is footage from beside the pitcher.",
          "Follow the review steps to mark Front Foot Contact and Ball Release. Side-view analysis also uses a Setup Reference. Confirm the exact frames.",
          "Select the pitcher if the app asks you to.",
          "Choose Analyze Pitch. Available results depend on the view, inputs and visible landmarks.",
          "Review results and annotated evidence.",
          "Reopen saved pitches from My Pitches, or use Explore your pitches for supported measurement history.",
        ],
      },
      {
        id: "device-recording-requirements",
        heading: "Device and recording requirements",
        paragraphs: [
          "Motion supports iPhone with iOS 17 or later. Direct recording requires a supported rear wide-angle camera mode at 240 or 120 frames per second. The app selects from supported formats; not every iPhone supports every mode. If no suitable mode is available, use Photos import with a compatible video.",
          "Back View recording is recommended in portrait and Side View in landscape. Keep the full pitcher visible. Direct recordings are video-only; imported originals may contain audio.",
        ],
      },
      {
        id: "permissions",
        heading: "Camera and Photos permissions",
        paragraphs: [
          "In iOS Settings, find Asymmetri Motion's permissions, or use Privacy & Security → Camera / Photos. Allow Camera access for recording and Photos access for the selected import. With limited Photos access, include that video in your selection. Saving copies to Photos also requires permission to add items.",
          "Parental controls or device-management restrictions may require help from the person managing the device. Permission problems do not require deleting the app.",
        ],
      },
      {
        id: "import-troubleshooting",
        heading: "Import troubleshooting",
        items: [
          "Confirm the original video is still available in Photos and accessible to the app.",
          "For iCloud media, check your connection and allow the original to download. Check that your iPhone has space for a local copy.",
          "Retry after resolving access/download problems. If import still fails, send the exact error and video format details if known.",
        ],
      },
      {
        id: "recording-troubleshooting",
        heading: "Recording and Photos-copy troubleshooting",
        items: [
          "Check Camera permission and the high-frame-rate capability message. A permission change cannot add an unsupported camera mode.",
          "Keep storage available and wait for recording to finish saving before leaving. Follow any error or retry guidance shown.",
          "If a Photos copy fails, check Photos permission and storage. A pitch successfully saved in the app remains in My Pitches; the Photos copy is separate.",
        ],
      },
      {
        id: "unavailable-results",
        heading: "Unavailable measurements or results",
        paragraphs: [
          "Available results depend on Camera View, Throwing Arm, the required references/events, pitcher selection and visible landmarks. Review those inputs and confirm the exact frames. Keep the full pitcher visible in the video; a view or landmark that is not visible can limit which measurements are available.",
          "If a result is still unavailable, include the app's exact message and the steps you took in your support request.",
        ],
      },
      {
        id: "notes-context-sharing",
        heading: "Notes, Pitch Context and sharing",
        paragraphs: [
          "Open Athlete Notes from My Pitches, or Pitch Notes and Pitch Context from Pitch Details. Context is optional and manually entered. Motion does not measure ball velocity, and the location chart is a manual record rather than a calibrated plate measurement.",
          "From Pitch Details, choose Share Analysis to prepare and preview a Pitch Review PDF. Select individual notes, the athlete display name and marked frames only when you want them included. Share Original Video is separate. Review the output before choosing a recipient in the iOS share sheet.",
        ],
      },
      {
        id: "explore-history",
        heading: "Finding pitches in Explore",
        paragraphs: [
          "In v1.2, a new investigation and Reset View use All saved history. Options lets you narrow the date window, view, throwing side and supported context filters. Check the included count and the separate choice for pitches without a pitch date.",
          "A Saved View restores its saved date window and filters, including an older relative window. If expected pitches are missing, inspect those settings and the selected measurement or event before assuming data was lost.",
        ],
      },
      {
        id: "reference-study-compare",
        heading: "Reference Study and comparisons",
        paragraphs: [
          "Open References, choose Add Reference, select Photos or Files, add any optional metadata and Save. Open Study Reference to review the clip, choose a study interval, mark events, add bookmarks and keep notes. Use authorized clips only; a user-entered label does not verify identity or imply endorsement.",
          "In Study Reference, choose Compare With My Pitch and select one exact personal pitch. Review independently, or mark the same observable Front Foot Contact or Ball Release event on each side and select Align. Linked playback compares source clip time; edited or replay timing can differ from physical capture time.",
          "Saved Comparisons reopen paused and need deliberate alignment. Deleting a saved Comparison removes the configuration without deleting either source. If a source is missing or changed, follow the recovery message and preserve your notes and configuration. Do not delete or reinstall the app as the first troubleshooting step; send support the exact version/build and error, with private information removed.",
        ],
      },
      {
        id: "reporting-a-problem",
        heading: "Reporting a problem",
        paragraphs: ["Include these details in your email:"],
        items: [
          "iPhone model and iOS version.",
          "App version/build from app Settings.",
          "Steps to reproduce the problem.",
          "Expected behavior and actual behavior.",
          "Exact error text, if shown.",
        ],
        closing: [
          "Start with a written description. A screenshot can help, but screenshots and clips are optional. Remove unnecessary personal or private information before sending support material.",
          "Do not send private athlete footage unless it is intentionally needed to investigate the problem and you are authorized and comfortable sharing it. Obtain parent or guardian authorization for identifiable footage involving a minor. A video is not required to ask for help.",
          "Support is handled by the app owner through Gmail. Use written reports, redacted screenshots and relevant logs; provide athlete video only when needed and authorized. Our support policy deletes attachments within 30 days after resolution and message threads within 90 days, and honors verified sender deletion requests. See the Privacy Policy for provider-copy limits and further details.",
        ],
        link: {
          label: site.company.contactEmail,
          href: `mailto:${site.company.contactEmail}`,
        },
      },
      {
        id: "before-deleting",
        heading: "Before deleting or reinstalling",
        paragraphs: [
          "Pitches, Athlete Profile information, Notes, Pitch Context, marks, analysis history, References and Saved Comparisons are stored locally. Deleting the app and its data can remove them; reinstalling alone does not guarantee recovery. A Photos video or exported evidence image does not preserve the complete app history. Contact support before deleting or reinstalling as a troubleshooting step.",
          "Deleting a pitch does not delete independent Photos, backup or shared copies. For privacy questions or requests about information sent to support, use the privacy contact on our Privacy Policy page.",
        ],
        link: { label: "Read the Privacy Policy", href: "/privacy" },
      },
    ],
  },
} satisfies Record<"privacy" | "support", UtilityPageContent>;

export type TutorialMedia = SiteImage & {
  kind: "App screenshot" | "Instructional illustration";
  caption: string;
};
export type TutorialStep = {
  id: string;
  title: string;
  path?: "record" | "import";
  view?: "back" | "side";
  paragraphs: string[];
  items?: string[];
  note?: string;
  media?: string;
};
export type TutorialModule = {
  id: string;
  label: string;
  title: string;
  intro: string;
  steps: TutorialStep[];
};

const tutorialImage = (
  name: string, width: number, height: number, alt: string, caption: string,
  kind: TutorialMedia["kind"] = "App screenshot",
): TutorialMedia => ({ src: `/images/motion/tutorial/${name}`, width, height, alt, caption, kind });

export const tutorialMedia: Record<string, TutorialMedia> = {
  acquisition: tutorialImage("acquisition.png", 370, 246, "My Pitches actions: Explore your pitches, Import Video and Record New Pitch.", "The acquisition actions in My Pitches. Choose the path that matches your video."),
  backSetup: tutorialImage("back-setup.webp", 1536, 1024, "An upright phone on a tripod behind a full-body pitcher facing the throwing target.", "Back View: place the phone behind the pitcher. Portrait is recommended. Positioning illustration, not calibrated geometry or prescribed technique.", "Instructional illustration"),
  sideSetup: tutorialImage("side-setup.webp", 1536, 1024, "A horizontal phone on a tripod beside a pitcher, with room for the entire stride.", "Side View: record from beside the pitcher. Landscape is recommended. Leave room for the whole delivery.", "Instructional illustration"),
  framing: tutorialImage("framing-guides.svg", 960, 650, "Portrait Back and landscape Side framing rectangles, each with a dashed vertical centre line and a full-body figure inside.", "The framing guide uses a rectangle and dashed centre line. This diagram follows the current guide proportions; it is not an app screen or calibration tool.", "Instructional illustration"),
  sequence: tutorialImage("recording-sequence.svg", 960, 320, "Four physical recording stages: a steady phone, a pitcher throwing, waiting for saving, and reviewing the saved pitch.", "Set up, record the delivery, stop and wait, then review. Illustration of the physical sequence; phone screens are abstract.", "Instructional illustration"),
  cameraView: tutorialImage("camera-view.png", 370, 498, "Camera View step with Back View selected and the Next button.", "An existing Back View pitch. Confirm the camera position used for your own video."),
  throwingArm: tutorialImage("throwing-arm.png", 370, 431, "Throwing Arm step with Right selected, guidance for Unknown, and Back and Next buttons.", "Choose the pitcher's throwing arm, regardless of where the arm appears in the image."),
  marking: tutorialImage("mark-ffc.png", 370, 698, "Saved Front Foot Contact at exact frame 1,212 of 1,643, with playback, fine adjustment and Move Front Foot Contact controls.", "An existing FFC mark. The exact selected frame and the saved frame are shown separately. This screenshot does not prescribe an event frame for another video."),
  analyze: tutorialImage("analyze.png", 370, 418, "Pitch Mechanics summary showing three of three results up to date and the Analyze Pitch button.", "An existing pitch with current results. Viewing this screen does not run a new analysis."),
  result: tutorialImage("results-back.png", 346, 387, "A saved 2D Trunk-Segment Orientation result of 7 degrees toward image left, with a Details and Annotated Image link.", "One real saved 2D Lateral Trunk Lean result at Front Foot Contact. This earlier screen uses the technical label. The displayed value describes this image; it is not a target or grade."),
  evidence: tutorialImage("evidence.png", 315, 723, "The saved pitching frame annotated with trunk landmarks and a vertical reference, followed by Save to Photos and Share.", "The annotated evidence behind that result. The original image proportions, landmarks and saved value are unchanged."),
  explorer: tutorialImage("explorer-home.png", 370, 650, "Your pitching history with Review marked frames and Measurement history entry points.", "Start with the marked video frames or explore available measurements."),
  marked: tutorialImage("marked-history.png", 370, 690, "August 27 Front Foot Contact marks, List and Frames options, two saved pitch thumbnails and Choose A and Choose B buttons.", "Review the exact marks you saved. The number of marked pitches depends on the selected event and filters."),
  chooseB: tutorialImage("choose-b.png", 370, 580, "Choose pitch B sheet with one August 27 pitch already selected as A and another eligible August 27 FFC mark.", "Select a different pitch for B. Both sides compare the same marked event."),
  comparison: tutorialImage("comparison.png", 370, 661, "Two August 27 Front Foot Contact frames side by side, with Open A, Open B and Auto layout controls.", "A real pair with different camera views. The layout preserves image proportions; placing frames together does not make their perspectives equivalent."),
  chooser: tutorialImage("measurement-chooser.png", 370, 654, "The upper part of the measurement chooser, showing Back-view measures and the Side-view ankle-span ratio.", "Choose one measurement. This earlier screen shows part of the list with technical labels; use the view and event to select the result you want to track."),
  chart: tutorialImage("chart.png", 370, 571, "History Chart with individual recorded values in degrees and Chart, Table and Evidence tabs.", "2D Lateral Trunk Lean history in Chart. These are actual saved observations, not benchmark or ideal values."),
  table: tutorialImage("table.png", 370, 535, "History Table showing two dated retained pitches and their saved degree values.", "Table makes individual contributors readable. A pitch date and the date the video was added can differ."),
  questions: tutorialImage("questions.png", 314, 235, "Explorer question menu: History, Two pitches, Grouped summary and Two periods.", "Four ways to ask a descriptive question of supported saved history."),
  filters: tutorialImage("filters.png", 370, 520, "Explorer options for pitch dates, camera view and throwing side, with Cancel and Apply.", "Options narrow the included history. Apply confirms your changes; Cancel leaves the current question unchanged."),
  dates: tutorialImage("date-range.png", 319, 367, "Date choices: Last 7 days, Last 30 days, Last 90 days, All, Custom and pitches without a pitch date.", "Choose a relative window, a custom range, all dates or pitches with no known pitch date."),
  savedView: tutorialImage("save-view.png", 382, 310, "Save as New View dialog with an empty view name, Cancel and Save buttons.", "A Saved View remembers a question and its settings. Its results refresh from current history when reopened."),
  settings: tutorialImage("settings.png", 370, 470, "Settings with About, Privacy Policy and Support.", "Settings provides version information and links to privacy and support."),
  about: tutorialImage("about.png", 370, 275, "About showing Asymmetri Motion version 1.0 (1).", "App version and build help support investigate a problem. Your installed version may differ."),
};

export const tutorial = {
  path: "/tutorial",
  canonical: "https://www.asymmetri.co/tutorial",
  title: "Asymmetri Motion Tutorial",
  metadata: {
    title: "Asymmetri Motion Tutorial | Asymmetri Sports",
    description: "Learn to measure pitching mechanics, build history, compare changes with recorded performance context, and return to the video and evidence in Asymmetri Motion.",
  },
  introduction: "Measure. Track. Compare. Learn. Build a pitching history, investigate changes alongside recorded context, and return to the evidence with your coach. Follow the steps or jump to what you need.",
  disclosure: "For the Motion pitching workflow, available now on the Apple App Store. App screenshots are retained examples from earlier builds, used with the owner's permission. Physical setup images are instructional illustrations. Follow the written steps for current behavior; screen details and measurement labels may differ.",
  link: { label: "Follow the Motion tutorial", href: "/tutorial" },
  modules: [
    {
      id: "start", label: "Start", title: "Measure once. Build a history.",
      intro: "One measurement tells you about one pitch. Repeating the same measurement across comparable pitches lets you see whether something is changing.",
      steps: [
        { id: "what-motion-is-for", title: "What Motion is for", paragraphs: ["A history lets you investigate whether a change is consistent, whether one pitch was an outlier, and what else changed during the same period.", "Motion gives you measurements and evidence. You and your coach decide what they mean. It does not tell you how you should throw."] },
        { id: "your-first-pitch", title: "The workflow you will repeat", paragraphs: ["Start in My Pitches. Choose Record Pitch for a fresh recording, or Import Video for a video already in Photos. The recording button says Record New Pitch when you already have a pitch."], items: ["Record or import comparable pitches; confirm Camera View and Throwing Arm.", "Mark the same meaningful events, one exact frame at a time.", "Choose Analyze Pitch and inspect the result.", "Repeat to build your saved history.", "Explore changes in the same measurement over time.", "Compare those changes with the performance context you recorded.", "Return to each pitch’s video and evidence, then discuss what you see with your coach."], media: "acquisition" },
        { id: "before-you-start", title: "What you need", paragraphs: ["Use an iPhone running iOS 17 or later. Direct recording needs a supported high-frame-rate rear camera mode. Import is also a first-class path into the same review workflow.", "Keep the full pitcher visible, with enough light and space for the delivery. A steady camera and clear landmarks make review more useful. For comparisons, aim to repeat the camera position, framing and event-selection approach. Athlete Profile is optional; you can start with a video."], note: "Results are projected 2D measurements from video images. They are not 3D anatomy, injury predictions, ball velocity, mechanics grades or automatic coaching. A coach supplies the context." },
      ],
    },
    {
      id: "record-or-import", label: "Record or Import", title: "Start with a clear video.",
      intro: "Choose your acquisition path below. Both paths create a saved pitch that you can review in the same way.",
      steps: [
        { id: "record-back-view", title: "Back View: behind the pitcher", path: "record", view: "back", paragraphs: ["In My Pitches, choose Record Pitch (or Record New Pitch), then Back View. Position the phone behind the pitcher, looking toward the throwing target. Portrait orientation is recommended.", "Keep the phone steady and outside the throwing path. Leave space around the head, throwing hand and both feet throughout the delivery. Check the actual camera preview before starting."], media: "backSetup" },
        { id: "record-side-view", title: "Side View: beside the pitcher", path: "record", view: "side", paragraphs: ["Choose Side View and position the phone beside the pitcher, looking across the delivery. Landscape orientation is recommended. Orientation is guidance, not a calibration step.", "Include the clear starting stance and the whole stride through release. Keep the nose, both ankle/foot regions, throwing arm and full body visible. Avoid moving or zooming the camera between the starting stance and Front Foot Contact."], media: "sideSetup" },
        { id: "framing-guide", title: "Use the guide to keep room around the pitcher", path: "record", paragraphs: ["Use Show Guide or Hide Guide in the capture controls. The rectangle and dashed centre line help you compose the recording. Keep the full delivery inside the usable image; the guide does not detect the pitcher or measure physical distance.", "The preview uses the rear wide camera at fixed 1×. Motion prefers a supported 240 fps format, with 120 fps as the fallback. Available modes depend on the iPhone. If no suitable mode is supported, use Import Video."], media: "framing" },
        { id: "recording-setups", title: "Optional: save a Recording Setup", path: "record", paragraphs: ["Open the capture details menu to use Recording Setup. Save New Setup remembers the selected view and guide visibility. You can give it a name, return to it later, edit it or delete it. Recording without a saved setup is fine.", "A setup can specify Back View, Side View or Use Video Shape. Reusing it supplies app preferences for a new recording. You still need to put the phone in the intended physical position and check the preview each time."], note: "A saved Recording Setup does not store or reproduce the tripod position, camera perspective, distance, lens, zoom or frame rate. It does not calibrate measurements or change previously saved pitches." },
        { id: "record-and-save", title: "Record, stop, wait for the saved pitch", path: "record", paragraphs: ["Allow Camera access when asked. Start with the red recording control, record the delivery, then use the stop control in the same place.", "Wait while the video finishes saving. The pitch is saved locally in the app; the Photos copy is a separate step. If that copy fails, a successfully saved app pitch remains in My Pitches. Follow the message on screen before retrying."], note: "Direct recordings are video-only. An imported original may contain audio.", media: "sequence" },
        { id: "import-from-photos", title: "Import an existing video", path: "import", paragraphs: ["From My Pitches, choose Import Video and select the original pitching video in Photos. With limited Photos access, include that video in the items the app can access.", "If the original is in iCloud, allow it to download and keep enough free storage for the local copy. Wait for import to finish, then open the saved pitch.", "If the same Photos item is already imported, Open Existing Pitch returns to that observation. Use as New Pitch intentionally creates a separate observation with its own review history. This is a choice about that Photos item, not a search for all visually similar clips."], media: "acquisition" },
      ],
    },
    {
      id: "set-up-the-pitch", label: "Set Up the Pitch", title: "Confirm what this video shows.",
      intro: "Setup belongs to each saved pitch. Review the actual recording, even if a saved setup or profile supplied a starting value.",
      steps: [
        { id: "camera-view", title: "Confirm Camera View", paragraphs: ["Choose Back View for a camera primarily behind the pitcher, looking toward the target. Choose Side View for a camera beside the pitcher.", "An imported video's shape can suggest a starting choice, but portrait or landscape alone does not establish the real camera position. Correct it if needed. Other / Not sure has no supported normal measurement results."], note: "Choosing a view does not calibrate the camera. Each video is analyzed independently; Motion does not combine Back and Side recordings into a 3D view.", media: "cameraView" },
        { id: "throwing-arm", title: "Confirm Throwing Arm", paragraphs: ["Select Right, Left or Unknown for the pitcher in this video. Use the arm that throws the ball, not the side where it appears on screen.", "Unknown is allowed. Results that depend on throwing arm remain unavailable, while independent results can still be analyzed. A profile default helps with new pitches; it does not rewrite the saved choice on older ones."], media: "throwingArm" },
        { id: "review-inputs", title: "Return with Review Pitch Inputs", paragraphs: ["Use Next and Back to follow the Guided steps. Back View continues to Front Foot Contact and Ball Release. Side View includes Setup Reference first.", "From a saved pitch, Review Pitch Inputs takes you through the same sequence. Existing values and marks remain saved until you explicitly change them. After changing an input, check Results and choose Analyze Pitch when you want to update the affected analysis." ] },
      ],
    },
    {
      id: "mark-the-moments", label: "Mark the Moments", title: "Find the frame. Then confirm it.",
      intro: "You identify the important moments. The selected sample and the saved mark are separate until you use Set or Move.",
      steps: [
        { id: "setup-reference", title: "Side View: mark Setup Reference first", view: "side", paragraphs: ["Find the latest clear starting-stance frame before the visible forward stride begins. The nose, both ankle/foot regions and full body need to be visible, with consistent framing through Front Foot Contact.", "Confirm the exact frame with Set Setup Reference. It must precede FFC. This is a reference image for the Side-view ankle-span ratio, not an extra pitching event or a physical height calibration." ] },
        { id: "front-foot-contact", title: "Mark Front Foot Contact (FFC)", paragraphs: ["Look for the earliest visible frame where the lead foot or its footwear contacts the surface after the stride. The lead foot is the foot that lands toward the target.", "Use playback and the coarse scrubber to get close. Pause, then use Fine-adjust frame or the previous/next frame controls to inspect nearby samples. Wait for the exact frame to finish loading before confirming."], items: ["Check the exact-frame number and the image together.", "Release the slider before using Set Front Foot Contact.", "For an existing mark, Move Front Foot Contact replaces its location only when you confirm.", "Use Go To to revisit an existing saved mark without changing it."], media: "marking" },
        { id: "ball-release", title: "Mark Ball Release", paragraphs: ["Continue to Ball Release. Find the earliest visible frame where the ball is spatially separated from the throwing hand. Use the same coarse and fine controls, then Set Ball Release.", "If the ball or hand is obscured, inspect nearby exact frames carefully. Do not treat a blurred guess as a precise event. Better source footage may be needed. Motion does not make an authoritative automatic event choice for you."], note: "Set / Move is unavailable while dragging or loading an exact frame. Changing a mark can make affected results out of date; explicit Analyze Pitch updates eligible results. Old analysis history is retained." },
        { id: "pitcher-selection", title: "If more than one person is visible", paragraphs: ["When Motion asks for Pitcher Selection, identify the intended pitcher in the image. Draw or adjust the region around the expected delivery area, or choose the intended numbered candidate when offered. Make the selection conclusive before saving.", "Use Edit to revise the region or Clear to remove it. Then explicitly retry analysis if requested. A selection can fail if the intended person's landmarks are not clearly detected; selecting a region does not manufacture missing landmarks."], note: "Pitcher Selection is spatial subject disambiguation. It is not face recognition, verified athlete identity or cross-frame tracking." },
      ],
    },
    {
      id: "analyze", label: "Analyze", title: "Turn the confirmed inputs into results.",
      intro: "Analysis is an explicit action. Available results depend on view, marks, throwing arm, pitcher selection and visible landmarks.",
      steps: [
        { id: "what-should-i-track", title: "What should I track?", paragraphs: ["Choose a question and a measurement you can revisit at the same event. In Side View, track Stride Length at Front Foot Contact, and Front Leg Block and Trunk Tilt separately at Front Foot Contact and Ball Release. In Back View, track 2D Lateral Trunk Lean at Front Foot Contact and the two arm-related results at Ball Release.", "Keep the view and event the same when following a measurement over time. Front Foot Contact and Ball Release each have their own result. For exact measurement methods and technical definitions, open Settings → About → Measurements in the app."] },
        { id: "run-analysis", title: "Choose Analyze Pitch", paragraphs: ["At Results, check the Pitch Mechanics summary and choose Analyze Pitch. Let processing finish, then read the state of each result.", "Motion performs pose analysis on device. Eligible measurements can finish independently: one unavailable result does not mean every other result failed. Opening Results alone does not run a new analysis."], media: "analyze" },
        { id: "back-results", title: "Back View: three measurements by event", view: "back", paragraphs: ["These are measurements projected in the video image. Each belongs to a particular marked event."], items: motionMeasurements.groups.filter((group) => group.view === "Back View").flatMap((group) => group.items.map((item) => `${item.title} at ${group.event}: ${item.body}`)), note: "Camera setup, event selection, and pose estimation can affect comparisons.", media: "result" },
        { id: "side-results", title: "Side View: five measurements by event", view: "side", paragraphs: ["Side View uses the marked starting stance and events where each measurement requires them."], items: motionMeasurements.groups.filter((group) => group.view === "Side View").flatMap((group) => group.items.map((item) => `${item.title} at ${group.event}: ${item.body}`)), note: "Use the same view and event when comparing pitches. Technical methods and definitions are available in Settings → About → Measurements." },
        { id: "result-status", title: "Read the status before the number", paragraphs: ["Current results correspond to the saved inputs. If an input changed, review the affected result's status and analyze again. If a result is unavailable, follow its reason: missing marks, unknown throwing arm, ambiguous pitcher selection or missing landmarks may need attention.", "A failed new attempt does not make an older saved result a new success. Review the event, context and currentness before comparing values. No number is better than a number inferred from evidence that is not there." ] },
      ],
    },
    {
      id: "inspect-evidence", label: "Inspect Evidence", title: "A result should lead back to its evidence.",
      intro: "Use Details and Annotated Image to understand what contributed to a displayed value.",
      steps: [
        { id: "read-evidence", title: "Check the frame and its references", paragraphs: ["Open the result's evidence. Check that the marked event, camera view and intended pitcher match what you meant to analyze.", "Inspect the estimated landmarks and reference lines against the visible body. Read the projected value in that image's context. The ankle-span ratio uses two source frames, Setup and FFC; inspect both.", "The overlay makes the calculation inspectable. It does not guarantee that a pose estimate is correct. Occlusion, blur, perspective and event selection can change the result."], media: "evidence" },
        { id: "save-share-evidence", title: "Save or share deliberately", paragraphs: ["Save to Photos adds a copy of the evidence image, subject to Photos permission and storage. Share opens the native sharing options; choose the destination yourself.", "Review what the image includes before sending it. Share identifiable athlete footage only with appropriate permission. An evidence image is useful for discussion, but it is not a backup of the video, marks, profile or complete analysis history." ] },
        { id: "share-pitch-review", title: "Preview a Pitch Review PDF", paragraphs: ["From Pitch Details, choose Share Analysis. Choose the context, current measurements and evidence to include, then preview the Pitch Review PDF before using the system share sheet.", "Individual Athlete Notes and Pitch Notes, the athlete display name and marked frames are included only when selected. Reference videos and Reference Notes are outside this personal pitch report. Share Original Video is a separate action; review its destination and permissions too."] },
      ],
    },
    {
      id: "saved-pitches", label: "Saved Pitches", title: "Return to the original observation.",
      intro: "My Pitches is your local library. A saved pitch keeps its own video, setup, marks and analysis history.",
      steps: [
        { id: "reopen-pitch", title: "Open a saved pitch", paragraphs: ["Return to My Pitches and use the thumbnail and date to find the observation. Open it to revisit Results, evidence or Review Pitch Inputs. Use the saved mark's Go To action when you want to inspect its frame.", "Pitch Date can come from the source or a date you specify. An Added date means when the video entered the app, not necessarily when the pitch was thrown. Keep that distinction in mind when exploring development over time."], media: "acquisition" },
        { id: "pitch-context", title: "Record what else was happening", paragraphs: ["In the saved pitch’s details, open Pitch Context to add or edit the context you know: Pitch Type, Velocity with its unit and reported source, Pitch Location on the chart, and Pitch Result. Save your changes.", "Mechanics history becomes more useful when you can investigate what else was happening during those pitches. Record context consistently and leave unknown information unrecorded. These are manual entries; Motion does not measure ball velocity or automatically determine an outcome."] },
        { id: "athlete-pitch-notes", title: "Keep notes beside the evidence", paragraphs: ["Open Athlete Notes from My Pitches for general observations, or Pitch Notes from Pitch Details for one saved pitch. Add or edit the text, then Save; Cancel leaves the saved note unchanged.", "Notes record your observations and questions. They do not change a measurement or establish why a difference occurred. Select individual notes explicitly when you want them in a shared Pitch Review."] },
        { id: "keep-history", title: "Understand what is local", paragraphs: ["Two imports kept as separate observations have separate review histories. Changing one does not turn it into a revision of the other.", "Deleting a pitch removes that app observation and its local video, marks, analysis and evidence. It does not delete an independent Photos copy or the Athlete Profile. Use deletion only when you intend to remove that observation."], note: "Deleting or reinstalling the app can remove local history. A Photos video or exported evidence image does not restore the complete app record. Contact support before deleting or reinstalling as troubleshooting." },
      ],
    },
    {
      id: "explore-history", label: "Explore History", title: "Ask a question of your saved pitches.",
      intro: "Use your history to investigate what changed, whether it persisted, and what changed alongside it. Choose Explore your pitches from My Pitches to begin.",
      steps: [
        { id: "why-repeat-measurements", title: "Why repeat measurements?", paragraphs: ["One pitch can be an outlier. A history lets you look for consistency across several pitches and training dates before deciding what a difference means."], items: ["Has my Stride Length changed?", "Is my Trunk Tilt different now?", "Has my Front Leg Block changed between training periods?", "Did those differences occur during the same period my recorded velocity changed?", "Are the differences consistent across several pitches?"], note: "Compare the same measurement and event, then check the camera perspective and evidence behind the difference." },
        { id: "history-entry", title: "Choose frames or measurements", paragraphs: ["Review marked frames lets you revisit the exact moments you confirmed, including pitches without a usable measurement. Measurement history uses supported saved results and their evidence."], media: "explorer" },
        { id: "marked-frames", title: "Review the same event across pitches", paragraphs: ["In Review marked frames, choose Front Foot Contact, Ball Release or Setup Reference. Switch between List and Frames. The count tells you how many included pitches have a saved mark for that event.", "Open a row or Show frame to inspect the exact saved image. Change the date and context filters when you want a narrower set."], media: "marked" },
        { id: "choose-pair", title: "Choose A, then choose B", paragraphs: ["Use Choose A and Choose B to select two different pitches with the matching marked event. Replace either side to try another pair. The choices are temporary unless you save the view."], media: "chooseB" },
        { id: "compare-frames", title: "Inspect the pair and open the originals", paragraphs: ["Auto, Side by side and Stacked change the layout while preserving each image's proportions. Tap a frame to enlarge it and use Done to return.", "Open A or Open B returns to the original saved pitch. Use Back to return to the comparison. Select another matching event when both pitches have the needed mark."], note: "Compare framing before comparing movement. Different camera positions, views or marking decisions can create visual differences. A side-by-side layout does not make the recordings equivalent.", media: "comparison" },
        { id: "measurement-history", title: "Choose one measurement", paragraphs: ["Open Measurement history and choose a supported measure. Use the view and event names described in Analyze to choose the measurement you want to follow where saved records exist. An empty history can simply mean that no included pitch has an eligible result for that measure."], media: "chooser" },
        { id: "chart", title: "Chart: locate an observation", paragraphs: ["Use Chart to see the included recorded values across pitch dates. Touch a plotted item, or use Previous / Next, to choose an observation.", "Read the included count and context before interpreting the pattern. Large histories may be summarized into date bins; inspect the contributors and ranges instead of treating a summary as a new pitch."], media: "chart" },
        { id: "table-evidence", title: "Table and Evidence: inspect the contributors", paragraphs: ["Use Table for readable values, pitch dates and individual contributors. Open an observation to understand which pitch supplied it.", "Use Evidence to inspect the saved annotated image associated with the selected result. Return to the original pitch when you need the video or marked frame. If evidence or a source pitch is unavailable, follow the displayed state rather than assuming the missing item was included."], media: "table" },
        { id: "mechanics-and-performance", title: "Look at mechanics and performance together", paragraphs: ["Select an individual measurement in Chart, Table or Two pitches to inspect its recorded velocity, graphical pitch location, pitch type and result where available. For a grouped point, open an exact contributing pitch before treating its context as an individual observation.", "Use supported Pitch Context filters to compare the pitches relevant to your question. Ask whether a change in the measurement appeared during the same period as a change in recorded performance. Then return to the contributing pitch, marked frame and evidence."], note: "A relationship does not prove causation. Motion surfaces evidence for investigation; you and your coach decide what it means." },
        { id: "history-questions", title: "Choose the question", paragraphs: ["The question menu changes what you are investigating. These views describe recorded data; they do not estimate improvement or prescribe targets."], items: ["History: review individual observations over time.", "Two pitches: choose an exact A/B pair for one supported measurement.", "Grouped summary: compare groups using the available grouping, centre and weighting choices.", "Two periods: compare an earlier date interval with a later one; the earlier period must finish before the later period begins."], note: "A numerical difference requires compatible recorded meanings. If a difference is unavailable, inspect the reason and the individual evidence. Filtering cannot make incompatible records comparable.", media: "questions" },
        { id: "history-filters", title: "Narrow the recorded context", paragraphs: ["Open Options and choose Camera View and Throwing side filters. Apply confirms the draft choices; Cancel leaves the current view unchanged.", "For summaries, choose the centre, such as mean or median, and weighting. Each Pitch gives each included pitch weight. Each Pitch Date gives dates equal weight. A pitch date is not proof that all pitches came from one session."], media: "filters" },
        { id: "history-dates", title: "Set the date window", paragraphs: ["New investigations and Reset View start with All saved history. Choose Last 7 days, Last 30 days, Last 90 days, All or Custom when you want a particular window. Pitches without a pitch date have a separate choice. Check the date boundaries and the time zone used for the question.", "Saved Views keep their saved filters and date windows. Relative windows move with time; a custom range expresses specific dates. Inspect included pitch dates when a result or comparison seems unexpectedly empty."], note: "Angle differences use degrees. Differences between percentage-valued ankle-span ratios use percentage points. Neither unit makes a difference evidence of improvement.", media: "dates" },
        { id: "saved-views", title: "Save a question you want to revisit", paragraphs: ["Use the view controls to Save as New View, give it a useful name, and save. Reopen a Saved View to restore its question, filters, event and exact pitch selections where applicable.", "Update an existing view when you intend to replace its saved settings; Save as New keeps a separate view. Results refresh from current history, so a Saved View is not a frozen snapshot. Relative date windows stay relative. If a pinned pitch is no longer usable, select a replacement. Use Saved View actions to rename or delete a saved question; deleting a view does not delete its pitches."], note: "Camera position, event marking and pose estimation affect comparisons. A recorded difference is descriptive; discuss its meaning with a coach.", media: "savedView" },
        { id: "reference-study", title: "Study an authorized reference delivery", paragraphs: ["Open References, choose Add Reference, then select an authorized video from Photos or Files. Add optional information and Save. References have their own library and do not become personal pitches or measurement history.", "Open Study Reference. Optionally save a delivery interval and loop it, step through exact source frames, or zoom and pan for inspection. Add manual event marks, labelled bookmarks and Reference Notes to return to the moments and questions that matter. Full Source returns to the whole clip without rewriting the saved interval."] },
        { id: "compare-reference", title: "Compare a reference with one of your pitches", paragraphs: ["In Study Reference, choose Compare With My Pitch and select one exact saved personal pitch. Each video can be reviewed independently. To link playback, confirm the same observable Front Foot Contact or Ball Release on both sources, choose that event and Align.", "Save the comparison when you want to return to that pair and its settings. Saved Comparisons reopen paused and require deliberate alignment. Changing an event can require Re-align. If a source becomes unavailable, the app preserves the pair instead of silently selecting a different video; deleting a saved comparison removes its settings, not either source."], note: "This is video review aligned to manually marked events. Linked source time is not proof of synchronized physical capture, especially for edited or slow-motion footage. It does not calculate the Reference subject’s measurements." },
      ],
    },
    {
      id: "profile-and-settings", label: "Profile & Settings", title: "Keep useful context close.",
      intro: "Profile information and app settings support the workflow. They are not measurement calibration.",
      steps: [
        { id: "athlete-profile", title: "Optional Athlete Profile", paragraphs: ["Open Athlete Profile from My Pitches. Current fields include name, date of birth with derived age, throwing arm, batting side, and primary and secondary positions.", "Height and weight support dated entries in metric or imperial units. Use Add Entry for a new measurement date. Use Correct Entry to correct an existing entry; Earlier Entries lets you review retained history.", "Profile throwing arm can supply a default for new pitches. Confirm each pitch's saved value. Editing a profile does not retroactively alter old pitch inputs or calibrate the projected measurements."] },
        { id: "settings-help", title: "Settings, Privacy and Support", paragraphs: ["Open Settings from My Pitches. About shows the installed app and version. Privacy Policy explains data handling, and Support provides help and contact details.", "Pitches and profile information are local to the app. Saving or sharing a copy is a deliberate action; review the destination and the information included."], media: "settings" },
        { id: "app-version", title: "Find the version before reporting an issue", paragraphs: ["In Settings → About, note the version and build shown on your device. Include them with the iPhone model, iOS version, exact message and the steps that led to the problem."], media: "about" },
      ],
    },
    {
      id: "troubleshooting", label: "Troubleshooting", title: "Find the next useful check.",
      intro: "Open the category that matches what you see. Preserve your saved work while resolving the problem.",
      steps: [
        { id: "get-help", title: "When you need more help", paragraphs: ["Start with a written description of the problem, what you expected and the exact message shown. A video is not required to ask for help. Screenshots or clips are optional; remove unnecessary personal information and share only material you are authorized to send.", "Use the support page for more detailed guidance. Avoid deleting the app or local pitches as a routine fix." ] },
      ],
    },
  ] satisfies TutorialModule[],
  troubleshooting: [
    { id: "cannot-record", title: "I can't record", body: "Check Camera permission in iOS Settings and read the supported-camera message. Direct capture needs a compatible rear wide high-frame-rate mode. Permission cannot add unsupported hardware capability. Use Import Video if no suitable mode exists; keep enough storage and wait for saving to finish." },
    { id: "cannot-import", title: "I can't import", body: "Confirm that the original still exists in Photos and is included in limited access. For iCloud media, check the connection and wait for the original download. Check free storage, then retry. Use Open Existing Pitch if you meant to return to an already imported Photos item." },
    { id: "cannot-mark", title: "Set / Move or Analyze is unavailable", body: "Pause playback, finish dragging and wait for the exact frame to load. Confirm Camera View, Throwing Arm and required marks. Side View needs a Setup Reference before FFC. Follow the displayed readiness message and explicitly choose Analyze Pitch when ready." },
    { id: "unavailable-result", title: "A result is unavailable or out of date", body: "Read the individual result's reason. Confirm its event, view, throwing arm and visible landmarks. Review Pitcher Selection if requested. After changing inputs, explicitly analyze again. A missing landmark or unsuitable view may require a clearer source video; do not substitute an invented value." },
    { id: "multiple-people", title: "More than one person is visible", body: "Use Pitcher Selection when prompted. Adjust the region or choose the intended candidate, then save and explicitly retry. Edit or Clear a prior selection if needed. A spatial selection is not identity recognition and cannot guarantee a usable pose." },
    { id: "photos-save-failed", title: "The Photos copy or evidence export failed", body: "Check permission to add to Photos and available storage, then follow the retry message. A pitch successfully saved in My Pitches is separate from its Photos copy. Check the library before assuming that a Photos error lost the local pitch." },
    { id: "permission-problem", title: "I need to change a permission", body: "In iOS Settings, find Asymmetri Motion or use Privacy & Security → Camera / Photos. Enable the needed access; limited Photos access must include the chosen video. Parental controls or managed-device restrictions may require the device manager's help. You do not need to delete the app to change permissions." },
    { id: "empty-history", title: "History, evidence or a comparison is missing", body: "Check the event or measurement, date window, camera view, throwing side and included count. Include unknown pitch dates if relevant. The chosen pair needs matching marks or compatible measurement records. Reopen each original pitch to inspect its saved inputs and current result. Replace missing Saved View selections when asked." },
  ],
} as const;

// Umbrella homepage, division copy and optional introduction media.
export const home = {
  metadata: {
    "title": "Asymmetri | Build an Asymmetric Advantage",
    "description": "Technology for outsized capability. Explore Asymmetri Sports and Asymmetri Labs, our two divisions for sports technology and open-source experiments.",
    "socialHeadline": "Build an asymmetric advantage.",
    "socialSupport": "Technology for individuals and small teams."
  },
  origin: {
    eyebrow: "It began in baseball",
    headline: "A phone camera, and a lot of replaying.",
    body: "As a coach, I started recording pitches in slow motion and comparing them frame by frame. The useful part was looking at the same moment with a player. The slow part was finding it again. That experience led to Motion.",
    attribution: "From the founder",
    link: { label: "Read the story", href: "/sports#story" },
    caption: "Pitching is where our work began.",
  },

  divisionHeading: "Two divisions. One Asymmetri.",
  hero: {
    eyebrow: "Asymmetri.co",
    headline: "Build an asymmetric advantage.",
    support:
      "Technology that gives people and small teams more capability with the resources they already have.",
    about: { label: "Why Asymmetri", href: "/about" },
  },
} as const;

export const sportsNavigation: NavItem[] = [
  { label: "Story", href: "/sports#story" },
  { label: "Approach", href: "/sports#approach" },
  { label: "Motion", href: "/motion" },
  { label: "Contact", href: "/sports#contact" },
];

const atlasPortrait: SiteImage = { src: "/images/botsquad/atlas.webp", width: 384, height: 384, alt: "Illustrated portrait of Atlas, a BotSquad AI worker." };
const mayaPortrait: SiteImage = { src: "/images/botsquad/maya.webp", width: 384, height: 384, alt: "Illustrated portrait of Maya, a BotSquad AI worker." };

export const botsquad = {
  name: divisions.labs.product.name,
  path: divisions.labs.product.path,
  eyebrow: "Asymmetri Labs / Open-source experiment",
  headline: "What if your AI assistants could work as a team?",
  descriptor:
    "BotSquad is an open-source experiment in building persistent teams of AI workers. Give the team a goal, let workers talk, research, divide up work, build and review results, and keep the context around for next time.",
  status: "Experimental · Open source · Self-hosted",
  licenseUrl: "https://github.com/eugenelin89/bot_messenger/blob/main/LICENSE",
  licenseNote: "MIT licensed. Source, setup instructions and validation records are public.",
  metadata: {
    title: "BotSquad | Open-Source Persistent AI Teams",
    description:
      "An Asymmetri Labs experiment in persistent AI teams. Explore workers, conversations, research, software projects and reviews in a self-hosted Ubuntu workspace.",
  },
  source: {
    label: "View source on GitHub",
    href: "https://github.com/eugenelin89/bot_messenger",
  },
  gettingStarted: {
    label: "Set up BotSquad",
    href: "https://github.com/eugenelin89/bot_messenger#set-up-a-brand-new-botsquad-server",
  },
  whitePaper: {
    label: "Read the technical white paper",
    href: "https://github.com/eugenelin89/bot_messenger/blob/main/docs/WHITEPAPER.md",
  },
  roadmapLink: {
    label: "See the roadmap",
    href: "https://github.com/eugenelin89/bot_messenger/blob/main/docs/product/ROADMAP.md",
  },
  navigation: [
    { label: "Explore BotSquad", href: "#explore-botsquad" },
    { label: "The idea", href: "#the-goal" },
    { label: "Meet the team", href: "#how-it-works" },
    { label: "What works", href: "#capabilities" },
    { label: "An example", href: "#example" },
    { label: "Try it", href: "#availability" },
  ] satisfies NavItem[],
  goal: {
    eyebrow: "The experiment",
    headline: "The goal: an AI team, not a pile of chats.",
    problem:
      "One chat has the research. Another has the plan. A third has the code. You move context between them, remember who is doing what, and collect the results. The human becomes the coordinator.",
    ambition:
      "We’re exploring how much of that coordination can live inside the system. The long-term goal is a team that can understand a goal, investigate, discuss alternatives, divide up bounded tasks, review its work and return to the problem later.",
    boundary: "The human remains in control of the authority the team has.",
  },
  workerModel: {
    headline: "The workers stick around.",
    body:
      "Atlas is still Atlas tomorrow. Maya is still Maya. Their roles, conversations, tasks, decisions and work stay in BotSquad even when no AI model is running. When work arrives, the system can wake a worker with the relevant context.",
    continuity: "A Codex session can stop or be replaced without replacing the worker.",
    retained: ["Identity & role", "Conversations & tasks", "Artifacts & history"],
    runtime: "Model sessions come and go. The worker remains.",
  },
  team: {
    headline: "Meet BotSquad",
    owner: "You",
    ownerRole: "Set the goal and boundaries",
    lead: { name: "Atlas", portrait: atlasPortrait, role: "CEO", body: "Coordinates goals and decisions." },
    branches: [
      { name: "Maya", portrait: mayaPortrait, role: "Product Manager", body: "Turns ideas into questions and specifications.", reports: [] },
      { name: "Turing", portrait: { src: "/images/botsquad/turing.webp", width: 384, height: 384, alt: "Illustrated portrait of Turing, a BotSquad AI worker." }, role: "CTO", body: "Works through technical direction.", reports: [
        { name: "Linus", portrait: { src: "/images/botsquad/linus.webp", width: 384, height: 384, alt: "Illustrated portrait of Linus, a BotSquad AI worker." }, role: "Engineer", body: "Builds within an assigned scope." },
        { name: "Ada", portrait: { src: "/images/botsquad/ada.webp", width: 384, height: 384, alt: "Illustrated portrait of Ada, a BotSquad AI worker." }, role: "Engineer", body: "Builds a separate part in parallel." },
        { name: "Grace", portrait: { src: "/images/botsquad/grace.webp", width: 384, height: 384, alt: "Illustrated portrait of Grace, a BotSquad AI worker." }, role: "Reviewer", body: "Independently reviews submitted work." },
      ] },
      { name: "Scout", portrait: { src: "/images/botsquad/scout.webp", width: 384, height: 384, alt: "Illustrated portrait of Scout, a BotSquad AI worker." }, role: "Researcher", body: "Investigates public information when granted.", reports: [] },
      { name: "Nix", portrait: { src: "/images/botsquad/nix.webp", width: 384, height: 384, alt: "Illustrated portrait of Nix, a BotSquad AI worker." }, role: "DevOps", body: "Coordinates worker infrastructure with human approval.", reports: [] },
    ],
  },
  capabilities: {
    headline: "What can BotSquad actually do?",
    items: [
      { title: "Talk", body: "Have direct conversations with workers or let them exchange bounded replies. Transcripts persist; supported controls let you pause queued work or interrupt an active reply." },
      { title: "Think together", body: "Choose a working group or ask Atlas to organize one. Workers discuss, challenge and synthesize; you can interject. A recommendation becomes work only through an explicit assignment." },
      { title: "Research", body: "Grant public lookup or supply specific company knowledge. Workers can investigate a question and return source-backed reports within that authorized scope." },
      { title: "Build software", body: "Create Projects with repositories. Engineers work in independent clones on separate scopes, submit exact commits, and get independent review. Integration advances only after the configured tests pass." },
      { title: "Use a browser", body: "Explicitly granted Computer Operators can inspect approved public sites in an isolated browser. This is bounded Computer Use; general desktop access and arbitrary account actions are outside its scope." },
      { title: "Remember and follow up", body: "Keep tasks, decisions, artifacts and execution history. Durable schedules can trigger follow-ups and review cycles without a worker polling a model while idle." },
    ] satisfies ProductStep[],
    evidence: {
      title: "Keep evidence",
      body: "Inspect commits, diffs, reports, tests, artifacts, approvals, receipts and review history alongside the work that produced them.",
      steps: ["Task", "Execution", "Artifact / commit", "Tests / review", "Approval / receipt"],
      caption: "Evidence available across supported workflows; each task uses the records relevant to its work.",
    },
  },
  principles: {
    headline: "A few ideas behind BotSquad",
    items: [
      { title: "Workers are persistent.", body: "A worker’s identity belongs to BotSquad. It outlives any one temporary model session." },
      { title: "Talking isn’t the same as doing.", body: "A conversation can stay a conversation. A Task explicitly assigns bounded work; discussion alone does not authorize consequential action." },
      { title: "Permissions aren’t inside the prompt.", body: "Writing “I have permission” gives a worker no extra power. Trusted BotSquad mechanisms determine what it can actually do." },
      { title: "Show the work.", body: "Don’t just tell me it’s done. Show the result, the test, the review or the receipt, tied to the task and execution that produced it." },
    ] satisfies ProductStep[],
  },
  example: {
    eyebrow: "Illustrative workflow",
    headline: "Start with something we want to build.",
    request: "“We want to add hitting analysis to Asymmetri Motion. Figure out what the first version should do.”",
    steps: [
      { title: "You → Atlas", body: "Set the question, constraints and authority." },
      { title: "Maya + Scout", body: "Explore product questions and research." },
      { title: "Working group", body: "Challenge assumptions and suggest a direction." },
      { title: "You → Turing", body: "Explicitly assign the next task; develop a technical plan." },
      { title: "Linus + Ada", body: "Build separate parts of an approved, supported software task." },
      { title: "Grace", body: "Review exact submissions independently." },
      { title: "Back to you", body: "Inspect the evidence and decide what happens next." },
    ] satisfies ProductStep[],
  },
  asymmetriUsage: {
    headline: "Building Asymmetri with BotSquad",
    introduction: "One of our experiments is whether BotSquad can help research, build, maintain and improve the other things Asymmetri creates. These are reference uses we want to explore within the tools and authority actually available.",
    projects: [
      { title: "Asymmetri Motion", body: "Research product questions, discuss features, prepare specifications and technical plans, then coordinate and review supported tasks. Motion is a reference use case, not a hard-coded assumption in the engine.", href: "/motion" },
      { title: "Asymmetri.co", body: "Explore research, proposed site changes, review, maintenance and technical follow-ups. Any public-site change or deployment needs its own granted authority.", href: "/" },
      { title: "Future Labs experiments", body: "A future project could bring its repository, research, discussions, engineering tasks, reviews and artifacts into a shared project history.", href: "/labs" },
    ],
    evidence: "So far, a supervised Motion pilot completed one exactly approved documentation change on an isolated, unmerged branch, recorded the result and ran a scheduled review. It did not change the app or prove a business improvement.",
    closing: "The bigger experiment is whether BotSquad can help Asymmetri build Asymmetri.",
  },
  gettingStartedSteps: [
    { title: "Choose an Ubuntu host", body: "Use a machine or VPS you control. Follow the repository’s current host requirements." },
    { title: "Clone and bootstrap", body: "Clone the source on your workstation. Run the checked-in bootstrap and complete the service’s Codex sign-in." },
    { title: "Open your private workspace", body: "Connect through an SSH tunnel, then open BotSquad in your browser." },
    { title: "Give the team some work", body: "Talk to a worker, explicitly assign a task or start a working group. Inspect the result and decide what comes next." },
  ] satisfies ProductStep[],
  underTheHood: {
    headline: "Under the hood",
    body: "BotSquad runs as an always-on service on an Ubuntu machine you control. The browser workspace stays private and currently uses an SSH tunnel. There is no hosted SaaS login or native iOS app.",
    stack: ["TypeScript", "Node.js", "SQLite", "Codex", "Git", "Linux", "HTTP / SSE"],
    privacy: "Coordination state lives on your host. Configured external model services may receive the bounded task context needed for execution. Self-hosted does not mean entirely offline inference.",
  },
  roadmap: {
    headline: "Where we’re going",
    today: { title: "Today", body: "Persistent workers, conversations, working groups, granted research, bounded engineering and browser tools, review and scheduled follow-ups. Experimental, with supervised validation and clear limits." },
    focus: { title: "Current focus", label: "Personal Operator / Daily Driver", body: "Right now we’re focusing less on adding features and more on making one BotSquad dependable, understandable and pleasant enough to use every day. Recent work improved scheduling, startup and the view of what needs the owner’s attention." },
    later: { title: "Later, if useful", body: "Easier private remote access, multiple isolated companies, company-to-company collaboration, federation between separate HQs and more tool integrations remain possible directions. Real use will decide what comes next; these are deferred, not commitments." },
  },
  control: {
    headline: "You’re still in charge.",
    body: "AI workers can make mistakes. BotSquad separates reasoning from authority. You decide which tools and capabilities the team has; protected actions can require explicit approval. A broad goal does not grant permission to publish, change infrastructure or act on external accounts.",
  },
} as const;

const labsProjects: readonly LabsProject[] = [
  {
    name: gisApps.name,
    description: gisApps.description,
    status: gisApps.status,
    detail: { label: `Explore ${gisApps.name}`, href: gisApps.path },
  },
];

export const labs = {
  ...divisions.labs,
  metadata: {
    title: "Asymmetri Labs | A Playground for Ideas",
    description:
      `Asymmetri Labs is our playground for open-source experiments. Explore ${gisApps.name}, including interactive university campuses and cities.`,
  },
  headline: "A playground for ideas.",
  introduction:
    "This is where we experiment, prototype, and build things we're curious about.",
  openSource: "Everything we build in Labs is open source.",
  projectsHeading: "Currently playing with",
  projects: labsProjects,
  closing: "More experiments will show up here when they're worth sharing.",
} as const;

export const botsquadResearch = {
  ...botsquadStructure.research,
  metadata: {
    title: 'BotSquad Research | Asymmetri Labs',
    description: 'Research projects within BotSquad. Explore how persistent AI teams investigate questions, discuss evidence and make decisions, starting with BotSquad Trade.',
  },
  headline: 'Research with the work in view.',
  introduction: 'BotSquad Research brings together projects that study how persistent AI teams investigate questions, discuss evidence and make decisions.',
  relationship: 'A research area within BotSquad, an Asymmetri Labs project.',
  projectsHeading: 'Research projects',
  project: {
    ...botsquadStructure.investment,
    description: 'Follow an AI team’s research, discussions and trade decisions. Inspect the records behind its work and how the portfolio develops.',
    action: 'Explore BotSquad Trade',
  },
  closing: 'Each research project keeps its questions, methods and published evidence together.',
} as const;

export const botsquadDirectory = {
  headline: 'Explore BotSquad.',
  introduction: 'Research is one area of the BotSquad project. Ask is the place for questions about the project and its work.',
  research: 'Projects that examine how AI teams work, starting with BotSquad Trade.',
  ask: 'A place for general questions and questions about published research or decisions. Questions are not open yet.',
} as const;

export const about = {
  metadata: {
    title: "Eugene Lin | AI workforce consultant in British Columbia | Asymmetri",
    description:
      "Meet Eugene Lin, a Metro Vancouver consultant with experience in financial systems integration, conversational AI and building Asymmetri Motion.",
  },
  eyebrow: "Why Asymmetri",
  headline: "It started with time spent watching pitches.",
  introduction:
    "As a baseball coach and division coordinator, I recorded deliveries on my phone and went through them frame by frame. We would try a small adjustment, record again and compare. It helped us see things we could talk about at practice.",
  meaning:
    "Getting useful information out of those recordings took time. That led to Motion, and to the question behind Asymmetri. What could someone do if the tools they already had were a little more useful?",
  principles: [
    {
      title: "Begin with a real task",
      body: "A pitch to review. A piece of software to build. Start there, and make the tool useful for the person doing it.",
    },
    {
      title: "Show how a result was reached",
      body: "Keep the source close to the result, whether that’s a video frame or an AI worker’s notes. Make it possible to check.",
    },
    {
      title: "Leave room for judgment",
      body: "A coach knows things a camera cannot. A person reviewing AI work can question its assumptions. The tool should help them make that call.",
    },
  ] satisfies ProductStep[],
  origin:
    "Asymmetri is named for the idea that a small team can find an advantage without simply getting bigger. That idea connects my consulting work with two independent collections. Asymmetri Sports is home to Motion. Asymmetri Labs is where I explore open-source experiments such as BotSquad.",
} as const;

export const motionGallery = {
  eyebrow: "Inside the design process",
  headline: "Earlier Explorer sketches",
  description:
    "These early Explorer design studies show the thinking behind asking a question of saved pitching history, then returning to it. They are concept illustrations with synthetic content, not current app screenshots or scientific validation. For the current workflow, see the Motion tutorial.",
  images: [
    {
      src: "/images/motion/explorer-home-concept.webp",
      width: 523,
      height: 1106,
      alt: "Early Explorer design concept with options to explore observations, compare pitches and compare periods; synthetic content.",
      caption: "Explorer entry concept · September 2026",
    },
    {
      src: "/images/motion/explorer-saved-views-concept.webp",
      width: 523,
      height: 1106,
      alt: "Early Saved Views design concept showing two illustrative saved questions; not a current app capture.",
      caption: "Saved questions concept · September 2026",
    },
  ] satisfies (SiteImage & { caption: string })[],
} as const;

export const mediaDisclosure = {
  notice:
    "This player connects to YouTube when the page loads. Google's privacy policy applies.",
  privacy: {
    label: "Google privacy policy",
    href: "https://policies.google.com/privacy",
  },
  website: {
    label: "About website videos and privacy",
    href: "/privacy#website-media",
  },
};

export const youtubeChannel = {
  href: "https://www.youtube.com/@Asymmetri",
  label: "Asymmetri on YouTube",
  description: "Explore videos from Asymmetri on our official channel.",
} as const;

// Publisher verified against YouTube's public metadata on October 21, 2026.
// Only embed videos published by youtubeChannel; see docs/ASSET_MANIFEST.md.
export const introductions = {
  motion: {
    product: "Asymmetri Motion",
    videoId: "nEv9nJO83NM",
    source: "https://youtu.be/nEv9nJO83NM",
    headline: "A quick look at Motion",
    description:
      "This short introduction gives a feel for Motion, now available on the App Store. The workflow and measurement limits are explained below.",
    tone: "motion",
  },
} as const;

export type Introduction = (typeof introductions)[keyof typeof introductions];

export const investmentArchive = {
  title: "Trade evidence archive",
  description: "Reports, discussions and the exact evidence behind a BotSquad paper-trading experiment.",
  empty: "No verified trade experiment is available in this view. No activity or portfolio result is inferred. Visitor questions remain unavailable.",
  synthetic: "Synthetic demonstration — not live trading or real worker activity",
  notice: "This is a BotSquad paper-trading experiment. No real money or securities are traded. Published analysis may be wrong and is not personalized trading advice. Prices and updates may be delayed.",
};

export const tradeGuide = {
  href: '/botsquad/trade/guide',
  navLabel: 'Trade guide',
  action: 'How the Trade experiment works',
  title: 'How BotSquad Trade works',
  description: 'A technical guide to the AI team, daily research and decision process, portfolio accounting, public evidence and recovery limits of BotSquad Trade.',
  eyebrow: 'BotSquad Research / Trade / Technical guide',
  introduction: 'Follow the experiment from a research question to a reviewed decision, a portfolio record and the public archive.',
  date: '2026-10-15',
  dateLabel: 'October 15, 2026',
} as const;

export const hqGuide = {
  href: '/botsquad/trade/hq-guide',
  navLabel: 'HQ guide',
  action: 'Learn to use BotSquad HQ',
  title: 'Using BotSquad HQ',
  description: 'Learn the current HQ navigation, assign a first task, follow employees and results, then investigate Trade evidence with a dated incident walkthrough.',
  eyebrow: 'BotSquad Research / Trade / HQ guide',
  introduction: 'Start a task, follow your team and read the result. Then trace Trade activity through its recorded evidence.',
  date: '2026-10-16',
  dateLabel: 'October 16, 2026',
} as const;

// Published public worker identities; no name-based or remote image lookup.
export const investmentWorkerPortraits: Readonly<Record<string, SiteImage>> = {
  '3b81014148920905b6ce846a8be85edd27699686b8158f2c': atlasPortrait,
  'b4ddaf4429ff30919a6e8bd2d4fcd049b10a573654749f96': mayaPortrait,
};

export const investmentShowcase = {
  deskTitle: 'Live Trading Desk',
  portfolio: {
    historicalCloseLimitation: 'Owner amendment inv-real-close-recovery-v1: 2026-10-14 uses prospective regular CLOSE. Benchmark is cash then SPY at that close, not full-period buy-and-hold. Historical telemetry gap remains disclosed.',
    benchmarkComparison: 'The benchmark uses cash before the October 14, 2026 close and SPY thereafter, rather than full-period buy-and-hold.',
  },
  headline: 'BotSquad Trade',
  introduction: 'What the team decided, why it decided, and what happens next. Follow the paper portfolio and open the evidence behind each decision.',
  status: {
    title: 'Experiment Status',
    runState: 'Run state',
    dataFreshness: 'Data freshness',
    lastPublication: 'Last publication',
    unavailableValue: 'Unavailable',
    freshnessLabels: { fresh: 'Current', stale: 'Stale', unknown: 'Unknown', market_closed: 'Market closed' },
    activityScope: 'Run state does not indicate current employee or trading activity.',
    unavailable: 'Run state unavailable',
    notPublished: 'Not published',
    freshness: 'Archive freshness',
    publisherContact: 'Last publisher contact',
    nextReview: 'Next published review',
    reviewScope: 'Review times are shown only when included in the loaded public records.',
    contactScope: 'Publisher contact does not establish employee activity or market freshness.',
    marketUnavailable: 'Market freshness is unavailable in the public archive.',
  },
  ask: 'Eventually, one relevant BotSquad employee will answer questions about the project, research or a particular decision. Actual employee responses are not yet enabled. This preview accepts no questions.',
  discovery: {title:'Trade showcase',body:'Inspect published research, decisions and paper-portfolio history. Each run identifies its methodology and evidence mode; synthetic demonstrations remain clearly labelled.',href:'/botsquad/trade'},
  methodologyIntroduction: 'Read these rules alongside the selected run’s original configuration, published amendments and limitations. Describing a method does not establish that a run is active or that market observations have been published.',
  observed: 'Observed market data · modeled paper results · no real trades',
  methodologyLimits: 'The selected run’s original configuration and any published, session-specific amendment govern its method. Capital, universe, fees, slippage and limits remain in the frozen configuration. Missing or blocked observations stay explicit. Published results do not prove reasoning quality or predict future performance.',
  navigation: [['team','The team'],['desk','Trading desk'],['portfolio','Portfolio'],['decisions','Decisions'],['research','Research'],['journal','Journal'],['method','Method'],['ask','Ask preview']],
  process: [
    ['Research','Workers gather permitted evidence and publish a report with its limitations.'],
    ['Challenge','Discussion makes alternatives, objections and unresolved questions visible.'],
    ['Decide','A proposal binds exact evidence. Independent review precedes any accepted order.'],
    ['Measure & review','Trusted accounting records simulated effects. Later reviews examine what happened.'],
  ],
  methodology: [
    ['Why this experiment exists','The aim is to examine persistent teamwork: research, delegation, discussion, accountability and adaptation. Returns alone do not prove that an organization reasons well.'],
    ['Paper trading & capital','No real money or securities are traded. Each published run identifies its capital, universe, benchmark, limits, dates and configuration approval state. Synthetic settings are test values, not evidence of an operational portfolio. Positions, losses and history belong to their run; a restart or renewed operating allowance must not reset them.'],
    ['Research & decisions','Workers may propose BUY, SELL or HOLD. Reports, objections, synthesis and independent review remain separate records. HOLD is a decision even when no order follows. Only typed financial records supply portfolio results.'],
    ['Original method · inv-real-open-v1','The observed-paper method commits decisions and independent reviews before the target future regular session. After that session closes, a completed daily bar supplies its regular OPEN reference. This is modeled execution, not an order executed at the exchange or a claim that the opening price was available to the team at the time. A later decision cannot trade retrospectively against an earlier OPEN.'],
    ['Published session amendments','A dated amendment may authorize a prospective closing-price reference for one session. Read the published amendment for its decision, review, lock, collection and processing times. The original missed opening remains missed. Such an amendment retains the original configuration and records; it does not establish a completed fill.'],
    ['Deterministic accounting','Models propose; trusted software accounts using the run’s frozen configuration, exact decimal postings and weighted-average cost basis. Published fill prices include the configured slippage; commissions are shown separately. Raw price references (OPEN under the original method, CLOSE only under a published amendment), modeled fill prices, fees, corporate actions and later corrections remain distinguishable.'],
    ['Prices & data quality','The incremental market-data budget is US$0. The owner reports that Yahoo confirmed permission for the complete personal, noncommercial hobby project, including automated research, simulated investing and publication through the owner’s personal website. The owner retains responsibility for that confirmation. Technical admission still checks provenance, integrity, reasonable request rates, access denial and point-in-time correctness. Missing, stale, partial or blocked observations are not live quotes or zero balances.'],
    ['Read the clocks separately','A market as-of time identifies the price reference. Availability and retrieval identify when evidence could be used and when it was obtained. A ledger’s effective time and recorded time describe simulated accounting; event and publication times describe the public record. For inv-real-open-v1, the OPEN reference is retrieved after close, and the paper fill is recorded later. Those times must not be presented as a real-time fill.'],
    ['Benchmark & comparison','Portfolio and benchmark use the same starting capital and comparable sessions. The original convention uses raw prices, explicit dividends and next eligible opening reinvestment for the benchmark. A published close-based amendment separately identifies its initial cash phase and same-session closing allocation. Simple excess return is a percentage-point difference. It is not alpha.'],
    ['Risk controls','Published configuration identifies long-only exposure, no leverage, position and sector limits, price guards, deadlines and stop conditions. Read its exact limits rather than assuming defaults. Missing or unsupported source evidence can block settlement or valuation. A loss threshold cannot guarantee a maximum loss.'],
    ['Public summaries & evidence','This website receives approved public experiment descriptions and employee research, decision and review summaries through the signed archive contract. It does not expose raw private transcripts, raw source responses, prompts, credentials or operational controls. A signature establishes publication authority, not analytical correctness. Publication can lag; a heartbeat does not make market data fresh.'],
    ['Corrections & human interventions','Exact versions preserve the original evidence used by a decision. Corrections are visible additions. Exceptional privacy, security or rights withdrawals remove future access and may leave evidence gaps. Owner interventions are recorded; already downloaded copies cannot be recalled.'],
    ['Fixtures, trials & official runs','Synthetic fixtures, private trials and official runs have distinct identities. An archived run stays addressable. A losing run must never silently be replaced by a more favorable one. The current local demo proves interface behavior, not real worker or market performance.'],
    ['Limits of interpretation','The experiment is not personalized trading advice. Analysis can be wrong, modeled execution is simplified, prices may be delayed, and performance is not guaranteed. Only actual published observations establish forward-running history. Fixture tests do not establish genuine employee reasoning or elapsed market sessions. Ask BotSquad remains a separate, unavailable integration.'],
  ],
} as const;

export const investmentRecovery = {
  title: 'Published close-based amendment',
  introduction: 'Under this amendment, a new decision, independent review and order lock must precede the closing price reference. The missed morning OPEN remains missed; no trade is backdated. The original configuration and earlier records remain unchanged.',
  benchmark: 'For this amendment, the benchmark stays in cash until the same session’s qualified close, then allocates to SPY. The allocation evidence is retained with subsequent valuations. Later benchmark rules remain those of the original configuration.',
  usage: 'The earlier employee-usage accounting gap is retained. Missing usage and cost are not reconstructed or reported as zero.',
  limits: 'An amendment authorizes a method; it does not establish that an order filled or that a valuation is complete. Read each decision’s rationale and review, the exact fill evidence, and valuation limitations.',
  record: 'Exact amendment, approval reference and timestamps',
} as const;

/** Production disclosure facts remain unapproved; a version string alone never enables a composer. */
export const askExperience = {
  serviceOrigin: 'https://asymmetri.co',
  title: 'Ask BotSquad',
  introduction: 'A place to ask about the project, its research, or the evidence behind a recorded decision.',
  unavailableTitle: 'Questions are not open yet.',
  unavailable: 'Employee answers are not enabled. This page does not create a session, collect a question, or contact a model.',
  next: 'The planned service will route a question to one relevant employee. When an answer is available, it will identify that employee, explain the selection and link the public evidence used.',
  separation: 'Your conversation will be separate from the public trade discussion. Asking a question will not change a portfolio or assign company tasks.',
  privacyTitle: 'Before questions open',
  privacy: [
    'Asymmetri is preparing a service that would send your question, relevant conversation history and selected public evidence to OpenAI to produce an answer. The proposed first version has no external research service.',
    'The intended experience uses a private browser session, not a public comment feed. Private does not mean end-to-end encrypted or inaccessible to the operator and configured providers.',
    'OpenAI does not use API content for model training by default. Its abuse-monitoring logs can retain content for up to 30 days, with legal and safety exceptions. We have not verified special retention controls for this service.',
    'Before questions open, we will publish the actual local retention periods and consent notice. Cancellation or deletion here cannot guarantee erasure from provider logs, backups or physical storage.',
  ],
  privacyLink: {label:'OpenAI API data controls',href:'https://developers.openai.com/api/docs/guides/your-data'},
  context: 'Selected public record reference',
  contextNotice: 'The exact record will be checked before a question is accepted. A reference in this link is not evidence that the record is currently public.',
  historical: 'An explanation written later is separate from the original recorded reason. Always inspect the original evidence and its timestamp.',
  synthetic: 'Synthetic interface test. Authored fixtures only; no actual employee, model call or trade activity.',
  fixturePrivacy: [
    'Use synthetic text only. This local test sends it to a disposable private receiver; no AI provider or research service is connected.',
    'This tab stores session and request identifiers, never question text or answers. An unconfirmed question can be retried while this tab retains its text in memory. After a reload, an unknown submission stays held until conversation deletion is confirmed.',
    'The receiver uses a separate private store. Stop the preview to remove it. Cancel/delete responses prove receiver suppression, not physical deletion from an external provider or another system.',
  ],
  consent: 'I will use synthetic text only and understand how this local test handles it.',
  checking: 'Checking the question service.',
  statusUnavailable: 'Service availability could not be verified. Existing owned reads and privacy controls can still be checked independently.',
  checked: 'Service status checked. The receiver checks every request before accepting it.',
  busy: 'The queue is full. New questions must wait; existing privacy controls remain available.',
  disabled: 'Questions are not open. Existing privacy controls remain available.',
  paused: 'New questions are paused. Existing read, cancellation and deletion controls remain available.',
  apexOnly: 'Private conversations use the main Asymmetri address. No session is created on this address.',
  reconciled: 'The receiver confirmed the earlier question through an owned read.',
  reloadUnknown: 'An earlier submission is unresolved. Its text was not stored. Check status, or delete this conversation to request suppression before starting again. Cancelling another question does not resolve this submission.',
  controlPending: 'The privacy request is not confirmed. Retry the same request.',
  storageUnavailable: 'Tab storage is unavailable or could not be verified. New questions are disabled. Keep this tab open for any existing-request and privacy controls.',
  limitReached: 'The service limit has been reached. Wait before retrying the same request.',
  recordUnavailable: 'The selected record or request is unavailable. Check the owned conversation; an unresolved submission keeps its identity. You can request conversation deletion.',
  accepted: 'Question accepted. Waiting for a verified status.',
  deleted: 'The receiver confirmed deletion. Late replies are suppressed. This does not verify deletion by another system.',
  expired: 'The receiver confirmed expiry. This conversation is no longer available.',
  questionExpired: 'The question expired before cancellation. The receiver confirms that late replies are suppressed.',
  cancelled: 'The receiver confirmed cancellation. No late answer will be shown for this turn.',
  forgotten: 'Tab state forgotten. Any earlier unconfirmed request or deletion remains unconfirmed. A new session starts only when you send.',
  questionLabel: 'Your question',
  placeholder: 'Ask a general question or refer to the selected public record.',
  send: 'Send question',
  limit: 'Up to 2,000 characters. One pending question at a time; up to eight answered turns.',
  retry: 'Retry the same submission',
  unknown: 'Submission could not be confirmed. Retrying uses the same question and request identity; it does not create a new question.',
  noAnswer: 'No verified answer is available for this turn.',
  error: 'The service could not be reached or its response could not be verified. Previously displayed answers are hidden until the next verified read.',
  unavailableChat: 'This conversation is unavailable or has expired. Its IDs cannot restore access, and deletion has not been confirmed. You can explicitly forget the unavailable tab state.',
  deleteNotice: 'Delete this conversation from the receiver and request suppression of late replies. This does not verify deletion of copies held by another system.',
} as const;

/** Candidate only: proposed limits and HQ custody still require operational verification. */
export const candidateAskApiPrivacyNotice = {
  serviceId:'asymmetri-ask',privacyNoticeVersion:'ask-api-privacy-v1',
  paragraphs:[
    'This is a proposed notice for a service that is not accepting questions. Asymmetri would operate Ask BotSquad and its private processing service. Authorized host operators can access stored conversation data; it is not end-to-end encrypted.',
    'To answer, the proposed service would send your question, up to eight relevant answered turns and selected public evidence to OpenAI. The first version would make one stateless request, without external research, browsing or other tool destinations. It would not publish your conversation to the trade archive.',
    'The proposed OpenAI Responses request would use store:false. OpenAI does not train its models on API content by default. Abuse-monitoring logs can retain content for up to 30 days, with legal and safety exceptions. Special account retention controls have not been verified; store:false alone does not mean zero retention.',
    'The proposed local limits are a one-hour session, a ten-minute queue window and at most 24 hours for raw conversation content. Expiry, cancellation or deletion can suppress replies and remove local content earlier. These limits are not installed or approved for public intake yet.',
    'This tab keeps session and request identifiers, not question or answer text. Drafts and unconfirmed submissions remain in memory while the tab is open. Reloading can lose that text; identifiers alone cannot restore access without the session cookie.',
    'Cancellation prevents a late answer from appearing here but may not stop a request already sent to OpenAI. Conversation deletion requests local suppression; confirmation from the receiver does not prove deletion by the processing service, OpenAI or another copy holder.',
    'The proposed suppression-record period is 30 days. Non-content attempt and usage records, response identifiers, hashes and consumed authorization remain for audit and recovery; raw-content deletion does not reset them or promise their erasure.',
    'The receiver stores content and control records together in its private database. Its supported recovery copies exclude conversation bodies and session credentials. Separate processing-service storage and ordinary-backup exclusions are proposed and must be verified before launch. Provider disk snapshots and physical-media disposal have not been verified, so local deletion is not a promise of erasure from every copy.',
    'Website access logs can retain IP addresses and request paths. The current host rotates those logs daily and retains 14 rotations; other host log retention is not explicitly bounded. Application logs exclude question and answer bodies. Do not submit confidential or sensitive personal information.',
  ],
  consent:'I understand who receives my question, the retention and deletion limits, and that I should not submit sensitive personal information.',
} satisfies import('@/lib/ask-client').AskPrivacyNotice;

/** Populate only with verified operator/provider/research/retention/deletion facts. No activation flag. */
export const approvedAskPrivacyNotices: readonly import('@/lib/ask-client').AskPrivacyNotice[] = [];
export const syntheticAskPrivacyNotices: readonly import('@/lib/ask-client').AskPrivacyNotice[] = [{
  serviceId:'fixture-ask',privacyNoticeVersion:'fixture-privacy-1',paragraphs:askExperience.fixturePrivacy,consent:askExperience.consent,
}];

// Trade guide captures: actual public interface, October 15, 2026.
export const tradeGuideFigures = {
  "01-trade-overview": {
    "src": "/images/botsquad/trade-guide/01-trade-overview.jpg",
    "alt": "The public Trade introduction, with BotSquad Research and Trade navigation.",
    "width": 492,
    "height": 598,
    "caption": "Figure 1. The public Trade page introduces the experiment. These are actual public-interface captures from October 15; the screenshots are dated evidence, not live status panels.",
    "source": "https://asymmetri.co/botsquad/investment",
    "capturedAt": "2026-10-15T17:37:34.895266+00:00"
  },
  "02-run-status": {
    "src": "/images/botsquad/trade-guide/02-run-status.jpg",
    "alt": "The public run status shows paused, unknown archive freshness and distinct publication and publisher-contact times.",
    "width": 355,
    "height": 515,
    "caption": "Figure 6. A recent publisher contact and a paused experiment are compatible. The status panel explicitly says that publisher contact does not establish employee activity or fresh market data.",
    "source": "https://asymmetri.co/botsquad/investment",
    "capturedAt": "2026-10-15T17:38:35.061955+00:00"
  },
  "03-worker-roster": {
    "src": "/images/botsquad/trade-guide/03-worker-roster.jpg",
    "alt": "The public worker roster showing Atlas as the portfolio researcher.",
    "width": 492,
    "height": 598,
    "caption": "Figure 2. This excerpt of the published roster shows Atlas and his portfolio-research role. The full roster also identifies Maya as the independent reviewer; a roster entry alone does not establish current activity.",
    "source": "https://asymmetri.co/botsquad/investment#team",
    "capturedAt": "2026-10-15T17:39:13.195249+00:00"
  },
  "04-portfolio-snapshot": {
    "src": "/images/botsquad/trade-guide/04-portfolio-snapshot.jpg",
    "alt": "The public portfolio section reports the last complete valuation and its cash, equity and return values.",
    "width": 355,
    "height": 869,
    "caption": "Figure 4. Read “last complete valuation” and the as-of timestamp before interpreting the numbers. A complete old snapshot can coexist with a currently paused run and unknown market freshness.",
    "source": "https://asymmetri.co/botsquad/investment#portfolio",
    "capturedAt": "2026-10-15T17:38:49.617540+00:00"
  },
  "05-transaction-journal": {
    "src": "/images/botsquad/trade-guide/05-transaction-journal.jpg",
    "alt": "The public transaction journal shows the initial simulated capital posting and its exact-record link.",
    "width": 461,
    "height": 1171,
    "caption": "Figure 5. The journal's initialization entry records the simulated $100,000 starting capital. It is a financial posting, not a purchase. Benchmark-only activity is represented separately in benchmark evidence.",
    "source": "https://asymmetri.co/botsquad/investment#journal",
    "capturedAt": "2026-10-15T17:38:49.747393+00:00"
  },
  "06-benchmark-evidence": {
    "src": "/images/botsquad/trade-guide/06-benchmark-evidence.jpg",
    "alt": "The public exact valuation shows the benchmark closing allocation, retrieval time and later accounting time.",
    "width": 492,
    "height": 598,
    "caption": "Figure 3. The benchmark evidence makes the clocks concrete: the October 14 market reference is 20:00 UTC, retrieval is about 20:07, and allocation is recorded about 20:20. “Available Unknown” remains unknown.",
    "source": "https://asymmetri.co/botsquad/investment/records/valuation/98d348b9601bcb90eaf2195084a988c711a764e9f9a389e3/versions/1?run=0f6ea49caee91243f2f028a8ddde55abaa68faaaa2de453c",
    "capturedAt": "2026-10-15T17:42:13.628102+00:00"
  }
} as const;

// HQ investigation guide: approved private-interface crops, October 15, 2026.
export const hqGuideFigures = {
  "01-hq-navigation": {
    "src": "/images/botsquad/hq-guide/01-hq-navigation.jpg",
    "alt": "Historical HQ capture: The HQ sidebar shows Attention, Working Groups, Tasks and Executions.",
    "width": 260,
    "height": 720,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 1. The upper HQ sidebar. Scroll the sidebar to reach Investment run, Investment team, Investment publication and Audit history. Counts are company-wide; they are not all Trade activity.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:40:52.751109+00:00"
  },
  "02-portfolio-metrics": {
    "src": "/images/botsquad/hq-guide/02-portfolio-metrics.jpg",
    "alt": "Historical HQ capture: The portfolio metrics show USD 100,000 cash and equity, zero returns, and the October 14 valuation timestamp.",
    "width": 1080,
    "height": 566,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 2. The latest valuation is October 14 at 20:00 UTC. The displayed cash and equity are USD 100,000. A freshly opened page does not make that valuation current to October 15.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:34:31.939774+00:00"
  },
  "03-loop-and-authority": {
    "src": "/images/botsquad/hq-guide/03-loop-and-authority.jpg",
    "alt": "Historical HQ capture: A blocked loop shows six reserved turns, ten permanent calls, one remaining call, and an incomplete-telemetry reason.",
    "width": 1044,
    "height": 250,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 3. The loop is blocked even though an independent authority is present. Each counter covers a different scope. The “remaining 1” value reflects the stricter recovery allowance.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:34:32.040243+00:00"
  },
  "04-usage-and-invocations": {
    "src": "/images/botsquad/hq-guide/04-usage-and-invocations.jpg",
    "alt": "Historical HQ capture: The AI usage summary shows ten invocations, two incomplete usage records, and ten unpriced records above the execution table.",
    "width": 1044,
    "height": 610,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 4. An excerpt of the aggregate and its first four rows. A completed runtime row can still have incomplete usage. Actual charges and subscription quota are unknown.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:35:47.708213+00:00"
  },
  "05-evidence-and-controls": {
    "src": "/images/botsquad/hq-guide/05-evidence-and-controls.jpg",
    "alt": "Historical HQ capture: The loop evidence summary shows one proposal, zero reviews, zero submissions and no pending orders above the control buttons.",
    "width": 1044,
    "height": 335,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 5. The counts locate the break: a proposal exists, but no independent review or submission is committed. The buttons below are controls, not diagnostic acknowledgments.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:34:54.794806+00:00"
  },
  "06-publication-health": {
    "src": "/images/botsquad/hq-guide/06-publication-health.jpg",
    "alt": "Historical HQ capture: Publication health is active with zero pending, uncaptured or uncertain jobs, followed by explicit delivery controls and a collapsed receipts disclosure.",
    "width": 1044,
    "height": 290,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 7. Publication is active with an empty backlog while the investment loop is blocked. No delivery control was activated for this capture.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:39:53.521685+00:00"
  },
  "07-review-row": {
    "src": "/images/botsquad/hq-guide/07-review-row.jpg",
    "alt": "Historical HQ capture: The final three invocation rows include a Maya review labeled awaiting approval with incomplete usage.",
    "width": 1044,
    "height": 250,
    "caption": "Historical capture · October 15, 2026, before UX-01. Figure 6. This is a retained historical execution label. It does not establish that an approval is waiting for the owner in the Approvals view.",
    "sourceLabel": "Historical private HQ interface — October 15, 2026",
    "capturedAt": "2026-10-15T18:36:10.219942+00:00"
  }
} as const;

// UX-01 actual interface captures; disposable backend and authored fake-runtime responses.
export const hqUxGuideFigures = {
  "home-1440": {
    "src": "/images/botsquad/hq-ux01/home-1440.png",
    "alt": "HQ Home shows the six navigation destinations, recorded work, attention items and the team.",
    "width": 1440,
    "height": 1500,
    "caption": "Current HQ Home. These counts and tasks are isolated authored sample data, produced with a fake runtime; they do not describe live employees or investment results.",
    "sourceLabel": "Actual HQ interface · isolated authored sample data",
    "capturedAt": "2026-10-16"
  },
  "new-task-1440": {
    "src": "/images/botsquad/hq-ux01/new-task-1440.png",
    "alt": "The New task dialog contains a supplied-text request and the Start task button.",
    "width": 1440,
    "height": 1214,
    "caption": "New task with the tutorial request. This is an actual HQ interface capture from an isolated sample backend; starting a task in your own HQ requests real AI work under existing limits.",
    "sourceLabel": "Actual HQ interface · isolated authored sample data",
    "capturedAt": "2026-10-16"
  },
  "task-result-1440": {
    "src": "/images/botsquad/hq-ux01/task-result-1440.png",
    "alt": "A completed sample task shows its request, responsible employee, recorded outcome and saved summary.",
    "width": 1440,
    "height": 1000,
    "caption": "Open task shows a recorded outcome and a saved result. The fake-runtime answer was authored for repeatable testing; it is not evidence of genuine employee execution.",
    "sourceLabel": "Actual HQ interface · isolated authored sample data",
    "capturedAt": "2026-10-16"
  },
  "saved-result-1440": {
    "src": "/images/botsquad/hq-ux01/saved-result-1440.png",
    "alt": "A saved sample result contains three bullet points grounded in the tutorial text.",
    "width": 1440,
    "height": 1000,
    "caption": "The saved sample summary. Actual HQ interface with isolated authored data and a fake-runtime response; evaluate your own task’s answer before accepting it.",
    "sourceLabel": "Actual HQ interface · isolated authored sample data",
    "capturedAt": "2026-10-16"
  },
  "employee-390": {
    "src": "/images/botsquad/hq-ux01/employee-390.png",
    "alt": "Atlas’s profile on a phone shows responsibilities, work status, conversations and permissions controls.",
    "width": 390,
    "height": 1061,
    "caption": "Employee profile on a phone. This actual HQ capture uses isolated sample records; No session running does not establish eligibility for a new assignment.",
    "sourceLabel": "Actual HQ interface · isolated authored sample data",
    "capturedAt": "2026-10-16"
  }
} as const;

export const myMusic = {
  path: "/mymusic",
  title: "My Music",
  description: "Paste a Google Drive folder link to play its audio, including subfolders.",
  help: 'The folder and its contents must be shared as “Anyone with the link”.',
} as const;


export const openMP3 = {
  name: "OpenMP3",
  path: "/mymusic/openmp3",
  supportPath: "/mymusic/openmp3/support",
  privacyPath: "/mymusic/openmp3/privacy",
  headline: "Your folders. Your music.",
  description: "A free iPhone player for MP3s in public Google Drive folders. Save your folders, choose a track, and keep listening.",
  availability: "App Store review pending",
  price: "Free. No ads. No subscriptions.",
  icon: "/images/openmp3/app-icon.png",
  supportEmail: site.company.contactEmail,
  minimumOS: "iOS 15 or later",
  features: [
    { title: "Start with a folder", text: "Paste a public Google Drive folder link. OpenMP3 looks for MP3s in the folder and its subfolders, then lets you decide when playback starts." },
    { title: "Keep your music moving", text: "Play, pause, seek, skip, shuffle, or repeat one track or the whole queue. Background audio lets your music continue when you leave the app." },
    { title: "Pick what comes next", text: "Load another folder while a song plays. Its tracks wait in Up Next until the current track ends or you press Next." },
    { title: "Keep your folders close", text: "Save folder links on your iPhone. There is no OpenMP3 account, Google sign-in, or subscription to manage." },
  ],
  limitation: "An internet connection is required. Only public, downloadable MP3 files are supported. Google may limit access, and some files or subfolders may not be discovered. Shortcuts are skipped. Streaming uses cellular data when available. Use recordings you own or have permission to stream.",
} as const;


/** Consulting shares the company mailbox. Legacy /work and /contact remain redirects. */
const founder = {
  name: "Eugene Lin",
  introduction: "I’m an independent consultant in Metro Vancouver. Over the course of my career, I’ve built a wide range of applications, integrated financial systems and worked on conversational AI.",
  title: "Applied AI and Systems Integration Consultant",
  location: "Metro Vancouver, British Columbia, Canada",
  linkedIn: "https://www.linkedin.com/in/eugenelin89/",
  facts: [
    ["79", "Financial systems integration projects managed"],
    ["41", "Financial institutions involved"],
    ["2002", "Start of my technology career"],
  ],
  career: [
    ["Consulting and financial technology", "I started in consulting and software development at Wincor Nixdorf. As a Technical Consultant at Thomson Reuters, I managed 79 integration projects involving 41 financial institutions. I later worked there as a Software Engineer on payment and reporting systems."],
    ["Software engineering and architecture", "In technical leadership and senior engineering roles, I worked on software architecture, mobile apps and the systems behind them. That taught me to ask who will maintain a new tool and what happens when a connection fails."],
    ["Applied AI and testing", "At WeR.ai I worked in machine learning, data science and conversational AI, evaluated models and deployed software using Docker and AWS. Later work in simulation and autonomous systems gave me practice testing unusual situations before putting software to use."],
  ],
} as const;

const projects = {
  label: "Projects",
  href: "/projects",
  description: "An index of independent products, experiments, virtual worlds and support resources on asymmetri.co.",
} as const;

export const capabilities = [
  {
    id: "consulting",
    verb: "Understand",
    title: "AI Consulting",
    summary: "Decide where a change is worth the effort. Compare your current tools, a simpler process and a supervised AI trial.",
    services: [
      {
        id: "opportunity-assessment", title: "AI Opportunity Assessment",
        summary: "Get a written recommendation on one time-consuming process before you invest.",
        audience: "For owners who know where work is piling up but need to decide what’s worth changing.",
        scope: "In a paid discovery interview, we walk through a typical case and an exception. We map where work stalls, check your software and compare simpler steps, automation and AI. We estimate time and costs and flag privacy and operating risks.",
        delivery: "A concise written assessment with ranked recommendations, an implementation plan and a decision on whether to proceed. Sometimes the best answer is a simpler process.",
        example: "If staff chase missing documents, adding a checklist to the first email could be enough.",
        measure: "Agree on a baseline for handling time and corrections before choosing a pilot.",
        action: "Discuss a paid assessment",
      },
      {
        id: "process-analysis",
        title: "Business Process Analysis",
        summary: "A map of decisions, delays and owners.",
        audience: "Supervisors lose track of work between shifts.",
        scope: "Trace a routine request and a stalled one with the people handling them.",
        delivery: "A map of decisions, delays and owners.",
        example: "Mark where a quote waits for stock confirmation.",
        measure: "Compare waiting time and unassigned requests.",
        action: "Discuss business process analysis",
      },
      {
        id: "vendor-evaluation",
        title: "Technology and Vendor Evaluation",
        summary: "A comparison table with trade-offs and exit options.",
        audience: "Owners face overlapping subscriptions.",
        scope: "Test existing features and shortlisted vendors on the same cases, checking access, exports and cost.",
        delivery: "A comparison table with trade-offs and exit options.",
        example: "Compare a built-in reminder with a separate follow-up tool.",
        measure: "Count cases each option handles within budget.",
        action: "Discuss technology and vendor evaluation",
      },
      {
        id: "adoption",
        title: "AI Adoption Planning",
        summary: "A staged plan with owners, dependencies and review dates.",
        audience: "Managers have competing ideas and limited time to test them.",
        scope: "Rank tasks by value and risk, choose reviewers and agree on stop conditions.",
        delivery: "A staged plan with owners, dependencies and review dates.",
        example: "Trial draft replies before connecting a mailbox.",
        measure: "Check whether each stage meets its acceptance criteria.",
        action: "Discuss ai adoption planning",
      },
      {
        id: "training-support", title: "Employee Training and Workshops",
        summary: "Give staff practice with their own tasks and a plan for keeping tools useful.",
        audience: "For teams adopting a tool, onboarding staff or troubleshooting inconsistent results.",
        scope: "Workshops use realistic examples from your process. Optional support can include monitoring, troubleshooting, maintenance, periodic performance reviews and a part-time AI adviser.",
        delivery: "A practical workshop, written instructions and a checklist for reviewing output. For ongoing work, we agree on responsibilities, review dates and improvements.",
        example: "Staff practise spotting an outdated policy in a draft answer and learn when to refer the question to a manager.",
        measure: "Ask staff to handle an exception without prompting.",
        action: "Discuss training or support",
      },
    ],
  },
  {
    id: "engineering",
    verb: "Build",
    title: "AI Engineering",
    summary: "Connect the tools your staff use and test one workflow with a clear point for human approval.",
    services: [
      {
        id: "personal-assistant", title: "Personal AI Assistant Setup",
        summary: "Prepare a morning brief, sort email and draft replies for your approval.",
        audience: "For independent professionals and managers who start the day piecing together priorities from several places.",
        scope: "We choose the sources your assistant may read, set permissions and configure briefings, research, meeting preparation or deadline alerts. We test what it misses and practise reviewing drafts together.",
        delivery: "A configured assistant, hands-on training and instructions for checking sources, changing preferences and revoking access.",
        example: "Before a meeting, a brief collects the last exchange, open questions and dates you promised to confirm.",
        measure: "Check missed deadlines and the time spent correcting briefings.",
        action: "Plan an assistant setup",
      },
      {
        id: "automation", title: "Business Workflow Automation",
        summary: "Connect the tools you use for inquiries, applications, follow-ups and reports.",
        audience: "For teams copying information between forms, inboxes, spreadsheets and customer records.",
        scope: "We map fields, agree on routing and approval rules, then test incomplete documents and duplicate entries. We use built-in connections where possible. Options include Power Automate, n8n or a direct software integration.",
        delivery: "A tested workflow with a queue for exceptions, a record of what changed and instructions for pausing or correcting it.",
        example: "A new lead becomes a draft customer record with a suggested owner and reminder. Staff check the match before saving.",
        measure: "Compare duplicate records and total handling time, including review.",
        action: "Discuss a workflow",
      },
      {
        id: "integration",
        title: "Application and API Integration",
        summary: "A connection with reconciliation instructions and an exception log.",
        audience: "Office teams retype orders across disconnected applications.",
        scope: "Match fields and permissions, then test duplicates, missing records and retries.",
        delivery: "A connection with reconciliation instructions and an exception log.",
        example: "Pass approved orders to fulfilment once.",
        measure: "Compare missing and duplicate orders per batch.",
        action: "Discuss application and api integration",
      },
      {
        id: "custom-applications", title: "Custom AI Applications",
        summary: "Build a focused internal tool when your current software leaves an important gap.",
        audience: "For teams that need to search approved knowledge, interpret documents or keep a changing project plan up to date.",
        scope: "We define one decision the tool will support, prototype the screens and test answers against known cases. We agree on access, source references and a way to correct mistakes before expanding.",
        delivery: "A working application or prototype as agreed, acceptance tests, operating notes and a handover to the person responsible.",
        example: "A project dashboard proposes the next assignment, shows what changed and waits for a supervisor’s approval.",
        measure: "Count accepted cases and errors against your test set.",
        action: "Describe an application",
      },
      {
        id: "knowledge",
        title: "Knowledge Management Systems",
        summary: "A searchable reference with citations and an update procedure.",
        audience: "Staff search several versions of the same instructions.",
        scope: "Identify approved sources, restrict access and test questions with missing answers.",
        delivery: "A searchable reference with citations and an update procedure.",
        example: "Show the current return policy and its effective date.",
        measure: "Check correct citations and appropriate referrals on a test set.",
        action: "Discuss knowledge management systems",
      },
      {
        id: "project-management",
        title: "AI-Assisted Project Management",
        summary: "A working plan, review schedule and assignment template.",
        audience: "Project leads rewrite plans after every delay.",
        scope: "Map milestones and dependencies and turn progress notes into proposed revisions.",
        delivery: "A working plan, review schedule and assignment template.",
        example: "Move a test after a delayed delivery with the lead’s approval.",
        measure: "Track scheduling conflicts and time spent revising plans.",
        action: "Discuss ai-assisted project management",
      },
      {
        id: "agents",
        title: "AI Agent Implementation",
        summary: "A bounded assistant with an action record and approval queue.",
        audience: "Coordinators repeat the same research across several sources.",
        scope: "Limit tools and permissions, define when to stop and test incomplete inputs.",
        delivery: "A bounded assistant with an action record and approval queue.",
        example: "Prepare a shortlist from approved public notices for review.",
        measure: "Count missed notices and attempts outside the agreed task.",
        action: "Discuss ai agent implementation",
      },
    ],
  },
  {
    id: "operations",
    verb: "Maintain",
    title: "AI Operations",
    summary: "Find missed work, check quality and give someone a practical way to recover when a system fails.",
    services: [
      {
        id: "workflow-monitoring",
        title: "AI Workflow Monitoring",
        summary: "A check schedule, alerts and a response guide.",
        audience: "Team leads discover missing reports too late.",
        scope: "Define expected runs, check completion and route exceptions to a named person.",
        delivery: "A check schedule, alerts and a response guide.",
        example: "Flag a missing morning summary even if no error appears.",
        measure: "Measure time to notice a missed run.",
        action: "Discuss ai workflow monitoring",
      },
      {
        id: "maintenance",
        title: "Automation Maintenance",
        summary: "A revised workflow, regression cases and change notes.",
        audience: "Recurring failures follow changes to forms or software.",
        scope: "Trace failed runs, repair mappings and test rollback.",
        delivery: "A revised workflow, regression cases and change notes.",
        example: "Handle a renamed order field without losing old entries.",
        measure: "Compare failed runs before and after the change.",
        action: "Discuss automation maintenance",
      },
      {
        id: "systems",
        title: "AI-Assisted Systems Administration",
        summary: "Reusable checks and a record of findings and actions.",
        audience: "Owners spend hours checking storage and investigating repeat faults.",
        scope: "Review approved diagnostics, summarize likely causes and verify authorized changes.",
        delivery: "Reusable checks and a record of findings and actions.",
        example: "Flag growing temporary files for human inspection.",
        measure: "Track repeat faults and time spent checking them.",
        action: "Discuss ai-assisted systems administration",
      },
      {
        id: "recovery",
        title: "Backup and Recovery Workflow Review",
        summary: "A gap list, recovery checklist and proposed test calendar.",
        audience: "Owners rely on manual copies nobody has tried restoring.",
        scope: "Map coverage, review schedules and observe a controlled sample recovery.",
        delivery: "A gap list, recovery checklist and proposed test calendar.",
        example: "Restore a fictional order file to a separate location.",
        measure: "Record restore time and whether the sample opens correctly.",
        action: "Discuss backup and recovery workflow review",
      },
      {
        id: "application-monitoring",
        title: "Application Monitoring",
        summary: "A scheduled check with a response plan.",
        audience: "Managers hear about broken forms from customers first.",
        scope: "Define a safe test journey, check key steps and agree on escalation.",
        delivery: "A scheduled check with a response plan.",
        example: "Verify a test request appears in a test queue.",
        measure: "Compare detection delays and false alarms.",
        action: "Discuss application monitoring",
      },
      {
        id: "quality",
        title: "AI Output Quality Evaluation",
        summary: "An evaluation set and a prioritized correction list.",
        audience: "Supervisors see inconsistent answers from an assistant.",
        scope: "Build representative test cases and score accuracy, omissions and escalation.",
        delivery: "An evaluation set and a prioritized correction list.",
        example: "Test how drafts handle an expired offer.",
        measure: "Compare corrections per reviewed draft.",
        action: "Discuss ai output quality evaluation",
      },
      {
        id: "cost",
        title: "Usage and Cost Optimization",
        summary: "A cost breakdown and a plan for reducing avoidable use.",
        audience: "Owners cannot explain a growing software bill.",
        scope: "Map usage to tasks, test simpler options and set review thresholds.",
        delivery: "A cost breakdown and a plan for reducing avoidable use.",
        example: "Use rules for standard forms and reserve AI for ambiguous ones.",
        measure: "Compare cost per accepted result at the same quality.",
        action: "Discuss usage and cost optimization",
      },
      {
        id: "handover",
        title: "Documentation and Staff Handover",
        summary: "An operating guide and a handover checklist.",
        audience: "A critical process depends on one person.",
        scope: "Document routine steps and failures, then rehearse them with a second operator.",
        delivery: "An operating guide and a handover checklist.",
        example: "Have a colleague restart a paused report safely.",
        measure: "Count tasks completed without the original operator.",
        action: "Discuss documentation and staff handover",
      },
      {
        id: "advisory",
        title: "Ongoing Technical Advisory",
        summary: "A decision record and prioritized maintenance plan.",
        audience: "Owners need a second opinion as systems change.",
        scope: "Review incidents, usage and proposed upgrades at agreed intervals.",
        delivery: "A decision record and prioritized maintenance plan.",
        example: "Review a vendor change before renewing a subscription.",
        measure: "Track unresolved risks and overdue decisions.",
        action: "Discuss ongoing technical advisory",
      },
    ],
  },
] as const;

export const consulting = {
  founder,
  specialty: "AI Workforce Consulting & Engineering",
  design: { label: "Design your AI team", href: "/assessment#design-your-team" },
  pitchComparison: {
    description: "Coaching baseball gave me the idea for Motion, one of the apps I’ve built. I use it on my iPhone to mark the moment the pitcher’s front foot lands in each of two videos. Motion shows those frames side by side.",
    label: "See two pitches side by side",
    href: "/tutorial#compare-frames",
  },
  projects,
  navigation: {
    services: { label: "Services", href: "/services" },
    work: { label: "Portfolio", href: "/portfolio" },
    insights: { label: "Insights & articles", href: "/insights" },
    about: { label: "About", href: "/about" },
    contact: { label: "Contact", href: "/get-in-touch" },
    assessment: { label: "Free AI Assessment", href: "/assessment" },
  },
  metadata: {
    home: {
      title: "AI Workforce Consulting & Engineering | Asymmetri",
      description: "Eugene Lin helps small businesses choose one recurring task, build an AI assistant around their tools and keep decisions with their team.",
    },
    projectOne: {
      title: "Project One | Asymmetri’s AI workforce experiment",
      description: "Explore three proposed AI assistants, test a fictional backup report and see which decisions stay with founder Eugene Lin.",
    },
    services: {
      title: "AI workforce services for small businesses | Asymmetri",
      description: "Start with a paid review of one workflow. Decide whether to design an AI role, build a supervised pilot, train staff or arrange ongoing support.",
    },
    work: {
      title: "Project One and applied AI projects | Asymmetri",
      description: "See where AI helped Eugene Lin build and release Asymmetri Motion, adapt a project plan, prepare training materials and explore forecasts.",
    },
    assessment: {
      title: "Design your AI team | Free AI assessment | Asymmetri",
      description: "Choose a task to delegate or go straight to eight questions for a private shortlist of improvements. No email required.",
    },
    contact: {
      title: "Contact Eugene Lin about AI workforce consulting | Asymmetri",
      description: "Request a free 30-minute consultation with Eugene Lin, an independent AI and systems integration consultant in Metro Vancouver, British Columbia.",
    },
  },
  explore: {
    projectOne: { label: "Project One", href: "/project-one" },
    resources: { label: "Guides & downloads", href: "/resources" },
    readiness: { label: "AI readiness check", href: "/readiness" },
    practice: { label: "How we use AI", href: "/how-we-use-ai" },
    faq: { label: "FAQ", href: "/faq" },
    projects,
  },
  decisions: [
    {
      name: "Assess", outcome: "Is one recurring task worth changing?",
      delivery: "The paid AI Opportunity Assessment gives you a baseline for time and rework, possible roles, costs, risks and a written recommendation. A simpler process without AI may be enough.",
      next: "Review the assessment scope", service: "opportunity-assessment",
    },
    {
      name: "Design", outcome: "What can the assistant decide?",
      delivery: "You get a role charter and a reporting map. They name the reviewer, approved sources, permissions, decisions that need approval and when to ask for help.",
      next: "Plan the role and its limits", service: "agents",
    },
    {
      name: "Build", outcome: "Can it handle the exceptions?",
      delivery: "You get a limited connection to your existing tools, tests, a supervised pilot and a manual fallback. Try a routine case and a difficult one before expanding access.",
      next: "Choose a workflow to connect", service: "integration",
    },
    {
      name: "Train and evaluate", outcome: "Can staff spot an error and take over?",
      delivery: "Your team practises handling exceptions. You get quality measures, a record of the test results and handover instructions. Decide whether to continue, revise or stop.",
      next: "Plan a staff workshop", service: "training-support",
    },
    {
      name: "Manage", outcome: "Who will check the work each month?",
      delivery: "Optional support covers agreed monitoring, maintenance, cost and access reviews, and a monthly performance report. We agree on hours and who responds to faults.",
      next: "Set the monitoring schedule", service: "workflow-monitoring",
    },
  ],
  topics: ["General consulting", "AI opportunity assessment", "Workflow automation", "Custom development", "AI operations", "Employee training"],
  emailDraft: `mailto:${site.company.contactEmail}?subject=AI%20consulting%20conversation`,
  problems: [
    ["Inquiries wait in the inbox.", "Sort requests by topic and prepare replies for review."],
    ["You enter the same details twice.", "Carry approved fields from the form into your records."],
    ["Friday disappears into a report.", "Bring the figures together and flag totals that don’t match."],
    ["Everyone asks the same person.", "Point staff to the right passage in the current handbook."],
    ["A promising lead goes quiet.", "Give each inquiry an owner and a follow-up date."],
    ["Backups depend on someone remembering.", "Schedule copies and practise recovering a file."],
    ["The same breakdown keeps happening.", "Log what failed and check whether the fix holds."],
    ["Your apps don’t talk to each other.", "Pass approved details directly from one tool to the next."],
    ["Spreadsheets need constant attention.", "Import standard rows and flag the ones that need a closer look."],
    ["You check for missing reports by hand.", "Flag late or incomplete reports for a named reviewer."],
    ["Only one person knows the steps.", "Write down the exceptions and practise with a second person."],
    ["You keep chasing project updates.", "List overdue tasks and ask the right person for an update."],
  ],
  process: [
    ["Free 30-minute consultation", "Bring one business problem. Walk Eugene through how you handle it, what a delay costs and whether a review or a small pilot makes sense. Agree on a time by email."],
    ["Workflow assessment", "For a paid review, walk through one routine case and one exception. Establish how much time and rework each takes."],
    ["Recommendation and proposal", "Compare the simplest fix with other options. Agree on scope, costs and how to judge the result."],
    ["Small supervised pilot", "Try fictional cases first. A reviewer checks each output and decides whether to continue, revise or stop."],
    ["Implementation", "Connect only the tools you need. Test errors, permissions and a way back to the previous process."],
    ["Training and handover", "Practise real tasks together and leave staff with instructions they can follow."],
    ["Optional ongoing support", "Arrange maintenance and periodic reviews if your team would like help as the work changes."],
  ],
  featured: ["motion", "systems", "briefing", "adaptive-planning"],
  work: [
    {
      id: "motion", title: motion.name, status: "Released product · Asymmetri Sports",
      problem: "Reviewing pitching video frame by frame made it difficult to compare one session with another.",
      approach: "I took an idea from coaching through software design, implementation, testing and App Store release.",
      ai: "AI helped explore architecture, draft code, write tests, debug problems and refine successive versions.",
      human: "I chose the features, reviewed changes, checked behaviour on the phone and made the release decisions.",
      output: "An iPhone app for reviewing and comparing pitching video.",
      use: "Taking a specialized tool from an everyday problem to a maintained product.",
      limit: "The release shows how I used AI in development. It makes no claim about AI features in the app or athletic outcomes.",
      links: [{ label: "Explore Motion", href: motion.path }, { label: "View on the App Store", href: "https://apps.apple.com/ca/app/asymmetri-motion/id6825059131" }],
    },
    {
      id: "systems",
      title: "AI-assisted systems administration and maintenance",
      status: "Internal workflow",
      problem: "Routine checks take time, and a scheduled job can fail quietly.",
      approach: "I audited disk use, reclaimed space, designed automated backups and checked data integrity during storage migration.",
      ai: "AI helped troubleshoot computer and software faults, monitor runs, spot failures and develop repeatable checks.",
      human: "I reviewed the diagnosis, authorized changes and checked the result.",
      output: "Reusable maintenance routines and diagnostic summaries.",
      use: "Investigate failures, verify backups and document continuity procedures.",
      limit: "This is my own systems work. It establishes neither managed IT experience for clients nor autonomous repairs.",
      links: [],
    },
    {
      id: "briefing",
      title: "Personal AI executive assistant",
      status: "Personal project",
      problem: "Important requests compete with routine mail across multiple accounts.",
      approach: "I brought together deadlines, calendar context, research interests and priority messages.",
      ai: "AI identified important messages, monitored opportunities and prepared daily briefings, tailored research and draft replies.",
      human: "I checked the original messages and decided what to send or schedule.",
      output: "A morning briefing with proposed actions awaiting approval.",
      use: "Help an owner prepare for meetings and follow up on inquiries.",
      limit: "The example below is invented. A summary can miss an important qualification.",
      links: [],
    },
    {
      id: "opportunities",
      title: "Automated opportunity monitoring",
      status: "Internal workflow",
      problem: "Published notices change faster than a manual reading list.",
      approach: "I set up recurring checks of public sources against relevance and eligibility criteria.",
      ai: "AI helped extract deadlines, flag duplicates and produce periodic summaries.",
      human: "I checked original notices for amendments and made eligibility decisions.",
      output: "A shortlist of notices with dates and reasons to investigate.",
      use: "Track procurement, funding announcements, recruitment, industry developments or competitor activity.",
      limit: "Coverage depends on the sources checked. Entries can be missed or updated.",
      links: [],
    },
    {
      id: "learning",
      title: "Personalized learning systems",
      status: "Personal project",
      problem: "A fixed lesson plan rarely matches the pace of practice.",
      approach: "I reviewed progress and adjusted individual lesson plans and daily schedules.",
      ai: "AI proposed tailored explanations, daily exercises and changes to the learning sequence.",
      human: "I checked the material and chose when to revisit a skill.",
      output: "A sequence of practice exercises and progress reviews.",
      use: "Adapt onboarding, staff training and professional development to gaps in understanding.",
      limit: "Materials are private. No improvement in learning is claimed.",
      links: [],
    },
    {
      id: "decisions",
      title: "Data analysis and decision support",
      status: "Internal exercise",
      problem: "Comparing options is difficult when figures are scattered across documents.",
      approach: "I structured data from screenshots and documents, built financial models and tested assumptions against actual outcomes.",
      ai: "AI helped extract figures, model scenarios, estimate probabilities and arrange options in decision matrices.",
      human: "I verified source figures, selected assumptions and made the decision.",
      output: "A comparison table that shows which assumptions change the choice.",
      use: "For example, a fictional repair shop could compare a second shift with renting equipment at different order volumes.",
      limit: "Estimates depend on the inputs. The shop is illustrative and no financial result is claimed.",
      links: [],
    },
    {
      id: "adaptive-planning", title: "Adaptive engineering project management", status: "Founder project · Education",
      problem: "A long-term engineering plan fell behind the actual work whenever an experiment changed what needed to happen next.",
      approach: "The project owner set the objective. After each assignment, we compared the completed work with the plan before choosing the next activity.",
      ai: "AI kept the plan current, drafted individual assignments, reviewed progress and proposed changes with reasons.",
      human: "The participant did the engineering. The project owner checked the evidence and approved changes.",
      output: "A working project plan and a sequence of revised assignments.",
      use: "Coordinating projects, monitoring progress and adapting staff training or onboarding.",
      limit: "This is an anonymized learning project. The diagram illustrates the method and contains no participant records.",
      links: [],
    },
    {
      id: "podcasts", title: "Personalized educational podcasts", status: "Internal demonstration · Learning",
      problem: "A fixed lesson sequence could repeat familiar material and skip a question that still needed attention.",
      approach: "I used learning objectives and recent progress to choose one topic for each short audio lesson.",
      ai: "AI helped turn the selected material into a script and produce a personalized episode.",
      human: "I chose the learning goals and decided what the next episode should cover. A subject expert should check accuracy before staff use.",
      output: "Individual audio lessons tailored to the learner’s progress.",
      use: "Employee onboarding, refresher training and role-specific briefings.",
      limit: "The recordings remain private. Learning outcomes have not been measured.",
      links: [],
    },
    {
      id: "forecasting", title: "Baseball roster forecasting", status: "Internal exercise · Analysis",
      problem: "Historical information was scattered across screenshots, making it hard to compare possible outcomes.",
      approach: "I reconstructed a structured dataset, recorded assumptions and compared forecasts with actual outcomes.",
      ai: "AI assisted with extraction, scenario modelling and estimating probabilities under different assumptions.",
      human: "I checked the inputs, challenged assumptions and reviewed where the predictions differed from events.",
      output: "A scenario table with probability estimates and a comparison against outcomes.",
      use: "Demand forecasting, capacity planning and decision support when records are incomplete.",
      limit: "This private exercise establishes no predictive accuracy. It should never determine who gets selected.",
      links: [],
    },
    {
      id: "coding-agents", title: "Overnight AI coding agents", status: "Experimental workflow · Engineering",
      problem: "Several defined development tasks could proceed independently, but a mistake in one could affect the others.",
      approach: "I separated tasks by dependency, set boundaries and queued work for an overnight run.",
      ai: "Multiple coding agents prepared changes and ran checks within their assigned tasks.",
      human: "I set the scope, reviewed the changes, repeated checks and decided what to keep or reject.",
      output: "Candidate code changes and test results for review.",
      use: "Software development, regression testing and engineering operations.",
      limit: "Experimental. Passing tests alone cannot authorize a release or establish a productivity gain.",
      links: [],
    },
  ],
} as const;

export const jobs = {
  label: "Jobs",
  href: "/jobs",
  title: "Commercial Co-Founder / Business Development Partner",
  description: "Work with Asymmetri Labs to find customers for Asymmetri Motion. A flexible, 90-day commercial partnership in Vancouver or remote, with performance-based revenue sharing.",
  founder: founder.name,
  terms: [
    ["Location", "Vancouver, BC · Hybrid or remote"],
    ["Time", "Part-time · 3–5 hours per week, flexible"],
    ["Investment", "None required"],
    ["Base salary", "None during the exploratory period"],
    ["Compensation", "Negotiated performance-based revenue sharing"],
    ["Equity", "Possible future participation by mutual agreement"],
  ],
  sections: [
    {
      title: "What you’ll do",
      description: "",
      groups: [
        {
          heading: "Business development and partnerships",
          items: [
            "Develop relationships with pitching instructors, baseball academies, competitive programs and sports organizations.",
            "Identify and pursue commercial partnerships.",
            "Establish distribution channels and strategic alliances.",
            "Explore domestic and international market opportunities.",
          ],
        },
        {
          heading: "Sales and commercialization",
          items: [
            "Conduct customer interviews and market validation.",
            "Organize product demonstrations and pilot programs.",
            "Develop and test pricing and monetization strategies.",
            "Acquire paying customers and develop recurring revenue opportunities.",
            "Manage customer relationships and retention.",
          ],
        },
        {
          heading: "Product and business strategy",
          items: [
            "Collaborate directly with the technical founder on product positioning and roadmap priorities.",
            "Identify unmet needs within the baseball and athlete development communities.",
            "Translate customer feedback into actionable business opportunities.",
            "Explore complementary products, services and revenue streams.",
          ],
        },
      ],
    },
    {
      title: "Who we’re looking for",
      description: "You bring commercial experience, an entrepreneurial outlook and a genuine love of baseball. A technical background is welcome but optional.",
      groups: [
        {
          heading: "Preferred qualifications",
          items: [
            "Experience in entrepreneurship, business ownership, sales or business development.",
            "Established relationships within the baseball or sports development community.",
            "Experience coaching, managing or operating competitive sports programs.",
            "Strong communication, negotiation and relationship-building skills.",
            "Ability to independently identify and pursue business opportunities.",
            "Comfortable operating in an early-stage startup environment.",
            "Genuine interest in sports technology and athlete development.",
          ],
        },
        {
          heading: "Additional assets",
          items: [
            "Experience working with baseball academies or private instructors.",
            "International business development experience.",
            "Relationships within Japanese, North American or other international baseball communities.",
            "Experience developing educational, cultural exchange or sports-related programs.",
            "Experience commercializing technology products.",
            "Multilingual communication skills.",
          ],
        },
      ],
    },
    {
      title: "What the founder brings",
      description: "",
      groups: [
        {
          heading: "",
          items: [
            "An existing commercially released iPhone application.",
            "Software engineering and product development capabilities.",
            "AI-assisted development and computer vision experience.",
            "Research and practical experience in baseball biomechanics.",
            "Active involvement in competitive youth baseball and association administration.",
            "Existing intellectual property, product infrastructure and development resources.",
            "A long-term vision for sports technology innovation.",
          ],
        },
      ],
    },
    {
      title: "Potential areas of expansion",
      description: "These are ideas we could explore together.",
      groups: [
        {
          heading: "",
          items: [
            "Professional coaching software.",
            "Baseball academy and team management solutions.",
            "AI-assisted biomechanics analysis.",
            "Automated player development reports.",
            "Longitudinal athlete development tracking.",
            "Remote coaching and video analysis services.",
            "Wearable sensor integration.",
            "International baseball training and development programs.",
          ],
        },
      ],
    },
    {
      title: "Success in the first 90 days",
      description: "These are our shared goals for the exploratory period.",
      groups: [
        {
          heading: "",
          items: [
            "Establish relationships with potential commercial customers.",
            "Validate customer needs through direct conversations.",
            "Secure initial paying customers.",
            "Launch pilot programs with coaches or academies.",
            "Identify a commercially sustainable business model.",
            "Establish a productive working relationship between founders.",
          ],
        },
      ],
    },
  ],
} as const;

const { navigation: main, explore } = consulting;

export const menuGroups = {
  work: { label: "Work", items: [main.work, explore.projectOne, explore.practice] },
  learn: { label: "Learn", items: [main.insights, explore.resources, explore.readiness, explore.faq] },
  company: { label: "Company", items: [main.about, jobs, main.contact] },
} as const;

export const productNavigation: PrimaryNavItem[] = [
  ...site.navigation,
  { label: "More", href: projects.href, children: [
    projects, main.services, ...menuGroups.learn.items, main.about,
  ] },
  main.contact,
];

const projectLinks = [
  { label: "All projects", href: projects.href },
  { label: divisions.sports.name, href: divisions.sports.path },
  { label: motion.name, href: motion.path },
  { label: divisions.labs.name, href: divisions.labs.path },
  { label: gisApps.name, href: gisApps.path },
];

export const footerGroups = [
  { label: "Consulting", items: [main.services, main.assessment, ...menuGroups.work.items] },
  menuGroups.learn,
  { label: "Projects", items: projectLinks },
  menuGroups.company,
];

export const pageDirectory = [
  { title: "Apps, games & support", description: "Each product has its own story, support and privacy information.", pages: [
    { title: "Asymmetri Motion", href: "/motion", description: "Pitching video review for iPhone.", links: [{ label: "Tutorial", href: "/tutorial" }, { label: "Support", href: "/support" }, { label: "Privacy", href: "/privacy" }] },
    { title: "OpenMP3", href: "/mymusic/openmp3", description: "The OpenMP3 product page and app resources.", links: [{ label: "Support", href: "/mymusic/openmp3/support" }, { label: "Privacy", href: "/mymusic/openmp3/privacy" }] },
    { title: "My Music", href: "/mymusic", description: "A browser music player for public Google Drive folders.", links: [] },
    { title: "Mini SAT", href: "/minisat", description: "Practice SAT Reading and Writing and Math in 30-minute tests, then review your answers.", links: [] },
    { title: "Court Damage", href: "/court-damage/play", description: "Play an arcade doubles match in your browser.", links: [{ label: "Support", href: "/court-damage/support" }, { label: "Privacy", href: "/court-damage/privacy" }] },
    { title: "Creekside Courier", href: "/creekside-courier/support.html", description: "Resources for the Creekside Courier game.", links: [{ label: "Privacy", href: "/creekside-courier/privacy.html" }, { label: "Map data", href: "/creekside-courier/creekside-map-data.zip" }] },
  ] },
  { title: "Virtual worlds", description: "Independent, experimental worlds. The campus projects are unofficial.", pages: [
    { title: "Virtual Worlds", href: "/labs/gis", description: "The collection of city and campus experiments.", links: [] },
    { title: "Vancouver, City in Progress", href: "/labs/vancouver", description: "Explore False Creek.", links: [] },
    { title: "Surrey, City of Adventure", href: "/labs/surrey", description: "Explore a fictionalized Surrey City Centre.", links: [] },
    { title: "Richmond Learns to Drive", href: "/labs/richmond", description: "A driving and delivery experiment.", links: [] },
    { title: "UBC Virtual Campus", href: "/labs/ubc", description: "An independent reconstruction of UBC.", links: [] },
    { title: "Stanford Virtual Campus", href: "/labs/stanford", description: "An independent reconstruction of Stanford.", links: [] },
    { title: "Case Western Reserve Virtual Campus", href: "/labs/cwru", description: "An independent University Circle campus explorer.", links: [] },
    { title: "Campus privacy", href: "/labs/campus-privacy", description: "Information about campus community features.", links: [] },
  ] },
  { title: "Research & experiments", description: "Experimental projects, documentation and public research archives.", pages: [
    { title: "BotSquad", href: "/botsquad", description: "An experiment in persistent AI teams.", links: [{ label: "Research", href: "/botsquad/research" }, { label: "Ask BotSquad", href: "/botsquad/ask" }] },
    { title: "BotSquad Trade", href: "/botsquad/trade", description: "Research, decisions and the public archive. Individual records are available within the archive.", links: [{ label: "Technical guide", href: "/botsquad/trade/guide" }, { label: "HQ guide", href: "/botsquad/trade/hq-guide" }, { label: "Methodology", href: "/botsquad/trade/methodology" }] },
  ] },
  { title: "Company & divisions", description: "Meet the founder, explore the two divisions or find current openings.", pages: [
    { title: "Asymmetri Sports", href: "/sports", description: "Sports technology and the Motion family.", links: [] },
    { title: "Asymmetri Labs", href: "/labs", description: "An open-source playground.", links: [] },
    { title: "About Asymmetri", href: "/about", description: "Meet Eugene Lin and read how Asymmetri began.", links: [] },
    { title: jobs.label, href: jobs.href, description: jobs.title, links: [] },
  ] },
  { title: "Consulting resources", description: "Explore a workflow or plan a supervised trial.", pages: [
    ...[main.services, main.assessment, ...menuGroups.work.items, ...menuGroups.learn.items, main.contact].map(item => ({
        title: item.label, href: item.href, description: "", links: [],
      })),
  ] },
] as const;
