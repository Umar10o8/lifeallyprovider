import Sidebar from "@/components/Sidebar";
import DashboardHeader from "@/components/DashboardHeader";

const Profile = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <div className="flex-1 p-6">
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        </div>
      </div>
    </div>
  );
};

export default Profile;
