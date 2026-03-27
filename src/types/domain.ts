export type UserStatus = "draft" | "active" | "expired";
export type UserRole = "super_admin" | "admin" | "member";
export type MembershipTier = "free" | "paid";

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

export type TemplateCategory =
  | "developer"
  | "designer"
  | "freelancer"
  | "agency"
  | "executive"
  | "minimal"
  | "dark";

export type TemplateDefinition = {
  id: string;
  name: string;
  description: string;
  previewGradient: string;
  sections: PortfolioSection[];
  theme: PortfolioTheme;
  category: TemplateCategory;
  layoutStyle?: "canvas" | "editorial" | "board" | "campaign" | "minimal";
};

export type AppUser = {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  membership: MembershipTier;
  status: UserStatus;
  templateId: string;
};

export type CustomDomainStatus =
  | "draft"
  | "pending_dns"
  | "verified"
  | "failed";

export type CustomDomainRecord = {
  id: string;
  domain: string;
  status: CustomDomainStatus;
  dnsTarget: string;
  verificationMessage: string;
  createdAt: string;
  updatedAt: string;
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
