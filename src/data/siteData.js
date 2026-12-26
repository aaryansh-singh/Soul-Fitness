export const BUSINESS = {
  name: "Soul Fitness",
  fullName: "Soul Fitness Yoga Classes",
  tagline: "Mindful Yoga & Fitness Studio",
  address: "F-6, Tulip Spring Valley, Katara Hills, Bhopal, Madhya Pradesh",
  phoneDisplay: "+91-98271 62642",
  phoneHref: "tel:+919827162642",
  whatsappNumber: "919827162642",
  whatsappBase: "https://wa.me/919827162642",
  email: "soulfitnessyogaclasses@gmail.com",
  instagram: "https://www.instagram.com/swetasingh5597?lqvp=ODRxMG4zcnd2aDI2",
  facebook: "https://www.facebook.com/share/1Jk2pcA556/",
  googleProfile: "https://share.google/efHpip34PQVOGG73d",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=F-6%2C%20Tulip%20Spring%20Valley%2C%20Katara%20Hills%2C%20Bhopal%2C%20Madhya%20Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export function createWhatsAppUrl(message) {
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const HERO_TAGS = [
  "YOGA & MOBILITY",
  "BREATHWORK",
  "MEDITATION",
  "STRENGTH",
];

export const PHILOSOPHY_METRICS = [
  {
    title: "Small Batch Focus",
    detail: "Intimate studio groups for mindful posture alignment.",
  },
  {
    title: "1-on-1 Guidance",
    detail: "Individual cues adapted to your mobility and pace.",
  },
  {
    title: "Morning & Evening Batches",
    detail: "Flexible daily timings designed around Bhopal routines.",
  },
];

export const PROGRAMS = [
  {
    id: "traditional-power-yoga",
    index: "01",
    title: "Traditional & Power Yoga",
    description:
      "Alignment, flexibility, and mindful flow for all levels.",
    tag: "Flow & Alignment",
    whatsappMsg:
      "Hi Soul Fitness! I would like to know more about Traditional & Power Yoga classes in Katara Hills, Bhopal.",
  },
  {
    id: "strength-functional",
    index: "02",
    title: "Strength & Functional Training",
    description:
      "Guided resistance workouts for lean muscle and joint stability.",
    tag: "Build Resilience",
    whatsappMsg:
      "Hi Soul Fitness! I'm interested in Strength & Functional Training at your Katara Hills studio.",
  },
  {
    id: "hiit-weight",
    index: "03",
    title: "HIIT & Weight Management",
    description:
      "High-energy conditioning to boost stamina and metabolism.",
    tag: "Metabolic Energy",
    whatsappMsg:
      "Hi Soul Fitness! Please share batch timings and details for HIIT & Weight Management.",
  },
  {
    id: "meditation-breathwork",
    index: "04",
    title: "Meditation & Breathwork",
    description:
      "Guided pranayama and stillness practices for mental clarity.",
    tag: "Inner Stillness",
    whatsappMsg:
      "Hi Soul Fitness! I'd love to join your Meditation & Breathwork sessions in Katara Hills.",
  },
  {
    id: "personal-training",
    index: "05",
    title: "Personal Training (1-on-1)",
    description:
      "Tailored coaching and posture correction built around your goals.",
    tag: "Bespoke Coaching",
    whatsappMsg:
      "Hi Soul Fitness! I'm interested in 1-on-1 Personal Training & posture correction.",
  },
  {
    id: "nutrition-lifestyle",
    index: "06",
    title: "Nutrition & Lifestyle",
    description:
      "Practical daily habit coaching for sustainable energy.",
    tag: "Daily Balance",
    whatsappMsg:
      "Hi Soul Fitness! Could you share details about Nutrition & Lifestyle coaching?",
  },
];

export const SCHEDULE_BATCHES = {
  morning: [
    {
      time: "06:00 AM – 07:00 AM",
      name: "Traditional Yoga & Pranayama",
      focus: "Alignment · Mobility · Breath",
      days: "Mon – Sat",
      level: "All Levels",
    },
    {
      time: "07:15 AM – 08:15 AM",
      name: "Power Yoga & Core Flow",
      focus: "Stamina · Flexibility · Tone",
      days: "Mon – Sat",
      level: "All Levels",
    },
    {
      time: "08:30 AM – 09:30 AM",
      name: "Functional Strength & Mobility",
      focus: "Joint Stability · Resistance",
      days: "Mon / Wed / Fri",
      level: "Beginner – Inter.",
    },
    {
      time: "08:30 AM – 09:30 AM",
      name: "HIIT & Weight Management",
      focus: "Conditioning · Metabolism",
      days: "Tue / Thu / Sat",
      level: "Guided Pace",
    },
  ],
  evening: [
    {
      time: "05:00 PM – 06:00 PM",
      name: "Gentle Yoga & Stretch",
      focus: "Posture · Spine Relief · Calm",
      days: "Mon – Sat",
      level: "All Levels",
    },
    {
      time: "06:15 PM – 07:15 PM",
      name: "Power Yoga & Strength Blend",
      focus: "Lean Strength · Flow · Core",
      days: "Mon – Sat",
      level: "All Levels",
    },
    {
      time: "07:30 PM – 08:15 PM",
      name: "Breathwork & Deep Meditation",
      focus: "Pranayama · Stillness · Sleep",
      days: "Tue / Thu / Sat",
      level: "All Levels",
    },
    {
      time: "By Appointment",
      name: "Personal Training (1-on-1)",
      focus: "Posture · Goals · Nutrition",
      days: "Flexible Days",
      level: "Custom Plan",
    },
  ],
};

export const TESTIMONIALS = [
  {
    name: "Ananya Deshmukh",
    area: "Katara Hills, Bhopal",
    program: "Traditional & Power Yoga",
    quote:
      "The studio feels like a calm retreat right in our neighbourhood. Because the batches are small, every posture gets genuine attention and my back stiffness vanished within weeks.",
  },
  {
    name: "Rohan Malhotra",
    area: "Baghmugaliya, Bhopal",
    program: "Strength & Functional Training",
    quote:
      "I used to think yoga wasn't intense enough until I tried Soul Fitness. Pairing functional strength with mindful breathwork completely transformed my stamina and recovery.",
  },
  {
    name: "Priya Shrivastava",
    area: "Tulip Spring Valley",
    program: "Meditation & Breathwork",
    quote:
      "Morning pranayama at Soul Fitness has become the anchor of my day. Thoughtful guidance, serene ambience, and a community that genuinely encourages consistency.",
  },
  {
    name: "Vikram Tiwari",
    area: "Hoshangabad Road, Bhopal",
    program: "Personal Training (1-on-1)",
    quote:
      "Working 1-on-1 helped me correct years of desk-job posture and lose weight sustainably without extreme dieting. Practical lifestyle habits that actually stick.",
  },
];

export const FAQS = [
  {
    question: "Are complete beginners welcome at Soul Fitness?",
    answer:
      "Absolutely. Every class in our Katara Hills studio is conducted in small batches so postures, strength drills, and breathing techniques can be scaled smoothly for beginners as well as regular practitioners.",
  },
  {
    question: "Can Soul Fitness help with fat loss, muscle gain, and recovery?",
    answer:
      "Yes. Our weekly schedule combines HIIT & Weight Management for sustainable fat loss and metabolism, Functional Strength Training for lean muscle gain and joint stability, and Gentle Yoga, Stretch, Breathwork, and Meditation for active recovery, posture relief, and deeper sleep.",
  },
  {
    question: "Do you provide nutrition and lifestyle coaching alongside yoga?",
    answer:
      "Yes. Our Nutrition & Lifestyle coaching focuses on practical, sustainable daily eating and recovery habits tailored around Bhopal routines — helping you build steady energy and healthy weight without extreme dieting.",
  },
  {
    question: "Do I need to bring my own yoga mat?",
    answer:
      "We recommend bringing your personal mat for hygiene and comfort, though a limited number of clean studio mats and props (blocks, straps) are available for trial sessions.",
  },
  {
    question: "How do I book a trial session?",
    answer:
      "Simply use the booking form in the studio section or tap the WhatsApp button to message us at +91-98271 62642. Share your preferred practice and batch (Morning or Evening) and we will confirm your slot.",
  },
  {
    question: "Do you offer 1-on-1 personal training and posture correction?",
    answer:
      "Yes. Personal Training (1-on-1) includes an initial movement and lifestyle consultation, bespoke workout and yoga programming, posture cues, and practical nutrition guidance.",
  },
  {
    question: "What should I wear and eat before class?",
    answer:
      "Wear breathable, comfortable activewear that lets you move freely. Aim to finish a light meal 90 minutes to 2 hours before practice, or have a small piece of fruit 30–40 minutes prior if joining an early morning batch.",
  },
];
