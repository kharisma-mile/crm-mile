import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { Topbar } from "@/components/topbar";
import { DashboardPage } from "@/pages/dashboard";
import { LeadsPage } from "@/pages/leads";
import { AccountsPage } from "@/pages/accounts";
import { ContactsPage } from "@/pages/contacts";
import { OpportunitiesPage } from "@/pages/opportunities";
import { ActivitiesPage } from "@/pages/activities";
import { ApprovalsPage } from "@/pages/approvals";
import { SettingsPage } from "@/pages/settings";
import { GamificationProvider } from "@/store/gamification";

const PAGES: Record<string, () => JSX.Element> = {
  dashboard: DashboardPage,
  leads: LeadsPage,
  accounts: AccountsPage,
  contacts: ContactsPage,
  opportunities: OpportunitiesPage,
  activities: ActivitiesPage,
  approvals: ApprovalsPage,
  settings: SettingsPage,
};

export default function App() {
  const [active, setActive] = useState("dashboard");
  const Page = PAGES[active] ?? DashboardPage;

  return (
    <GamificationProvider>
      <div className="flex h-screen w-full overflow-hidden bg-muted/40">
        <AppSidebar active={active} onNavigate={setActive} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 overflow-y-auto mile-scroll p-6">
            <Page />
          </main>
        </div>
      </div>
    </GamificationProvider>
  );
}
