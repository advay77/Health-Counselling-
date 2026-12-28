import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

// Which business line a record belongs to. Medical = NEET UG/PG admission counselling,
// career = the new career counselling vertical. Kept apart as the brief requires.
export const vertical = pgEnum("vertical", ["medical", "career"]);
export const staffRole = pgEnum("staff_role", ["admin", "counsellor"]);
export const enquiryStatus = pgEnum("enquiry_status", ["new", "contacted", "converted", "closed"]);
export const slotStatus = pgEnum("slot_status", ["open", "held", "booked", "blocked"]);
export const bookingStatus = pgEnum("booking_status", [
  "pending_payment",
  "confirmed",
  "reschedule_requested",
  "completed",
  "cancelled",
  "no_show",
]);
export const reportStatus = pgEnum("report_status", ["not_started", "in_progress", "delivered"]);
export const paymentStatus = pgEnum("payment_status", ["created", "captured", "failed", "refunded"]);
export const postStatus = pgEnum("post_status", ["draft", "published"]);
export const outboxStatus = pgEnum("outbox_status", ["pending", "sent", "failed"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/** People who can sign in to /admin. auth_user_id links to Supabase Auth (auth.users.id). */
export const staff = pgTable(
  "staff",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    authUserId: uuid("auth_user_id").unique(),
    // Always stored in lower case.
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    role: staffRole("role").notNull().default("counsellor"),
    active: boolean("active").notNull().default(true),
    phone: text("phone"),
    // Counsellor profile, shown to students later.
    bio: text("bio"),
    languages: text("languages").array().notNull().default(sql`'{}'::text[]`),
    specialisations: text("specialisations").array().notNull().default(sql`'{}'::text[]`),
    ...timestamps,
  },
  (t) => [check("staff_email_lowercase", sql`${t.email} = lower(${t.email})`)],
);

/** Counselling packages. Prices are stored in paise so they stay exact. */
export const packages = pgTable(
  "packages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    vertical: vertical("vertical").notNull(),
    name: text("name").notNull(),
    pricePaise: integer("price_paise").notNull(),
    sessionMinutes: integer("session_minutes"),
    inclusions: text("inclusions").array().notNull().default(sql`'{}'::text[]`),
    deliverables: text("deliverables").array().notNull().default(sql`'{}'::text[]`),
    followUp: text("follow_up"),
    active: boolean("active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [index("packages_vertical_idx").on(t.vertical, t.sortOrder)],
);

/** Every website enquiry and registration, for both verticals. */
export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reference: text("reference").notNull().unique(),
    vertical: vertical("vertical").notNull(),
    status: enquiryStatus("status").notNull().default("new"),
    source: text("source").notNull().default("website"),

    studentName: text("student_name").notNull(),
    dateOfBirth: date("date_of_birth"),
    educationLevel: text("education_level"),
    institution: text("institution"),
    board: text("board"),
    stream: text("stream"),

    studentPhone: text("student_phone").notNull(),
    // Digits only, last 10, used to spot repeat enquiries.
    phoneKey: text("phone_key").notNull(),
    email: text("email"),
    parentName: text("parent_name"),
    parentPhone: text("parent_phone"),

    careerField: text("career_field"),
    concern: text("concern"),
    preferredPackageId: uuid("preferred_package_id").references(() => packages.id, { onDelete: "set null" }),
    sessionLanguage: text("session_language"),
    message: text("message"),
    // Vertical-specific answers that do not need their own column (NEET rank, category, domicile...).
    details: jsonb("details").$type<Record<string, string>>().notNull().default({}),

    consentPrivacy: boolean("consent_privacy").notNull().default(false),
    consentTerms: boolean("consent_terms").notNull().default(false),
    consentParent: boolean("consent_parent").notNull().default(false),
    consentMarketing: boolean("consent_marketing").notNull().default(false),
    consentedAt: timestamp("consented_at", { withTimezone: true }),

    assignedToId: uuid("assigned_to_id").references(() => staff.id, { onDelete: "set null" }),
    notes: text("notes"),
    ...timestamps,
  },
  (t) => [
    index("enquiries_status_idx").on(t.status, t.createdAt),
    index("enquiries_phone_idx").on(t.phoneKey, t.vertical, t.createdAt),
    index("enquiries_assigned_idx").on(t.assignedToId),
  ],
);

/** Time a counsellor is available. A slot is held while payment is in progress, then booked. */
export const availabilitySlots = pgTable(
  "availability_slots",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    counsellorId: uuid("counsellor_id")
      .notNull()
      .references(() => staff.id, { onDelete: "cascade" }),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    status: slotStatus("status").notNull().default("open"),
    heldUntil: timestamp("held_until", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("slots_counsellor_start_idx").on(t.counsellorId, t.startsAt),
    index("slots_open_idx").on(t.status, t.startsAt),
  ],
);

