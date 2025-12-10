import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

const StatCard = ({ title, value, subtitle, icon: Icon, iconBgColor, iconColor }: StatCardProps) => {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{value}</h3>
          <p className="text-sm font-medium text-foreground mb-1">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-lg ${iconBgColor}`}>
          <Icon size={24} className={iconColor} />
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
