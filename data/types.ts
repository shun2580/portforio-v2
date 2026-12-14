export interface HeroContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  githubUrl: string;
}

export interface AboutStrength {
  title: string;
  text: string;
}

export interface AboutContent {
  lead: string;
  strengths: AboutStrength[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

interface ProjectBase {
  title: string;
  period: string;
  overview: string;
  problem: string;
  result: string;
  tags: string[];
  githubUrl: string;
  storeUrl?: string;
}

export interface ProjectDetail {
  overview: string;
  problem: string;
  solution: string;
  result: string;
}

export interface WorkProject extends ProjectBase {
  kind: 'work';
  actions: string[];
  detail: ProjectDetail;
}

export interface PersonalProject extends ProjectBase {
  kind: 'personal';
  solution: string;
}

export type Project = WorkProject | PersonalProject;

export interface CareerEntry {
  company: string;
  period: string;
  role: string;
  description: string;
  highlights?: string[];
}

export interface ContactContent {
  email: string;
  github: string;
  zenn: string;
}
