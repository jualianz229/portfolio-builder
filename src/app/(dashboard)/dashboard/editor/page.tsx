import { PortfolioEditor } from "@/components/dashboard/portfolio-editor";
import {
  getCurrentPortfolioData,
  getCurrentTemplate,
  getTemplateList,
} from "@/lib/domain/portfolio";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function DashboardEditorPage() {
  const [appUser, portfolio, template, templates] = await Promise.all([
    getCurrentAppUser(),
    getCurrentPortfolioData(),
    getCurrentTemplate(),
    getTemplateList(),
  ]);

  if (!appUser) {
    return null;
  }

  return (
    <PortfolioEditor
      appUser={appUser}
      initialData={portfolio}
      currentTemplate={template}
      templates={templates}
    />
  );
}
