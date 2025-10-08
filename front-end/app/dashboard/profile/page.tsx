import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProfileHeader } from "@/components/profile/profile-header";
import { PersonalInfo } from "@/components/profile/personal-info";
import { NotificationSettings } from "@/components/profile/notification-settings";
import { PrivacySettings } from "@/components/profile/privacy-settings";
import { AccountActivity } from "@/components/profile/account-activity";

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Profile & Settings</h1>
          <p className="text-muted-foreground">
            Manage your account information, preferences, and privacy settings
          </p>
        </div>

        <ProfileHeader />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PersonalInfo />
            <NotificationSettings />
          </div>
          <div className="space-y-6">
            <PrivacySettings />
            <AccountActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
