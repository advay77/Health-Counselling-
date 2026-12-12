export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "ol" | "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "checklist"; items: string[] };

export type Faq = { c: number; q: string; blocks: FaqBlock[] };

const docs = [
  "NEET UG Admit Card",
  "NEET UG Score Card / Rank Letter",
  "MCC / State Seat Allotment Letter",
  "Class 10 Marksheet",
  "Class 10 Passing Certificate",
  "Class 12 Marksheet",
  "Class 12 Passing Certificate",
  "Date of Birth Certificate (if required separately)",
  "Valid Photo ID – Aadhaar / Passport / PAN / Driving Licence",
  "8 recent passport-size photographs (as prescribed)",
  "Category Certificate – SC/ST/OBC-NCL/EWS, if applicable",
  "PwBD Certificate / Eligibility Certificate, if applicable",
  "Domicile Certificate, if required by the state",
  "Migration Certificate, if required",
  "Transfer Certificate / School Leaving Certificate, if required",
];

export const faqCategories = ["All", "NEET UG Quota", "Rules & Eligibility", "Reporting & Documents", "Fees"];

export const faqs: Faq[] = [
  {
    c: 1,
    q: "What are the different types of quotas available in NEET UG counselling?",
    blocks: [
      { type: "p", text: "The major seat categories are:" },
      {
        type: "ol",
        items: [
          "15% All India Quota (AIQ): Government medical college seats filled through central counselling.",
          "85% State Quota: Seats in government medical colleges filled by respective state counselling authorities.",
          "Central University/Institution Quota: Seats in institutions such as BHU, AMU and Delhi University colleges, according to their admission rules.",
          "Deemed University Quota: 100% of participating deemed university seats are filled through MCC counselling, including NRI seats.",
          "Private College Quota: Includes state quota, management and NRI seats, depending on the state's admission policy.",
        ],
      },
      { type: "p", text: "AIIMS and JIPMER seats are also filled through MCC counselling." },
    ],
  },
  {
    c: 1,
    q: "What is the difference between 15% AIQ and 85% State Quota?",
    blocks: [
      {
        type: "table",
        headers: ["", "15% AIQ", "85% State Quota"],
        rows: [
          ["Counselling", "Central counselling", "State counselling"],
          ["Conducted by", "MCC", "State authority"],
          ["Who can apply", "Open to eligible candidates across India", "Subject to state eligibility rules"],
          ["Reservation", "Central reservation policy", "State reservation policy"],
          ["Domicile", "Generally no state domicile restriction for ordinary AIQ seats", "Domicile, residence or other state eligibility conditions may apply"],
        ],
      },
      { type: "p", text: "Example: A student from Uttar Pradesh can participate in AIQ counselling for eligible government college seats in Rajasthan, Maharashtra or other participating states. For state quota seats, the respective state's eligibility conditions apply." },
    ],
  },
  {
    c: 1,
    q: "Can a student participate in both All India Quota and State Quota counselling?",
    blocks: [
      { type: "p", text: "Yes." },
      {
        type: "ul",
        items: [
          "A student can register for MCC AIQ counselling.",
          "The same student can also register for their eligible state counselling.",
          "Both processes have separate registration and choice-filling procedures.",
          "If the student accepts a seat in one counselling and wants to join another, the prescribed resignation and seat-surrender rules must be followed.",
          "A candidate cannot hold two MBBS seats simultaneously.",
        ],
      },
    ],
  },
  {
    c: 1,
    q: "What is the reservation policy under 15% AIQ counselling?",
    blocks: [
      { type: "p", text: "The central reservation policy for applicable AIQ and central institutions is:" },
      {
        type: "table",
        headers: ["Category", "Reservation"],
        rows: [
          ["General (UR)", "No vertical reservation"],
          ["OBC-NCL", "27%"],
          ["EWS", "10%"],
          ["SC", "15%"],
          ["ST", "7.5%"],
          ["PwBD", "5% horizontal reservation"],
        ],
      },
      { type: "p", text: "Important conditions:" },
      {
        type: "ul",
        items: [
          "OBC-NCL benefit requires eligibility under the Central OBC List.",
          "EWS certificate must follow the prescribed Central Government format.",
          "PwBD reservation is horizontal and subject to disability eligibility and assessment.",
          "State quota reservations may be different.",
        ],
      },
    ],
  },
  {
    c: 1,
    q: "What is NRI quota and who can apply for it?",
    blocks: [
      { type: "p", text: "NRI quota is a category of seats available in certain participating deemed and private institutions." },
      { type: "p", text: "Eligible candidates may include:" },
      {
        type: "ul",
        items: [
          "Non-Resident Indians (NRIs).",
          "Eligible candidates sponsored by NRI parents or relatives, subject to applicable rules.",
          "Candidates meeting the institution's and MCC's prescribed NRI eligibility conditions.",
        ],
      },
      { type: "p", text: "Documents may include:" },
      {
        type: "ul",
        items: [
          "Candidate's passport.",
          "NRI sponsor's passport and visa or residence proof.",
          "Relationship certificate.",
          "Sponsorship affidavit.",
          "Other documents specified by MCC.",
        ],
      },
      { type: "note", text: "NRI eligibility must be verified by MCC. Merely having an NRI relative does not automatically guarantee eligibility." },
    ],
  },
  {
    c: 2,
    q: "What is the basic eligibility for participating in NEET UG counselling?",
    blocks: [
      { type: "p", text: "A candidate must fulfil the following conditions:" },
      {
        type: "ol",
        items: [
          "Must have appeared in NEET UG for the relevant academic year.",
          "Must qualify NEET according to the applicable qualifying percentile.",
          "Must have passed Class 12 or equivalent with Physics, Chemistry, Biology/Biotechnology and English, subject to applicable regulations.",
          "Must satisfy the minimum age requirement of 17 years by 31 December of the examination year.",
          "Must fulfil the eligibility conditions of the particular college, quota and counselling authority.",
        ],
      },
    ],
  },
  {
    c: 2,
    q: "What are the NEET qualifying percentile requirements for MBBS admission?",
    blocks: [
      {
        type: "table",
        headers: ["Category", "Minimum percentile"],
        rows: [
          ["General", "50th percentile"],
          ["General-EWS", "50th percentile"],
          ["OBC-NCL", "40th percentile"],
          ["SC", "40th percentile"],
          ["ST", "40th percentile"],
          ["General/EWS PwBD", "45th percentile"],
          ["OBC/SC/ST PwBD", "40th percentile"],
        ],
      },
      { type: "note", text: "Qualifying NEET does not guarantee an MBBS seat. Actual allotment depends on rank, category, choices, seat availability and applicable eligibility rules." },
    ],
  },
  {
    c: 2,
    q: "Is domicile compulsory for NEET UG counselling?",
    blocks: [
      { type: "p", text: "It depends on the quota." },
      {
        type: "ul",
        items: [
          "AIQ: Generally, no domicile certificate is required for ordinary 15% AIQ seats.",
          "State Quota: Domicile, schooling, residence or other eligibility requirements may apply as per state rules.",
          "Private Colleges: Eligibility depends on the state's admission policy and applicable quota.",
          "Institutional Quota: Additional institutional eligibility conditions may apply.",
        ],
      },
      { type: "p", text: "Example: For UP State Quota, a candidate must fulfil the eligibility requirements prescribed in the UP NEET UG counselling brochure. Passing Class 12 from UP alone should not automatically be treated as proof of domicile eligibility." },
    ],
  },
  {
    c: 2,
    q: "Can a student participate in counselling if they have qualified NEET but have not received their Class 12 result?",
    blocks: [
      { type: "p", text: "A student appearing in Class 12 may appear in NEET UG provisionally." },
      { type: "p", text: "However:" },
      {
        type: "ul",
        items: [
          "They must pass the qualifying examination.",
          "They must fulfil the required subject and minimum marks criteria.",
          "They cannot take final admission without fulfilling the eligibility requirements by the prescribed admission stage.",
        ],
      },
      { type: "note", text: "A pending Class 12 result does not automatically make a student eligible for final MBBS admission." },
    ],
  },
  {
    c: 2,
    q: "What are the important rules students must follow during counselling?",
    blocks: [
      {
        type: "ol",
        items: [
          "Register separately on the official MCC or respective state counselling portal.",
          "Fill personal, academic and category details correctly.",
          "Pay the applicable registration fee and security deposit.",
          "Select colleges and courses according to genuine preference.",
          "Lock choices before the deadline.",
          "Download and check the seat allotment result.",
          "Complete document upload and reporting requirements within the prescribed timeline.",
          "Follow the rules for Freeze, Float, resignation and upgradation.",
          "Never submit false documents or incorrect category information.",
          "Regularly check official counselling notices.",
        ],
      },
      { type: "p", text: "Important 2026 MCC rules:" },
      {
        type: "ul",
        items: [
          "Upgradation is available up to Round 3.",
          "Round 1 and Round 2 have different exit and resignation conditions.",
          "Round 3 allotted candidates must join; resignation from a Round 3 seat is not permitted under the MCC scheme.",
          "Non-joining in applicable later rounds can lead to security deposit forfeiture and disqualification from further rounds.",
        ],
      },
    ],
  },
  {
    c: 3,
    q: "What is the complete process after a student gets a seat allotment?",
    blocks: [
      { type: "p", text: "The process is:" },
      {
        type: "ol",
        items: [
          "Check the allotment result on the official counselling portal.",
          "Download the provisional seat allotment letter.",
          "Check college name, course, category and allotted quota.",
          "Upload the required scanned documents within the prescribed timeline.",
          "Follow Freeze or Float instructions, as applicable.",
          "Complete online or physical document verification according to the counselling round.",
          "Pay the college admission fee as instructed.",
          "Complete medical examination and other college formalities.",
          "Obtain the admission confirmation or receipt from the college.",
        ],
      },
    ],
  },
  {
    c: 3,
    q: "What is the difference between Freeze and Float options?",
    blocks: [
      {
        type: "table",
        headers: ["Freeze", "Float"],
        rows: [
          ["Candidate accepts the allotted seat without seeking upgradation.", "Candidate wants to participate in the next eligible round for a better seat."],
          ["Physical reporting is required for joining.", "Online document verification is available under the 2026 MCC scheme."],
          ["Seat is retained if admission is confirmed.", "Seat may be upgraded based on merit and choices."],
          ["No further upgradation is requested.", "Candidate must follow the next-round instructions."],
        ],
      },
      { type: "p", text: "Example: A student receives an MBBS seat in Government Medical College A but prefers Government Medical College B. If satisfied with College A, choose Freeze. If interested in an upgrade to College B, choose Float, subject to applicable rules." },
      { type: "note", text: "After Round 3, mandatory physical reporting applies to allotted candidates and applicable Float candidates who have not been upgraded." },
    ],
  },
  {
    c: 3,
    q: "What documents are required at the time of NEET UG college reporting?",
    blocks: [
      { type: "p", text: "Prepare the following original documents and attested photocopies." },
      { type: "checklist", items: docs },
      { type: "note", text: "This is a practical preparation checklist. Additional documents may be required by the allotted college or state authority." },
    ],
  },
  {
    c: 3,
    q: "What happens if a student does not carry original documents during reporting?",
    blocks: [
      {
        type: "ul",
        items: [
          "The college verifies the candidate's original certificates.",
          "Admission remains subject to successful document verification.",
          "Without required original documents, the candidate may not be allowed to complete admission.",
          "A photocopy or affidavit stating that original documents are deposited at another college is not automatically accepted as a substitute.",
          "Incorrect, invalid or mismatched certificates may result in cancellation of the allotted seat.",
          "Security deposit may also be forfeited under applicable counselling rules.",
        ],
      },
      { type: "note", text: "Students should arrange all original documents before counselling results are declared." },
    ],
  },
  {
    c: 3,
    q: "What are the important steps after reaching the allotted college for joining?",
    blocks: [
      { type: "p", text: "The candidate should complete these steps:" },
      {
        type: "ol",
        items: [
          "Report to the college admission department within the official reporting deadline.",
          "Present the allotment letter and original documents.",
          "Complete document verification.",
          "Complete the prescribed medical fitness examination.",
          "Pay the applicable tuition fee and other admission charges.",
          "Submit required undertakings, declarations and admission forms.",
          "Complete biometric or identity verification, if required.",
          "Obtain the official admission receipt and confirmation.",
          "Collect the joining or admission confirmation from the college.",
          "Follow the college's instructions regarding classes, hostel and academic commencement.",
        ],
      },
    ],
  },
  {
    c: 4,
    q: "What are your counselling packages for NEET UG & PG 2027?",
    blocks: [
      { type: "p", text: "Basic Data Package ₹4,999; Data + Personalised Counselling Assistance ₹14,999; Government Counselling Package (MCC + domicile state) ₹19,999; Private Counselling Package (MCC Deemed + 2–3 preferred states) ₹29,999. The same pricing applies to NEET UG and NEET PG." },
    ],
  },
  {
    c: 4,
    q: "How much does MBBS cost in India?",
    blocks: [
      { type: "p", text: "Approximate annual fees: government colleges ₹20,000–₹1.5 lakh; private ₹7.5 lakh–₹30 lakh; deemed universities ₹12 lakh–₹38 lakh; NRI quota ₹50 lakh–₹75 lakh." },
    ],
  },
];
