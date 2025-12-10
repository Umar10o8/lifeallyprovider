import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight } from "lucide-react";

const mockAppointments = [
  {
    id: 1,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
  {
    id: 2,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
  {
    id: 3,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
  {
    id: 4,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
  {
    id: 5,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
  {
    id: 6,
    name: "Elston Gullan",
    email: "Elston10@gmail.com",
    date: "Jun 21, 2018",
    time: "6:00 PM",
    callType: "One Time",
    avatar: "/placeholder.svg",
  },
];

const Appointments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  return (
    <DashboardShell title="Appointment">
      <div className="space-y-6">
        <Tabs defaultValue="upcoming" className="w-full">
          <div className="bg-[#20B8B4] rounded-t-lg px-4 py-2 flex items-center justify-between mb-6">
            <TabsList className="bg-transparent h-auto p-0 gap-6">
              <TabsTrigger 
                value="upcoming" 
                className="bg-transparent text-white data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none px-0 pb-2 rounded-none border-b-2 border-transparent data-[state=active]:border-white"
              >
                Upcoming
              </TabsTrigger>
              <TabsTrigger 
                value="completed"
                className="bg-transparent text-white data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none px-0 pb-2 rounded-none border-b-2 border-transparent data-[state=active]:border-white"
              >
                Completed
              </TabsTrigger>
              <TabsTrigger 
                value="cancelled"
                className="bg-transparent text-white data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none px-0 pb-2 rounded-none border-b-2 border-transparent data-[state=active]:border-white"
              >
                Cancelled
              </TabsTrigger>
            </TabsList>
            
            <Button className="bg-white text-[#20B8B4] hover:bg-white/90 border-0">
              Add Schedule +
            </Button>
          </div>

          <TabsContent value="upcoming" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockAppointments.map((appointment) => (
                <div key={appointment.id} className="bg-card p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-14 w-14 border-2 border-[#20B8B4]">
                      <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" />
                      <AvatarFallback>EG</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{appointment.name}</p>
                      <p className="text-sm text-muted-foreground">{appointment.email}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="text-foreground">{appointment.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="text-foreground">{appointment.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Call Type</span>
                      <span className="text-foreground">{appointment.callType}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1 border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B]/10">
                      Cancel
                    </Button>
                    <Button className="flex-1 bg-[#20B8B4] hover:bg-[#20B8B4]/90 text-white">
                      Start Session
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <Button
                variant={currentPage === 1 ? "default" : "outline"}
                onClick={() => setCurrentPage(1)}
                className={currentPage === 1 ? "bg-cyan text-white hover:bg-cyan/90" : ""}
              >
                1
              </Button>
              
              <Button
                variant={currentPage === 2 ? "default" : "outline"}
                onClick={() => setCurrentPage(2)}
                className={currentPage === 2 ? "bg-cyan text-white hover:bg-cyan/90" : ""}
              >
                2
              </Button>
              
              <span className="px-2">...</span>
              
              <Button
                variant={currentPage === totalPages ? "default" : "outline"}
                onClick={() => setCurrentPage(totalPages)}
                className={currentPage === totalPages ? "bg-cyan text-white hover:bg-cyan/90" : ""}
              >
                {totalPages}
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <p className="text-center text-muted-foreground py-12">No completed appointments</p>
          </TabsContent>

          <TabsContent value="cancelled">
            <p className="text-center text-muted-foreground py-12">No cancelled appointments</p>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  );
};

export default Appointments;
