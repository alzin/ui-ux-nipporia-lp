export type FieldId = "game" | "ai" | "web" | "mobile" | "marketing" | "drone" | "robotics";

export const FIELD_IDS: FieldId[] = ["game", "ai", "web", "mobile", "marketing", "drone", "robotics"];

export interface ServicePage {
  lead: string;
  offers: { title: string; text: string }[];
}
export type ConceptId = "kanji" | "map" | "seal";

export interface Station {
  id: FieldId;
  /** the single kanji used by concept A and as an accent elsewhere */
  kanji: string;
  /** small reading / gloss shown beside the kanji */
  reading: string;
  name: string;
  title: string;
  text: string;
  builds: string[];
  /** district name for concept B (One Map) */
  district: string;
}

export interface Fact {
  field: FieldId;
  figure: string;
  note: string;
  text: string;
  source: string;
  url: string;
  date: string;
}

export interface WorkItem {
  slug: "kanji-dash" | "ai-academy" | "mac-hadis";
  name: string;
  kind: string;
  url: string;
  urlLabel: string;
  summary: string;
  seen: string[];
  fields: FieldId[];
  extraLink?: { label: string; url: string };
}

export interface MotionCopy {
  meta: { title: string; description: string };
  nav: {
    fields: string;
    works: string;
    now: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    skip: string;
    motionOff: string;
    motionOn: string;
    services: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    title: string[];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
  };
  stage: {
    label: string;
    title: string;
    lead: Record<ConceptId, string>;
    hint: Record<ConceptId, string>;
    /** shown instead of lead + hint when the visitor prefers reduced motion */
    still: string;
    jump: string;
    buildsLabel: string;
    stations: Station[];
  };
  works: {
    label: string;
    title: string;
    lead: string;
    seenLabel: string;
    visit: string;
    items: WorkItem[];
  };
  now: {
    label: string;
    title: string;
    lead: string;
    sourceLabel: string;
    note: string;
    items: Fact[];
  };
  process: {
    label: string;
    title: string;
    steps: { title: string; text: string }[];
  };
  contact: {
    label: string;
    title: string;
    lead: string;
    emailLabel: string;
    email: string;
    required: string;
    privacy: string;
  };
  services: {
    label: string;
    more: string;
    back: string;
    offersLabel: string;
    worksLabel: string;
    nowLabel: string;
    otherLabel: string;
    ctaTitle: string;
    ctaText: string;
    pages: Record<FieldId, ServicePage>;
  };
  footer: {
    tagline: string;
    explore: string;
    company: string;
    legal: string;
    blog: string;
    overview: string;
    privacy: string;
    terms: string;
    commerce: string;
  };
  concepts: {
    label: string;
    note: string;
    names: Record<ConceptId, string>;
  };
}
