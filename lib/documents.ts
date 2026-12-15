// Documents a candidate needs for MCC and state counselling and for college reporting.
// Shared by the home page checklist and the "What documents are required" FAQ.

export const coreDocuments = [
  "NEET UG Admit Card",
  "NEET UG Scorecard",
  "10th Marksheet and Certificate",
  "12th Marksheet and Passing Certificate",
  "Aadhaar Card / Valid ID Proof",
  "8 Passport-size Photographs",
  "MCC / State Registration Slip",
  "Seat Allotment Letter",
  "Original documents and photocopies",
];

export const conditionalDocuments = [
  "Category Certificate (if applicable)",
  "Domicile / Residence Certificate (State Quota)",
  "Income / Sub-category Certificate (if applicable)",
  "Migration Certificate (if required)",
  "Transfer Certificate (if required)",
  "Medical Fitness Certificate (if required)",
  "PwD: valid disability / UDID certificate and required assessment",
  "Defence quota certificate (if applicable)",
  "Freedom Fighter / relevant certificate (if applicable)",
  "NRI: passport, sponsorship affidavit and other applicable documents",
];

export const allDocuments = [...coreDocuments, ...conditionalDocuments];
