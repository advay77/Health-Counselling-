export const legalContact = {
  name: "Aatrye Consulting",
  website: "https://www.aatryecounselling.in",
  phone: "+91 9211203953",
  phoneHref: "tel:+919211203953",
  email: "aatryeconsulting@gmail.com",
  address: "Delhi, India",
  effective: "12 December 2026",
};

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "note"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "contact" };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };
export type LegalDoc = { title: string; sections: LegalSection[]; signoff?: string; effective?: string };

const contact: LegalBlock = { type: "contact" };

export const privacyPolicy: LegalDoc = {
  effective: "26 December 2026",
  title: "Privacy Policy",
  sections: [
    {
      id: "introduction",
      title: "1. Introduction",
      blocks: [
        { type: "p", text: "Aatrye Consulting (\"Aatrye\", \"we\", \"our\" or \"us\") respects the privacy of students, parents, guardians, prospective candidates and website visitors." },
        { type: "p", text: "This Privacy Policy explains how we collect, use, store, disclose and protect personal information when you use our website, submit an enquiry or communicate with us through email, WhatsApp, telephone or other official channels." },
      ],
    },
    {
      id: "information",
      title: "2. Information We Collect",
      blocks: [
        { type: "p", text: "Depending on the service requested, we may collect:" },
        { type: "h3", text: "Personal and contact information" },
        { type: "ul", items: ["Full name", "Mobile number", "Email address", "City and state", "Parent or guardian contact information, where applicable"] },
        { type: "h3", text: "Academic information" },
        { type: "ul", items: ["NEET UG/PG examination details", "NEET score, rank and roll number, where required", "Academic qualifications and marks", "Category and eligibility details, where voluntarily provided", "Preferred courses, colleges and locations"] },
        { type: "h3", text: "Documents" },
        { type: "ul", items: ["Examination scorecards", "Academic certificates", "Eligibility documents", "Counselling-related documents supplied by candidates"] },
        { type: "h3", text: "Payment information" },
        { type: "ul", items: ["Payment amount and date", "Transaction reference or UTR number", "Payment screenshot voluntarily provided", "Payment verification and receipt status"] },
        { type: "p", text: "We collect only information reasonably necessary for the relevant service or lawful business purpose." },
        { type: "note", text: "Please never share your OTP, UPI PIN, banking password or account login credentials with us." },
      ],
    },
    {
      id: "collection",
      title: "3. How We Collect Information",
      blocks: [
        { type: "p", text: "Information may be collected through:" },
        { type: "ul", items: ["Website enquiry forms.", "Email communications.", "WhatsApp messages.", "Telephone conversations.", "Social media enquiries.", "Documents voluntarily supplied by candidates.", "Website cookies or analytics tools, where enabled."] },
      ],
    },
    {
      id: "use",
      title: "4. How We Use Information",
      blocks: [
        { type: "p", text: "We may use collected information to:" },
        { type: "ol", items: ["Respond to student and parent enquiries.", "Understand academic backgrounds and counselling requirements.", "Prepare candidate profiles.", "Analyse NEET ranks, eligibility and college/course options.", "Provide medical education counselling.", "Communicate counselling-related updates.", "Share payment instructions and manually verify payments.", "Issue payment receipts and enrolment confirmations.", "Provide customer support.", "Maintain accounting, business and legal records.", "Improve our website and services."] },
        { type: "p", text: "Promotional communication will be handled in accordance with applicable consent and communication requirements." },
      ],
    },
    {
      id: "sharing",
      title: "5. Sharing of Personal Information",
      blocks: [
        { type: "p", text: "Aatrye Consulting does not sell personal information." },
        { type: "p", text: "Information may be shared with authorised personnel and service providers who help operate our business, such as website hosting, email, communication and record-management providers." },
        { type: "p", text: "Candidate information may also be shared with an educational institution or relevant counselling-related organisation when necessary for a service requested by the candidate and appropriately authorised." },
        { type: "p", text: "Information may be disclosed where required by law or a competent authority." },
        { type: "p", text: "We aim to limit disclosure to information necessary for the relevant purpose." },
      ],
    },
    {
      id: "payment",
      title: "6. Payment Information",
      blocks: [
        { type: "p", text: "Aatrye currently uses a manual payment process." },
        { type: "p", text: "Payment instructions may be shared individually through authorised communication channels using a UPI ID or QR code." },
        { type: "p", text: "Candidates may voluntarily provide a transaction screenshot or reference for verification." },
        { type: "p", text: "A screenshot alone does not establish successful payment. Payment is confirmed only after actual receipt is verified by Aatrye." },
        { type: "p", text: "We do not request confidential banking authentication information." },
      ],
    },
    {
      id: "security",
      title: "7. Data Security",
      blocks: [
        { type: "p", text: "We take reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, alteration, disclosure or loss." },
        { type: "p", text: "However, no electronic transmission or storage system can be guaranteed to be completely secure." },
      ],
    },
    {
      id: "retention",
      title: "8. Data Retention",
      blocks: [
        { type: "p", text: "Personal information is retained only for the period reasonably necessary for the purpose for which it was collected, including service delivery, accounting, legal obligations and dispute resolution." },
        { type: "p", text: "Information no longer required will be deleted or anonymised where reasonably practicable, subject to applicable legal retention requirements." },
      ],
    },
    {
      id: "cookies",
      title: "9. Cookies and Analytics",
      blocks: [
        { type: "p", text: "Our website may use cookies or analytics technologies to understand website usage and improve functionality." },
        { type: "p", text: "Where such technologies are used, relevant information and choices will be provided in accordance with applicable requirements." },
        { type: "p", text: "Users may also manage cookies through their browser settings." },
      ],
    },
    {
      id: "rights",
      title: "10. Your Rights",
      blocks: [
        { type: "p", text: "Subject to applicable law, individuals may request:" },
        { type: "ul", items: ["Access to information concerning their personal data.", "Correction or updating of inaccurate information.", "Erasure of personal data where legally permissible.", "Withdrawal of consent where processing is based on consent.", "Information about available grievance and complaint procedures."] },
        { type: "p", text: "Requests should be submitted using the official contact information below." },
      ],
    },
    {
      id: "minors",
      title: "11. Children and Minors",
      blocks: [
        { type: "p", text: "Where personal data relates to a person under 18, Aatrye will handle it in accordance with applicable child-data protection requirements, including obtaining verifiable parental or lawful guardian consent where required." },
      ],
    },
    {
      id: "third-parties",
      title: "12. Third-Party Platforms",
      blocks: [
        { type: "p", text: "Our services may involve WhatsApp, email providers, social media platforms, educational institutions and other external services." },
        { type: "p", text: "When you submit the enquiry form on this website, your details are sent to two service providers that process them on our behalf: Web3Forms, which delivers the enquiry to our official email inbox, and Google (Google Sheets and Apps Script), where the enquiry is stored in our leads sheet so a counsellor can follow up. If you choose to message us on WhatsApp, your details are also shared through WhatsApp." },
        { type: "p", text: "Those platforms may process information under their own privacy policies and terms. Aatrye does not control their independent privacy practices." },
      ],
    },
    {
      id: "changes",
      title: "13. Changes to This Policy",
      blocks: [
        { type: "p", text: "We may revise this Privacy Policy to reflect changes in our services, technology or applicable law." },
        { type: "p", text: "The updated policy will be published on this website with a revised effective date." },
      ],
    },
    {
      id: "contact",
      title: "14. Contact and Grievance Requests",
      blocks: [
        contact,
        { type: "p", text: "Privacy complaints and requests may be sent through the above official contact details. We will address them within applicable legal timelines." },
      ],
    },
  ],
};

