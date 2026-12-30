// Career Counselling copy, from the client's brief (AATRYE Career Counselling requirements).
// Only claims AATRYE can back up: no numbers, rankings or results.

export const audiences = [
  { id: "class-9-10", t: "Class 9–10 Students", d: "Stream and subject selection.", pts: ["Science, Commerce or Arts: which fits you", "Subject choices for Class 11", "Early career exploration"], bg: "#CDEFE4", accent: "#0D9488", level: "Class 9–10" },
  { id: "class-11-12", t: "Class 11–12 Students", d: "Career exploration, courses and entrance examinations.", pts: ["Careers that match your stream", "Courses to aim for", "Which entrance exams to take"], bg: "#FFE3D6", accent: "#C2410C", level: "Class 11–12" },
  { id: "after-12th", t: "After 12th Students", d: "Degree selection, college research and admission pathways.", pts: ["Choosing the right degree", "Researching and shortlisting colleges", "Admission routes and timelines"], bg: "#FFEFC2", accent: "#8A6100", level: "Completed Class 12" },
  { id: "college", t: "College Students", d: "Higher education, specialization and career planning.", pts: ["Specialization choices", "Higher studies in India or abroad", "Planning your first career steps"], bg: "#DCE8FF", accent: "#1D4ED8", level: "Undergraduate / college" },
] as const;

export const services = [
  { t: "Career Discovery and Exploration", d: "Understand your interests and strengths, and the careers that fit them." },
  { t: "Stream Selection Guidance", d: "Choose between Science, Commerce and Arts with a clear reason." },
  { t: "Course and Degree Selection", d: "Compare courses and degrees by what they lead to." },
  { t: "College Shortlisting", d: "A shortlist built around your goals, budget and location." },
  { t: "Entrance Examination Guidance", d: "Which exams to take for your chosen path, and when." },
  { t: "Higher Education Planning", d: "Postgraduate and specialization options, in India and abroad." },
  { t: "Personalized Career Roadmap", d: "A step-by-step plan from where you are to where you want to be." },
  { t: "Parent-Student Counselling", d: "Sessions where parents and students decide together." },
] as const;

export const steps = [
  { t: "Submit your enquiry", d: "Tell us about the student in a short form." },
  { t: "Complete your student profile", d: "Class, interests, strengths and concerns." },
  { t: "Book an online session", d: "Pick a time that suits you and your parents." },
  { t: "Get your recommendations", d: "Personalized advice and a roadmap." },
  { t: "Follow-up support", d: "As included in your package." },
] as const;

export const reasons = [
  { t: "Personalized, student-focused", d: "Advice built around one student, not a template." },
  { t: "Expert-led guidance", d: "Sessions with experienced counsellors." },
  { t: "Research-backed information", d: "Course, college and exam facts from current sources." },
  { t: "Transparent service and pricing", d: "Prices and inclusions shown up front." },
  { t: "Online, from home", d: "Sessions on video call, wherever you are." },
  { t: "Practical career planning", d: "Clear next steps you can act on." },
] as const;

// Policy answers (rescheduling window, refunds) must be confirmed by AATRYE before launch.
export const faqs = [
  { q: "Who can take career counselling?", a: "Students in Class 9–10, Class 11–12, students who have finished Class 12, and college students. Parents are welcome to join." },
  { q: "Are the sessions online?", a: "Yes. All sessions are held online on a video call. You get the meeting link after your booking is confirmed." },
  { q: "Can parents join the session?", a: "Yes, and we encourage it, especially for students in school. Parent-student counselling is one of our services." },
  { q: "Will I get a report or roadmap?", a: "That depends on the package. Each package lists its deliverables, such as a personalized career roadmap." },
  { q: "How do I pay?", a: "Online through a secure payment gateway. Your booking is confirmed only after the payment is verified." },
  { q: "Can I reschedule my session?", a: "Yes. Send a rescheduling request before your session and we will offer another available slot." },
  { q: "What is the refund policy?", a: "Refunds follow our payment terms. Please read them before booking or ask us on WhatsApp." },
] as const;

export const educationLevels = ["Class 9", "Class 10", "Class 11", "Class 12", "Completed Class 12", "Undergraduate", "Postgraduate", "Other"];
export const streams = ["Science (PCM)", "Science (PCB)", "Science (PCMB)", "Commerce", "Arts / Humanities", "Not chosen yet", "Other"];
export const languages = ["English", "Hindi", "Hinglish"];
