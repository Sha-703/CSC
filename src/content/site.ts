// Source de vérité éditable : src/content/data.json
// (modifiable depuis le site via l'espace administrateur caché, ou à la main ici)
import data from "./data.json";

export type DomainItem = {
  name: string;
  icon: "code" | "network" | "shield" | "server" | "database" | "cpu" | "brain" | "cloud" | "monitor";
  summary: string;
  activities: string[];
  level: string;
};

export type EventItem = {
  title: string;
  date: string;
  status: "À venir" | "Passé";
  type: string;
  place: string;
  description: string;
  photo?: string;
};

export const site = data.site;
export const navigation = data.navigation;
export const commitments = data.commitments;
export const pillars = data.pillars;
export const values = data.values;
export const domains = data.domains as DomainItem[];
export const programs = data.programs;
export const roadmap = data.roadmap;
export const events = data.events as EventItem[];
export const pastEvents = data.pastEvents as EventItem[];
export const projects = data.projects;
export const roles = data.roles;
export const faq = data.faq;
export const palette = data.palette;
export const gallery = data.gallery as { src: string; caption: string }[];
