export type UserStatus = "draft" | "active" | "expired";
export type UserRole = "user" | "admin";

export type SectionType =
  | "hero"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "contact";

export type PortfolioSection = {
  type: SectionType;
  variant: string;
};

export type PortfolioTheme = {
  id: string;
  label: string;
  accent: string;
  accentSoft: string;
  accentStrong: string;
  pageBackground: string;
  surface: string;
  surfaceAlt: string;
  panel: string;
  panelInk: string;
  ink: string;
  muted: string;
  border: string;
  heroGradient: string;
  previewGradient: string;
};

export type TemplateDefinition = {
  id: string;
  name: string;
  description: string;
  previewGradient: string;
  sections: PortfolioSection[];
  theme: PortfolioTheme;
};

export type AppUser = {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  status: UserStatus;
  templateId: string;
};

export type ProfileData = {
  fullName: string;
  profession: string;
  bio: string;
  photoUrl: string;
};

export type ExperienceData = {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
};

export type ProjectData = {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  link: string;
  imageUrl: string;
};

export type SkillData = {
  id: string;
  name: string;
};

export type ContactData = {
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  instagram: string;
};

export type PortfolioRecord = {
  profile: ProfileData;
  experiences: ExperienceData[];
  projects: ProjectData[];
  skills: SkillData[];
  contact: ContactData;
};

export type PortfolioBundle = PortfolioRecord & {
  user: AppUser;
  template: TemplateDefinition;
};
