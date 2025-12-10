import DashboardShell from "@/components/DashboardShell";
import StatCard from "@/components/StatCard";
import WeeklySessionsChart from "@/components/WeeklySessionsChart";
import ClientFeedback from "@/components/ClientFeedback";
import CalendarWidget from "@/components/CalendarWidget";
import TodaysAppointments from "@/components/TodaysAppointments";
import { Users, Activity } from "lucide-react";

const Index = () => {
  return (
    <DashboardShell>
      <div className="flex gap-6">
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <StatCard
              title="Total Sessions"
              value="106"
              subtitle="2 Apr - Today"
              icon={Users}
              iconBgColor="bg-secondary"
              iconColor="text-cyan"
            />
            <StatCard
              title="Active Sessions"
              value="106"
              subtitle="2 Apr - Today"
              icon={Activity}
              iconBgColor="bg-accent/10"
              iconColor="text-accent"
            />
          </div>
          
          <WeeklySessionsChart />
          <ClientFeedback />
        </div>
        
        <div className="w-80">
          <CalendarWidget />
          <TodaysAppointments />
        </div>
      </div>
    </DashboardShell>
  );
};

export default Index;
