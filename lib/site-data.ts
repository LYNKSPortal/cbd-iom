export const NAV_LINKS = [
  { label: "Personal Training", href: "/personal-training" },
  { label: "Online Coaching", href: "/online-coaching" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const TRUST_INDICATORS = [
  { label: "Clients Coached", value: "250+" },
  { label: "Years of Experience", value: "5+" },
  { label: "Client Rating", value: "4.9 / 5" },
];

export type Package = {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export const PERSONAL_TRAINING_PACKAGES: Package[] = [
  {
    name: "Single Session",
    price: "£40",
    cadence: "per session",
    description:
      "A one-off, fully bespoke training session — perfect for a trial or a top-up between programmes.",
    features: [
      "1 x 60-minute personal training session",
      "Movement & posture assessment",
      "Personalised exercise selection",
      "1-to-1 in-person gym coaching",
      "Post-session feedback & guidance",
    ],
    cta: "Book a Session",
  },
  {
    name: "Block of 4",
    price: "£150",
    cadence: "/ 4 sessions",
    description:
      "Four sessions to build momentum, correct form, and kick-start real progress — just £37.50 per session.",
    features: [
      "4 x 60-minute personal training sessions",
      "Just £37.50 per session",
      "Movement & posture assessment",
      "Personalised exercise selection",
      "1-to-1 in-person gym coaching",
      "Post-session feedback & guidance",
    ],
    highlighted: true,
    cta: "Start Your Transformation",
  },
];

export const ONLINE_COACHING_PACKAGES: Package[] = [
  {
    name: "Individual Coaching",
    price: "£150",
    cadence: "/ month",
    description: "Everything you need to stay accountable, make progress and achieve lasting results.",
    features: [
      "Personalised training programme",
      "Personalised nutrition plan",
      "Coaching app access & progress tracking",
      "Weekly check-ins & programme adjustments",
      "WhatsApp group support",
      "Direct messaging with Debs",
      "Priority same-day messaging",
    ],
    highlighted: true,
    cta: "Get Started",
  },
  {
    name: "3-Month Upfront",
    price: "£375",
    cadence: "/ 3 months",
    description: "Commit to your results and save — just £125 per month.",
    features: [
      "Everything in Individual Coaching",
      "Save £75 compared to paying monthly",
      "Works out at just £125 per month",
    ],
    cta: "Get Started",
  },
  {
    name: "Couples Coaching",
    price: "£250",
    cadence: "/ month",
    description: "Coaching for two people — just £125 per person, per month.",
    features: [
      "Coaching for two people",
      "Just £125 per person, per month",
      "Individualised training & nutrition plans",
      "Support & accountability throughout your journey",
    ],
    cta: "Get Started",
  },
];

export type Testimonial = {
  name: string;
  result: string;
  quote: string;
  program: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Paul W.",
    result: "Personal Training Client",
    quote:
      "Debs has helped me gain confidence, I actually enjoy training and the results speak for themselves.",
    program: "1-to-1 Personal Training",
  },
  {
    name: "Sammi G.",
    result: "3 Years with Debs",
    quote:
      "Since starting with Debs 3 years ago changed my life. I went from lethargic and overweight to being the healthiest and strongest I've ever been. Debs changed my mindset from wanting to be skinny to being the strongest and healthiest version of myself I've ever been.",
    program: "1-to-1 Personal Training",
  },
  {
    name: "Glenda C.",
    result: "Personal Training Client",
    quote:
      "I signed up with Debs after suffering life-changing trauma. While I was training my body, I also found a safe place to quieten the noise in my mind. Training helped me focus, breathe and take life one day at a time. I became stronger, calmer — and somewhere along the way, I found myself again.",
    program: "1-to-1 Personal Training",
  },
  {
    name: "Kerry W.",
    result: "Photoshoot Transformation",
    quote:
      "Debs has trained and supported me and given me confidence in the gym. I absolutely love my PT sessions and it's just part of my life now. I have lost weight and look great. I even felt confident enough to complete a photoshoot transformation, which I never thought I'd do! Debs is really understanding and pushes you, but also realises that we all have a life and to make this sustainable a normal social life needs to fit in around it. I'd recommend Debs to anyone.",
    program: "1-to-1 Personal Training",
  },
];

export const FAQS = [
  {
    question: "Do I need any prior training experience?",
    answer:
      "Not at all. Every programme is built around your current fitness level, whether you're a complete beginner or an experienced athlete looking to break a plateau.",
  },
  {
    question: "What's the difference between 1-to-1 and online coaching?",
    answer:
      "1-to-1 personal training is in-person, hands-on coaching in the studio or outdoors. Online coaching is fully remote — you receive a bespoke app-based programme, nutrition guidance, and regular check-ins wherever you are.",
  },
  {
    question: "Can I pause or cancel my online coaching plan?",
    answer:
      "Yes. Online coaching plans are billed monthly with no long-term contract. You can pause, upgrade, or cancel at any time with 7 days' notice.",
  },
  {
    question: "Do you offer nutrition support?",
    answer:
      "Yes — a personalised nutrition plan is included with every online coaching plan.",
  },
  {
    question: "Where do 1-to-1 sessions take place?",
    answer:
      "Sessions are held at our private studio or outdoors, depending on your preference and the programme you choose. Home visits can be arranged on request.",
  },
  {
    question: "How do I book my first session?",
    answer:
      "Simply fill in the booking form below or click any \"Book Your Coaching\" button to get started. We'll be in touch within 24 hours to schedule a free consultation.",
  },
];

export const TRANSFORMATION_PHOTOS: string[] = [
  "/transformations/607600682_884869287399435_2854783806699176782_n.jpg",
  "/transformations/608267911_885544910665206_2893747090722140291_n.jpg",
  "/transformations/609649813_18068157812425258_8116410678914786625_n.jpg",
  "/transformations/609951148_18068025314425258_5116661400935179146_n.jpg",
  "/transformations/613234027_18069047249425258_8724001211631545138_n.jpg",
  "/transformations/621840574_18070250123425258_4766233536233126343_n.jpg",
  "/transformations/670829587_18079005653425258_1136249274796601649_n.jpg",
  "/transformations/701538098_18081695948425258_764176631741646451_n.jpg",
  "/transformations/717357988_18083980562425258_1323448897378391238_n.jpg",
  "/transformations/721387648_18084404795425258_3380312873990473601_n.jpg",
  "/transformations/752151719_18088723262425258_7935273117776219368_n.jpg",
  "/transformations/753205142_18088763606425258_763943415120628557_n.jpg",
  "/transformations/772714702_18091229618425258_92868718880327136_n.jpg",
  "/transformations/778587359_18091634654425258_4153217407167116524_n.jpg",
  "/transformations/783571112_18092393636425258_2271444821275687856_n.jpg",
  "/transformations/788187241_18093047033425258_6778459981177078725_n.jpg",
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/coachedbydebs", handle: "@coachedbydebs" },
  { label: "TikTok", href: "https://tiktok.com/@coachedbydebs", handle: "@coachedbydebs" },
  { label: "Facebook", href: "https://facebook.com/coachedbydebs", handle: "Coached by Debs" },
];