export const termsPolicy: LegalDoc = {
  title: "Terms & Conditions",
  signoff: "Aatrye Consulting – Your Education. Your Future. Our Guidance.",
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      blocks: [
        { type: "p", text: "These Terms & Conditions govern the use of the Aatrye Consulting website and the counselling and related services offered by Aatrye." },
        { type: "p", text: "By accessing our website, submitting an enquiry or purchasing a service, you agree to these terms." },
      ],
    },
    {
      id: "services",
      title: "2. About Our Services",
      blocks: [
        { type: "p", text: "Aatrye Consulting provides medical education counselling and admission-related guidance, including services relating to:" },
        { type: "ul", items: ["NEET UG and PG counselling.", "MBBS and BDS admission guidance.", "AYUSH courses, including BAMS, BHMS and BUMS.", "NRI quota admission guidance.", "Management quota admission guidance.", "College prediction and rank-based analysis.", "Choice-filling guidance.", "Candidate profile preparation.", "Document organisation and counselling assistance."] },
        { type: "p", text: "The exact scope of each paid service will be communicated before payment." },
      ],
    },
    {
      id: "eligibility",
      title: "3. Eligibility and Candidate Responsibilities",
      blocks: [
        { type: "p", text: "Candidates must provide accurate, complete and genuine information." },
        { type: "p", text: "Candidates are responsible for:" },
        { type: "ul", items: ["Providing correct NEET scores and ranks.", "Supplying genuine academic documents.", "Providing accurate eligibility and category information.", "Checking official counselling notifications.", "Meeting applicable registration and reporting deadlines.", "Informing Aatrye of material changes in their details."] },
        { type: "p", text: "Aatrye may decline or suspend services where materially false, misleading or fraudulent information is provided." },
        { type: "p", text: "Where a candidate is a minor, a parent or lawful guardian must participate as required by applicable law." },
      ],
    },
    {
      id: "nature",
      title: "4. Nature of Counselling Services",
      blocks: [
        { type: "p", text: "Aatrye provides guidance and assistance based on candidate information, service scope and available official admission information." },
        { type: "p", text: "Aatrye is an independent consultancy and does not control government counselling authorities, examination bodies, universities or medical colleges." },
        { type: "note", text: "No guaranteed admission, guaranteed seat allotment, guaranteed college, guaranteed rank or guaranteed examination result is offered." },
        { type: "p", text: "Actual admission depends on applicable eligibility, NEET results, official merit lists, counselling rules, candidate preferences, seat availability and decisions of the competent authorities." },
      ],
    },
    {
      id: "accuracy",
      title: "5. Accuracy of Admission Information",
      blocks: [
        { type: "p", text: "Admission rules, cut-offs, fees, eligibility requirements and counselling schedules may change." },
        { type: "p", text: "Candidates should verify important information through the relevant official authorities and institutions." },
        { type: "p", text: "Where information provided by Aatrye differs from an official notification, the official notification will prevail." },
      ],
    },
    {
      id: "fees",
      title: "6. Fees and Service Confirmation",
      blocks: [
        { type: "p", text: "The fee and scope of the selected service will be communicated before payment." },
        { type: "p", text: "Candidates should review and accept the service description and applicable fee before making payment." },
        { type: "p", text: "An enquiry alone does not constitute enrolment." },
        { type: "p", text: "Service activation takes place after payment has been received, manually verified and confirmed by Aatrye, unless a different arrangement has been expressly agreed." },
      ],
    },
    {
      id: "communication",
      title: "7. Communication",
      blocks: [
        { type: "p", text: "Aatrye may communicate through its website, official email, WhatsApp and telephone." },
        { type: "p", text: "Candidates should provide accurate contact information and check their communications regularly." },
        { type: "p", text: "Aatrye is not responsible for missed messages resulting from incorrect contact details or independent failures of third-party communication platforms." },
      ],
    },
    {
      id: "ip",
      title: "8. Intellectual Property",
      blocks: [
        { type: "p", text: "Original website content, branding, graphics, reports, formats and other proprietary materials belonging to Aatrye may not be copied, sold, redistributed or commercially exploited without written permission." },
        { type: "p", text: "Materials provided to candidates may be used for their personal educational and counselling purposes, subject to the agreed service." },
      ],
    },
    {
      id: "prohibited",
      title: "9. Prohibited Activities",
      blocks: [
        { type: "p", text: "Users must not:" },
        { type: "ul", items: ["Submit forged or misleading documents.", "Impersonate another person.", "Misuse Aatrye payment instructions.", "Attempt unauthorised access to the website or systems.", "Copy or commercially misuse proprietary material.", "Harass or threaten employees or representatives.", "Use the website or services for unlawful activities."] },
      ],
    },
    {
      id: "suspension",
      title: "10. Suspension and Termination",
      blocks: [
        { type: "p", text: "Aatrye may suspend or terminate services for fraud, serious misconduct, unlawful activity or material breach of these terms." },
        { type: "p", text: "Any payment or refund consequences will be dealt with under the applicable Payment, Cancellation and Refund Policy and applicable law." },
      ],
    },
    {
      id: "third-parties",
      title: "11. Third-Party Websites and Institutions",
      blocks: [
        { type: "p", text: "Our website may contain links to external platforms, institutions or government authorities." },
        { type: "p", text: "Aatrye is not responsible for the independent operation, content or policies of those external platforms." },
      ],
    },
    {
      id: "liability",
      title: "12. Liability",
      blocks: [
        { type: "p", text: "Aatrye will exercise reasonable care in delivering the agreed services." },
        { type: "p", text: "Nothing in these terms excludes liability, remedies or consumer rights that cannot lawfully be excluded or restricted." },
        { type: "p", text: "Aatrye is not responsible for admission decisions, examination results, official rule changes or third-party decisions outside its reasonable control." },
      ],
    },
    {
      id: "changes",
      title: "13. Changes to Terms",
      blocks: [
        { type: "p", text: "Updated terms will be published on the website with a revised effective date." },
        { type: "p", text: "Any change to an existing paid service arrangement will be communicated where required." },
      ],
    },
    {
      id: "law",
      title: "14. Governing Law and Disputes",
      blocks: [
        { type: "p", text: "These terms are governed by the laws of India." },
        { type: "p", text: "Disputes will be handled in accordance with applicable Indian law, including any available consumer remedies. Nothing in these terms prevents a consumer from approaching a competent consumer authority or forum where legally entitled to do so." },
      ],
    },
    {
      id: "contact",
      title: "15. Contact Information",
      blocks: [contact],
    },
  ],
};

