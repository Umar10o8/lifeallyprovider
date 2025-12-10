import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const appointments = [
  {
    id: 1,
    title: "Therapy Sessions",
    time: "08:00-09:00",
    therapist: "Jade James",
    status: "Completed",
    statusColor: "bg-cyan text-cyan-foreground",
  },
  {
    id: 2,
    title: "Therapy Sessions",
    time: "09:00-10:00",
    therapist: "Jade James",
    status: "Running",
    statusColor: "bg-accent text-accent-foreground",
  },
  {
    id: 3,
    title: "Therapy Sessions",
    time: "11:00-12:00",
    therapist: "Jade James",
    status: "Upcoming",
    statusColor: "bg-cyan text-cyan-foreground",
  },
  {
    id: 4,
    title: "Therapy Sessions",
    time: "01:00-02:00",
    therapist: "Jade James",
    status: "Running",
    statusColor: "bg-cyan text-cyan-foreground",
  },
];

const TodaysAppointments = () => {
  return (
    <Card className="p-4 mt-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-1">Today's Appointment</h3>
        <p className="text-xs text-muted-foreground">4 - Sep - 2025</p>
      </div>
      
      <div className="space-y-3">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="border-l-2 border-muted pl-3 py-2">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-1">{appointment.title}</p>
                <p className="text-xs text-success mb-2">{appointment.time}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6">
                  <AvatarFallback className="text-xs">JJ</AvatarFallback>
                </Avatar>
                <span className="text-xs text-foreground">{appointment.therapist}</span>
              </div>
              <Badge className={`${appointment.statusColor} text-xs px-2 py-0.5`}>
                {appointment.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TodaysAppointments;
