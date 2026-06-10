export interface StatItem {
  num: string;
  label: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  location: string;
  role: string;
  bullets: string[];
}

export interface SkillCard {
  label: string;
  title: string;
  tags: string[];
}

export interface CaseStudy {
  num: string;
  company: string;
  year: string;
  title: string;
  titleEm: string;
  pills: { text: string; highlight?: boolean }[];
  cols: {
    label: string;
    paragraphs: string[];
  }[];
  results: { num: string; label: string }[];
}

export interface CertItem {
  name: string;
  sub: string;
}