export const paymentPolicy: LegalDoc = {
  title: "Payment, Cancellation, Refund & Subscription Policy",
  signoff: "Aatrye Consulting – Your Education. Your Future. Our Guidance.",
  sections: [
    {
      id: "introduction",
      title: "1. Introduction",
      blocks: [
        { type: "p", text: "This policy explains how candidates make payments, how Aatrye verifies transactions, when services are activated, and how cancellations, refunds and renewals are handled." },
        { type: "p", text: "Aatrye Consulting currently follows a manual payment process. Automated payment gateway and recurring subscription facilities are not currently offered." },
      ],
    },
    {
      id: "methods",
      title: "2. Available Payment Methods",
      blocks: [
        { type: "p", text: "Candidates may make payments through payment instructions individually communicated by authorised Aatrye representatives." },
        { type: "p", text: "Current payment methods:" },
        { type: "ul", items: ["UPI ID.", "UPI QR code.", "Other payment methods expressly confirmed by Aatrye."] },
        { type: "p", text: "Payment details will be communicated through official email or WhatsApp after the candidate's enquiry and service-fee confirmation." },
        { type: "p", text: "Candidates should not transfer money to unverified accounts or individuals." },
      ],
    },
    {
      id: "process",
      title: "3. Manual Payment Process",
      blocks: [
        { type: "p", text: "The payment procedure is as follows:" },
        { type: "ol", items: ["Candidate submits an enquiry.", "Aatrye contacts the candidate through email or WhatsApp.", "Service details and applicable fees are communicated.", "An authorised QR code or UPI ID is shared.", "Candidate completes the transaction.", "Candidate may share a payment screenshot or transaction reference.", "Aatrye manually checks actual receipt of the amount.", "A payment acknowledgement or receipt is issued after verification.", "Candidate enrolment and the agreed service are activated."] },
      ],
    },
    {
      id: "verification",
      title: "4. Payment Verification",
      blocks: [
        { type: "p", text: "A payment screenshot or transaction reference alone does not establish successful payment." },
        { type: "p", text: "Payment is considered confirmed only when the actual funds have been received and verified by Aatrye." },
        { type: "p", text: "Where a transaction is pending, failed, reversed or not received, service activation may remain pending until the issue is resolved." },
        { type: "note", text: "Aatrye will never request a candidate's UPI PIN, OTP or banking password." },
      ],
    },
    {
      id: "receipts",
      title: "5. Payment Receipts",
      blocks: [
        { type: "p", text: "Following successful verification, Aatrye will issue an appropriate receipt or payment acknowledgement containing relevant details, such as:" },
        { type: "ul", items: ["Candidate's name.", "Payment amount.", "Transaction date.", "Transaction reference.", "Service purchased.", "Payment confirmation status."] },
        { type: "p", text: "Candidates should retain their receipts." },
      ],
    },
    {
      id: "fees",
      title: "6. Service Fees",
      blocks: [
        { type: "p", text: "The applicable fee will be communicated before payment." },
        { type: "p", text: "Fees may differ depending on:" },
        { type: "ul", items: ["Type of counselling service.", "Course and admission category.", "Scope of work.", "Duration and validity.", "Additional services requested."] },
        { type: "p", text: "Any applicable taxes or additional charges will be disclosed before payment as required by law." },
        { type: "p", text: "No uncommunicated or unauthorised payment should be made." },
      ],
    },
    {
      id: "cancellation",
      title: "7. Cancellation Policy",
      blocks: [
        { type: "p", text: "A candidate may request cancellation by contacting Aatrye through official email or WhatsApp." },
        { type: "p", text: "Cancellation requests will be evaluated based on:" },
        { type: "ul", items: ["The service purchased.", "Whether the service has started.", "Work already completed.", "Deliverables already provided.", "Any agreed service-specific cancellation conditions.", "Applicable consumer protection law."] },
        { type: "p", text: "Cancellation does not automatically mean that the entire payment will be forfeited." },
      ],
    },
    {
      id: "refunds",
      title: "8. Refund Policy",
      blocks: [
        { type: "p", text: "Refund requests will be reviewed fairly, based on the circumstances and applicable law." },
        { type: "p", text: "The following situations may be considered for refunds:" },
        { type: "h3", text: "A. Duplicate payment" },
        { type: "p", text: "Verified duplicate payments will be reviewed for refund of the excess amount." },
        { type: "h3", text: "B. Failed or unsuccessful transaction" },
        { type: "p", text: "Where a candidate's account is debited but Aatrye has not received the amount, the candidate should contact their bank or payment provider. Any amount actually received by Aatrye in error will be reviewed for refund." },
        { type: "h3", text: "C. Cancellation before commencement" },
        { type: "p", text: "Where cancellation is requested before the agreed service starts, the amount eligible for refund will be assessed based on the service agreement and any properly disclosed costs already incurred." },
        { type: "h3", text: "D. Service not provided" },
        { type: "p", text: "If Aatrye is unable to provide an agreed paid service, the unprovided portion will be considered for refund." },
        { type: "h3", text: "E. Partially completed services" },
        { type: "p", text: "Where a service has been partly completed, the refund assessment will consider the work completed and the portion not provided." },
        { type: "h3", text: "F. Other exceptional circumstances" },
        { type: "p", text: "Other requests will be considered individually in accordance with the agreed service terms and applicable law." },
        { type: "p", text: "Nothing in this policy removes any mandatory statutory refund or consumer remedy." },
      ],
    },
    {
      id: "refund-requests",
      title: "9. Refund Request Procedure",
      blocks: [
        { type: "p", text: "Candidates should submit requests through:" },
        { type: "ul", items: ["WhatsApp: +91 9211203953", "Email: aatryeconsulting@gmail.com"] },
        { type: "p", text: "Please include:" },
        { type: "ul", items: ["Candidate's full name.", "Registered mobile number.", "Service purchased.", "Payment amount and date.", "Transaction reference.", "Reason for the request."] },
        { type: "p", text: "Aatrye may request additional information reasonably necessary to verify the request." },
        { type: "p", text: "Approved refunds will be processed within the applicable legal or communicated processing timeframe, subject to banking and payment-provider processing." },
      ],
    },
    {
      id: "subscription",
      title: "10. Subscription and Renewal Policy",
      blocks: [
        { type: "p", text: "Aatrye may offer packages or subscription-based counselling services where their terms are communicated separately." },
        { type: "p", text: "Each package or subscription must clearly disclose:" },
        { type: "ul", items: ["Package or subscription name.", "Included services.", "Total fee.", "Validity period.", "Commencement and expiry dates.", "Renewal conditions.", "Cancellation and refund conditions."] },
        { type: "h3", text: "Current payment arrangement" },
        { type: "ol", items: ["No automatic recurring debit is enabled.", "No automatic monthly or yearly renewal is enabled.", "Subscription or package payments are collected manually.", "Renewal requires a fresh payment by the candidate.", "Renewal is confirmed only after manual verification.", "Expired packages do not renew automatically."] },
      ],
    },
    {
      id: "expiry",
      title: "11. Subscription Expiry and Cancellation",
      blocks: [
        { type: "p", text: "A package or subscription expires on its communicated expiry date unless renewed." },
        { type: "p", text: "Candidates may request cancellation through official communication channels." },
        { type: "p", text: "Any refund arising from cancellation will be assessed under the applicable refund conditions and law." },
      ],
    },
    {
      id: "safety",
      title: "12. Payment Safety",
      blocks: [
        { type: "p", text: "Candidates should:" },
        { type: "ul", items: ["Verify payment instructions before transferring money.", "Use only payment details shared by authorised Aatrye representatives.", "Retain transaction references.", "Avoid sharing confidential banking information.", "Report suspicious payment requests immediately."] },
      ],
    },
    {
      id: "changes",
      title: "13. Changes to This Policy",
      blocks: [
        { type: "p", text: "Aatrye may update this policy when payment arrangements, service packages or applicable laws change." },
        { type: "p", text: "Updated terms will be published on the website." },
      ],
    },
    {
      id: "contact",
      title: "14. Contact Information",
      blocks: [contact],
    },
  ],
};

