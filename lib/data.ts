export const display = "'Bricolage Grotesque', sans-serif";

export const socialLinks = {
  facebook: "https://www.facebook.com/share/1Cgy4i7yy6/",
  instagram: "https://www.instagram.com/aatrye_counselling/",
};

export const nav = [
  { href: "/", key: "home", label: "Home" },
  { href: "/services", key: "services", label: "Services" },
  { href: "/courses", key: "courses", label: "Courses" },
  { href: "/about", key: "about", label: "About" },
  { href: "/contact", key: "contact", label: "Contact" },
] as const;

export const news = [
  "NEET UG & PG counselling support open",
  "Free first call with a counsellor",
  "State quota + All India quota planning",
  "NRI & management quota guidance",
  "NEET UG & PG 2027 packages from ₹4,999",
  "Mon–Sat 9 AM–7 PM · Sun 10 AM–2 PM",
];

export const packages = [
  {
    n: "01",
    name: "Basic Data Package",
    price: "₹4,999",
    tint: "#FFEFC2",
    dark: false,
    pts: ["Basic counselling data package."],
  },
  {
    n: "02",
    name: "Data + Personalised Counselling Assistance",
    price: "₹14,999",
    tint: "#CDEFE4",
    dark: false,
    pts: [
      "Basic data package included.",
      "One-to-one counselling assistance.",
      "One call or meeting in each counselling round.",
    ],
  },
  {
    n: "03",
    name: "Government Counselling Package",
    price: "₹19,999",
    tint: "#FFE3D6",
    dark: false,
    pts: [
      "MCC + Candidate's Domicile State.",
      "Personalised counselling assistance.",
      "Counselling data and detailed information.",
      "Form-filling assistance.",
      "Choice-filling assistance.",
    ],
  },
  {
    n: "04",
    name: "Private Counselling Package",
    price: "₹29,999",
    tint: "#CDEFE4",
    dark: true,
    pts: [
      "MCC Deemed + 2–3 preferred states.",
      "Personalised counselling assistance.",
      "Counselling data and detailed information.",
      "Form-filling assistance.",
      "Choice-filling assistance.",
    ],
  },
];

export const services = [
  {
    t: "NEET UG/PG counselling",
    d: "Full support through every counselling round.",
    pts: ["Registration for MCC and state rounds", "Choice filling for every round", "Allotment and upgrade planning"],
    bg: "#CDEFE4",
  },
  {
    t: "College prediction",
    d: "Likely colleges from your rank, category and preferences.",
    pts: ["Based on past cut-offs", "State and all-India lists", "Updated each round"],
    bg: "#FFE3D6",
  },
  {
    t: "NRI quota admission",
    d: "For NRIs, children of NRIs or NRI-sponsored candidates.",
    pts: ["NRI eligibility check", "Proof and sponsorship documents", "Colleges offering NRI seats"],
    bg: "#FFEFC2",
  },
  {
    t: "Management quota",
    d: "Admission to private medical colleges.",
    pts: ["Shortlist by budget", "Start-to-allotment support", "Fee and bond details explained"],
    bg: "#CDEFE4",
  },
  {
    t: "Study in abroad",
    d: "For those students who are looking for MBBS in low budget.",
    pts: ["Eligibility and documents", "Remote counselling calls", "Reporting support"],
    bg: "#FFE3D6",
  },
  {
    t: "Document preparation",
    d: "Complete paperwork support during counselling.",
    pts: ["Checklist for each round", "Filling and arrangement", "Reporting-day guidance"],
    bg: "#FFEFC2",
  },
];

export const quotas = [
  { k: "All India Quota", name: "All India Quota (AIQ)", seats: "15% of seats", by: "MCC", who: "Any NEET-qualified candidate in India", note: "Run centrally, so you compete nationally. Good for students open to studying in another state." },
  { k: "State Quota", name: "State Quota", seats: "85% of seats", by: "State authorities", who: "Eligible domicile state students and other students too (conditionally)", note: "Based on your rank. Usually your strongest chance at a government seat in your home state." },
  { k: "Deemed", name: "Deemed universities", seats: "University seats", by: "MCC", who: "NEET-qualified candidates", note: "Open to students from any state; fees are higher, so we plan by budget." },
  { k: "Management", name: "Management quota", seats: "Private college seats", by: "Counselling authority", who: "NEET-qualified candidates", note: "Private college seats with higher fees. We shortlist and explain fee and bond terms." },
  { k: "NRI", name: "NRI quota", seats: "Reserved NRI seats", by: "Counselling authority", who: "NRIs, children of NRIs, NRI-sponsored candidates", note: "Needs NRI proof and sponsorship documents. We check eligibility first." },
];

