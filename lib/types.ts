export const PILLARS = ["process", "technical", "team", "docs"] as const;
export type Pillar = (typeof PILLARS)[number];

export const PHASES = ["plan", "build", "document", "defend"] as const;
export type Phase = (typeof PHASES)[number];

export const ROLES = ["project-manager", "developer", "qa"] as const;
export type RoleId = (typeof ROLES)[number];

export interface GuideFrontmatter {
  title: string;
  description: string;
  pillar: Pillar;
  phase: Phase;
  order: number;
  updated: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
}

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Guide extends GuideFrontmatter {
  slug: string;
  content: string;
  readingTime: number;
  headings: Heading[];
}

export type GuideSummary = Omit<Guide, "content" | "headings">;

export type SearchKind = "guide" | "standard" | "role" | "scc" | "diagram";

export interface SearchEntry {
  slug: string;
  href: string;
  kind: SearchKind;
  title: string;
  description: string;
  pillar?: Pillar;
  phase?: Phase;
  tags: string[];
  headings: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  guideSlug: string;
  pillar: Pillar;
}

export interface PhaseMeta {
  id: Phase;
  name: string;
  order: number;
  tagline: string;
  description: string;
  youAreHere: string[];
  milestone: string;
}

export interface PillarMeta {
  id: Pillar;
  name: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface TemplateMeta {
  slug: string;
  title: string;
  description: string;
  file: string;
  format: string;
  category: string;
  updated: string;
  code?: "MOA" | "SRS" | "SDD" | "SPMP" | "STD";
  guideSlug?: string;
  secondaryGuideSlug?: string;
  standardSlug?: "srs" | "sdd" | "std" | "spmp";
  schoolGuideUrl?: string;
}

export interface StandardSection {
  title: string;
  description: string;
}

export interface ReviewGate {
  name: string;
  entry: string[];
  exit: string[];
}

export interface StandardsDoc {
  slug: "srs" | "sdd" | "std" | "spmp";
  code: string;
  name: string;
  standard: string;
  purpose: string;
  owner: RoleId;
  tags: string[];
  sections: StandardSection[];
  responsibilities: Record<RoleId, string>;
  reviewGate: ReviewGate;
  panelQuestions: string[];
  template: string;
  relatedGuides: string[];
}

export interface RoleStandardTouchpoint {
  docSlug: StandardsDoc["slug"] | "traceability";
  responsibility: string;
}

export interface RolePhaseFocus {
  phase: Phase;
  focus: string;
  deliverable: string;
}

export interface RoleHandoff {
  from: string;
  to: string;
  artifact: string;
}

export interface RoleDiscovery {
  focus: string;
  tasks: string[];
  followUp: string;
}

export interface DiscoveryStage {
  id: string;
  title: string;
  summary: string;
  tasks: string[];
  followUp: string;
}

export interface DiscoveryExample {
  title: string;
  scenario: string;
  decisions: Array<{ label: string; detail: string }>;
}

export interface RolePlaybook {
  slug: RoleId;
  name: string;
  short: string;
  mission: string;
  realityCheck?: {
    title: string;
    body: string;
  };
  diagrams?: Array<{
    name: string;
    purpose: string;
  }>;
  discovery: RoleDiscovery;
  owns: string[];
  standards: RoleStandardTouchpoint[];
  phaseFocus: RolePhaseFocus[];
  weeklyRhythm: string[];
  handoffs: RoleHandoff[];
  redFlags: string[];
}

export type SccTerm = 1 | 2;

export interface SccTermSchedule {
  yearLevel: string;
  semester: string;
  academicYear: string;
}

export interface SccSrsSection {
  number: string;
  title: string;
  detail: string;
  children?: Array<{
    number: string;
    title: string;
    detail: string;
  }>;
}

export interface SccFrontMatterItem {
  title: string;
  detail: string;
}

export interface SccTimelineMilestone {
  id: string;
  term: SccTerm;
  timing: string;
  title: string;
  phase: Phase;
  focus: string;
  deliverables: string[];
  documents: string[];
  guideSlugs: string[];
  templateSlugs: string[];
  roleFocus: {
    pm: string;
    developer: string;
    qa: string;
  };
}
