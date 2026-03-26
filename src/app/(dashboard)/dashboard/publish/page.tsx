import { PublishPanel } from "@/components/dashboard/publish-panel";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function PublishPage() {
  const appUser = await getCurrentAppUser();

  if (!appUser) {
    return null;
  }

  return <PublishPanel appUser={appUser} />;
}