export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reference: text("reference").notNull().unique(),
    enquiryId: uuid("enquiry_id")
      .notNull()
      .references(() => enquiries.id, { onDelete: "restrict" }),
    packageId: uuid("package_id")
      .notNull()
      .references(() => packages.id, { onDelete: "restrict" }),
    counsellorId: uuid("counsellor_id").references(() => staff.id, { onDelete: "set null" }),
    // One booking per slot.
    slotId: uuid("slot_id")
      .unique()
      .references(() => availabilitySlots.id, { onDelete: "set null" }),
    status: bookingStatus("status").notNull().default("pending_payment"),
    amountPaise: integer("amount_paise").notNull(),
    // Private: only shown to signed-in staff and sent to the student directly.
    meetLink: text("meet_link"),
    calendarEventId: text("calendar_event_id"),
    reportStatus: reportStatus("report_status").notNull().default("not_started"),
    notes: text("notes"),
    ...timestamps,
  },
  (t) => [index("bookings_status_idx").on(t.status, t.createdAt), index("bookings_counsellor_idx").on(t.counsellorId)],
);

/** One row per gateway order. A booking is confirmed only from a verified webhook or signature. */
export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    bookingId: uuid("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "restrict" }),
    provider: text("provider").notNull().default("razorpay"),
    providerOrderId: text("provider_order_id").notNull().unique(),
    providerPaymentId: text("provider_payment_id").unique(),
    amountPaise: integer("amount_paise").notNull(),
    status: paymentStatus("status").notNull().default("created"),
    verifiedVia: text("verified_via"),
    raw: jsonb("raw"),
    ...timestamps,
  },
  (t) => [index("payments_booking_idx").on(t.bookingId)],
);

export const faqs = pgTable(
  "faqs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    vertical: vertical("vertical").notNull(),
    category: text("category"),
    question: text("question").notNull(),
    answer: text("answer").notNull(),
    published: boolean("published").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [index("faqs_vertical_idx").on(t.vertical, t.sortOrder)],
);

/** Only publish testimonials that can be backed up (a real, consenting student or parent). */
export const testimonials = pgTable("testimonials", {
  id: uuid("id").primaryKey().defaultRandom(),
  vertical: vertical("vertical").notNull(),
  name: text("name").notNull(),
  detail: text("detail"),
  quote: text("quote").notNull(),
  consentOnFile: boolean("consent_on_file").notNull().default(false),
  published: boolean("published").notNull().default(false),
  ...timestamps,
});

/** Request counts per client and time window, used to slow down bots on public endpoints. */
export const rateLimits = pgTable(
  "rate_limits",
  {
    // A hash of the client's IP and the rule name; the IP itself is never stored.
    key: text("key").notNull(),
    windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.key, t.windowStart] })],
);

/** Blog posts written in the admin panel. Body is Markdown; raw HTML in it is not rendered. */
export const blogPosts = pgTable(
  "blog_posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    vertical: vertical("vertical").notNull().default("medical"),
    // Indian state or UT the post is about, if any (e.g. "Uttar Pradesh").
    state: text("state"),
    excerpt: text("excerpt"),
    coverImageUrl: text("cover_image_url"),
    body: text("body").notNull().default(""),
    status: postStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    authorId: uuid("author_id").references(() => staff.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [index("blog_published_idx").on(t.status, t.publishedAt), index("blog_state_idx").on(t.state)],
);

/**
 * Events waiting to go to n8n (and from there to Airtable, WhatsApp, email).
 * Written in the same transaction as the change, sent afterwards, retried if n8n is down.
 */
export const outbox = pgTable(
  "outbox",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    event: text("event").notNull(),
    payload: jsonb("payload").notNull(),
    status: outboxStatus("status").notNull().default("pending"),
    attempts: integer("attempts").notNull().default(0),
    lastError: text("last_error"),
    nextAttemptAt: timestamp("next_attempt_at", { withTimezone: true }).notNull().defaultNow(),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("outbox_due_idx").on(t.status, t.nextAttemptAt)],
);

/** Who changed what in the admin panel. */
export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorId: uuid("actor_id").references(() => staff.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: uuid("entity_id"),
    changes: jsonb("changes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_entity_idx").on(t.entity, t.entityId)],
);

export type Staff = typeof staff.$inferSelect;
export type Package = typeof packages.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type BlogPost = typeof blogPosts.$inferSelect;
