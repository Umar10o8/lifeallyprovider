import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";

const CalendarWidget = () => {
  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const dates = [
    [null, null, null, null, 1, 2, 3],
    [4, 5, 6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24],
    [25, 26, 27, 28, 29, 30, null],
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Calendar</h3>
        <MoreVertical size={18} className="text-muted-foreground" />
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <button className="p-1 hover:bg-muted rounded">
          <ChevronLeft size={18} className="text-foreground" />
        </button>
        <span className="text-sm font-medium text-foreground">Sept.    2025</span>
        <button className="p-1 hover:bg-muted rounded">
          <ChevronRight size={18} className="text-foreground" />
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center text-xs text-muted-foreground font-medium py-1">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {dates.flat().map((date, index) => (
          <div
            key={index}
            className={`text-center py-2 text-sm rounded-lg ${
              date === null
                ? ""
                : date === 4
                ? "bg-accent text-accent-foreground font-semibold"
                : date === 15
                ? "bg-cyan text-cyan-foreground font-semibold"
                : "text-foreground hover:bg-muted cursor-pointer"
            }`}
          >
            {date}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CalendarWidget;
