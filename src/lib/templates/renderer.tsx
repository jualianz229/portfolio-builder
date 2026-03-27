import {
  AboutCard,
  AboutPlain,
  ContactPanel,
  ExperienceTimeline,
  ExperienceCards,
  HeroCentered,
  HeroFrame,
  HeroImmersive,
  HeroMinimal,
  HeroSpotlight,
  HeroSplit,
  ProjectsCards,
  ProjectsEditorial,
  ProjectsGrid,
  ProjectsList,
  SkillsBars,
  SkillsCloud,
  AboutSplit,
  ContactMinimal,
  ContactSplit,
} from "@/components/portfolio/sections";
import { PortfolioBundle, PortfolioSection } from "@/types/domain";

export function renderSection(section: PortfolioSection, portfolio: PortfolioBundle) {
  switch (`${section.type}:${section.variant}`) {
    case "hero:centered":
      return <HeroCentered portfolio={portfolio} section={section} />;
    case "hero:split":
      return <HeroSplit portfolio={portfolio} section={section} />;
    case "hero:minimal":
      return <HeroMinimal portfolio={portfolio} section={section} />;
    case "hero:spotlight":
      return <HeroSpotlight portfolio={portfolio} section={section} />;
    case "hero:frame":
      return <HeroFrame portfolio={portfolio} section={section} />;
    case "hero:immersive":
      return <HeroImmersive portfolio={portfolio} section={section} />;
    case "about:card":
      return <AboutCard portfolio={portfolio} />;
    case "about:plain":
      return <AboutPlain portfolio={portfolio} />;
    case "about:split":
      return <AboutSplit portfolio={portfolio} />;
    case "projects:grid":
      return <ProjectsGrid portfolio={portfolio} />;
    case "projects:list":
      return <ProjectsList portfolio={portfolio} />;
    case "projects:cards":
      return <ProjectsCards portfolio={portfolio} />;
    case "projects:editorial":
      return <ProjectsEditorial portfolio={portfolio} />;
    case "experience:timeline":
      return <ExperienceTimeline portfolio={portfolio} />;
    case "experience:cards":
      return <ExperienceCards portfolio={portfolio} />;
    case "skills:cloud":
      return <SkillsCloud portfolio={portfolio} />;
    case "skills:bars":
      return <SkillsBars portfolio={portfolio} />;
    case "contact:panel":
      return <ContactPanel portfolio={portfolio} />;
    case "contact:minimal":
      return <ContactMinimal portfolio={portfolio} />;
    case "contact:split":
      return <ContactSplit portfolio={portfolio} />;
    default:
      return null;
  }
}