export const costs = [
  { t: "Government colleges", v: "₹20,000 – ₹1.5 lakh", w: "10%" },
  { t: "Private colleges", v: "₹7.5 lakh – ₹30 lakh", w: "40%" },
  { t: "Deemed universities", v: "₹12 lakh – ₹38 lakh", w: "55%" },
  { t: "NRI quota seats", v: "₹50 lakh – ₹75 lakh", w: "100%" },
];

export const courses = [
  { k: "MBBS", lvl: "UG", name: "Bachelor of Medicine and Bachelor of Surgery", dur: "5.5 years", elig: "NEET UG", about: "Classroom learning, lab work and clinical rotations.", jobs: ["Clinical practice", "Residency", "Research"], bg: "#CDEFE4" },
  { k: "BDS", lvl: "UG", name: "Bachelor of Dental Surgery", dur: "5 years", elig: "NEET UG", about: "Diagnose, prevent and treat dental and oral diseases.", jobs: ["Dental practice", "Hospitals", "Academics"], bg: "#FFE3D6" },
  { k: "BAMS", lvl: "UG", name: "Bachelor of Ayurvedic Medicine and Surgery", dur: "5.5 years", elig: "NEET", about: "Ayurveda alongside modern medicine.", jobs: ["Ayurvedic doctor", "Research", "Panchakarma"], bg: "#FFEFC2" },
  { k: "BHMS", lvl: "UG", name: "Bachelor of Homeopathic Medicine and Surgery", dur: "5.5 years", elig: "NEET", about: "The homeopathic system of medicine.", jobs: ["Homeopathic doctor", "Research", "Public health"], bg: "#CDEFE4" },
  { k: "BUMS", lvl: "UG", name: "Bachelor of Unani Medicine and Surgery", dur: "5.5 years", elig: "NEET", about: "Unani principles, diagnosis and treatment.", jobs: ["Unani doctor", "Research", "Academics"], bg: "#FFE3D6" },
  { k: "BVSc", lvl: "UG", name: "Bachelor of Veterinary Science", dur: "5.5 years", elig: "NEET", about: "Animal medicine, surgery and husbandry.", jobs: ["Veterinary doctor", "Livestock officer", "Research"], bg: "#FFEFC2" },
  { k: "MD / MS / DNB", lvl: "PG", name: "Doctor of Medicine / Master of Surgery / Diplomate of National Board", dur: "3 years", elig: "NEET PG", about: "MD for non-surgical, MS for surgical specialties, and DNB through National Board hospitals.", jobs: ["Specialist", "DM / MCh", "Academics"], bg: "#D9E8FF" },
  { k: "MDS", lvl: "PG", name: "Master of Dental Surgery", dur: "3 years", elig: "NEET MDS", about: "Dental specialties after BDS.", jobs: ["Specialist practice", "Academics", "Research"], bg: "#EADFFF" },
];


// Real feedback from students or parents, shared with their permission.
// The "Students we've guided" section on the home page stays hidden while this list is empty.
export type Testimonial = { quote: string; name: string; detail: string };
export const testimonials: Testimonial[] = [];

// Layout-testing samples. Shown only by `npm run dev`, each marked "Sample"; production builds never include them.
// Replace with real entries in `testimonials` above before going live.
export const sampleTestimonials: Testimonial[] = [
  { quote: "Choice filling was confusing for us. They made a clear list for every round and called before each deadline.", name: "Sample student", detail: "MBBS · State quota" },
  { quote: "As parents we had many questions about fees and bonds. We got straight answers every time we called.", name: "Sample parent", detail: "BDS · Deemed university" },
  { quote: "My first round seat was far from home. They helped me plan the upgrade and I got a better college in round 2.", name: "Sample student", detail: "MBBS · All India quota" },
  { quote: "Document checklist helped a lot on reporting day. Nothing was missing.", name: "Sample student", detail: "BAMS · State quota" },
];