export const continuationPolicy: LegalDoc = {
  title: "Refund, Cancellation and Service Continuation Policy",
  sections: [
    {
      id: "continuation-approach",
      title: "Our approach",
      blocks: [
        { type: "p", text: "Aatrye Consulting understands that medical admission counselling can involve changing circumstances, financial difficulties, increased competition and uncertainty in admission outcomes." },
        { type: "p", text: "We aim to treat every candidate fairly and reasonably." },
      ],
    },
    {
      id: "continuation-withdrawal",
      title: "1. Voluntary Withdrawal by Candidate",
      blocks: [
        { type: "p", text: "If a candidate independently decides to discontinue the counselling service, withdraws from the admission process or no longer wishes to proceed after enrolment, the payment will not automatically become refundable." },
        { type: "p", text: "Any refund request will be evaluated based on the service already provided, work completed, applicable service agreement and applicable consumer protection laws." },
      ],
    },
    {
      id: "continuation-difficulties",
      title: "2. Financial Difficulties or Admission Challenges",
      blocks: [
        { type: "p", text: "If a candidate is unable to proceed with admission during the current counselling year because of financial difficulties, changing circumstances, admission competition or other genuine reasons, Aatrye Consulting may, subject to mutual agreement, provide an opportunity to continue the counselling service in the following admission year." },
        { type: "p", text: "This arrangement may be considered where:" },
        { type: "ul", items: ["The candidate genuinely wishes to continue with Aatrye.", "The candidate understands the changing admission environment.", "The candidate agrees to the continuation arrangement.", "The requested continuation is within the scope of the originally purchased service or an agreed revised arrangement."] },
      ],
    },
    {
      id: "continuation-next-year",
      title: "3. Continuation into the Next Admission Year",
      blocks: [
        { type: "p", text: "Where Aatrye approves continuation, the candidate's eligible counselling support may be carried forward to the next admission year without requiring the candidate to purchase the same service again, subject to the agreed scope and conditions." },
        { type: "p", text: "Any additional services, statutory charges or newly requested work outside the original agreement may be charged separately after prior communication and agreement." },
        { type: "note", text: "Continuation is not an admission guarantee or a guarantee of seat allotment in the following year." },
      ],
    },
    {
      id: "continuation-refunds",
      title: "4. Refund Requests",
      blocks: [
        { type: "p", text: "Refund requests will be considered individually, taking into account the nature of the service, work completed, circumstances of the candidate and applicable law." },
        { type: "p", text: "Where a service has not been provided or Aatrye is unable to deliver an agreed service, the unprovided portion will be considered for an appropriate refund." },
        { type: "p", text: "Nothing in this policy limits any mandatory refund rights or remedies available under applicable law." },
      ],
    },
    {
      id: "continuation-mutual",
      title: "5. Mutual Understanding",
      blocks: [
        { type: "p", text: "Aatrye Consulting believes in maintaining long-term relationships with candidates and parents. Wherever reasonably possible, we will try to find a fair solution through mutual understanding rather than automatically terminating the counselling relationship." },
      ],
    },
  ],
};
