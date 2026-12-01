export type FieldId = "game" | "ai" | "web" | "mobile" | "marketing" | "drone" | "robotics";

export const FIELD_IDS: FieldId[] = ["game", "ai", "web", "mobile", "marketing", "drone", "robotics"];

export interface ServicePage {
  lead: string;
  offers: { title: string; text: string }[];
}
export type ConceptId = "kanji" | "map" | "seal";

export interface Station {
  id: FieldId;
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
    about: string;
    faq: string;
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
  /** sourced figures; since round 4 only the service pages show them */
  now: {
    label: string;
    sourceLabel: string;
    note: string;
    items: Fact[];
  };
  studio: {
    label: string;
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    more: string;
    imageAlt: string;
    imageNote: string;
  };
  faq: {
    label: string;
    title: string;
    lead: string;
    items: { q: string; a: string; link?: { label: string; href: string } }[];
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
    /** short option names (粒 / 地図 / 判子) */
    names: Record<ConceptId, string>;
    /** full concept titles, used in page titles */
    titles: Record<ConceptId, string>;
  };
}
