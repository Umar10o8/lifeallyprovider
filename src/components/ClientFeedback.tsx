import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const ClientFeedback = () => {
  return (
    <Card className="p-6 mt-6">
      <div className="space-y-6">
        {/* Ally's Feedback */}
        <div>
          <div className="flex items-start gap-6 mb-6">
            <div className="flex items-center gap-2">
              <Star size={18} fill="hsl(var(--cyan))" className="text-cyan" />
              <h4 className="font-semibold text-foreground">Ally</h4>
              <span className="text-sm text-muted-foreground">(3)</span>
            </div>
          </div>
          
          <div className="flex items-start gap-6">
            {/* Circular Progress */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="hsl(var(--secondary))"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="hsl(var(--cyan))"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - 0.99)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-base font-bold text-foreground">99%</span>
                </div>
              </div>
              <p className="text-xs text-foreground font-medium whitespace-nowrap">
                Satisfied out of 03<br />Clients
              </p>
            </div>

            {/* Progress Bars */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Session Experience</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1 bg-cyan rounded-full" />
                  <span className="text-sm text-foreground font-medium">96%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Personal Growth & Impact</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1 bg-cyan rounded-full" />
                  <span className="text-sm text-foreground font-medium">91%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Coachs Guidance & Support</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1 bg-cyan rounded-full" />
                  <span className="text-sm text-foreground font-medium">99%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Le Normand's Feedback */}
        <div className="pt-6 border-t border-border">
          <div className="flex items-start gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback>LN</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">Le Normand</h4>
              <p className="text-xs text-muted-foreground mb-3">Lead Product Designer</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                I recently attended a mental wellness session with Yasmine B, and it was an incredible experience. From the moment the session began, she created a safe and welcoming space, making it easy to open up and reflect on my thoughts and emotions.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4].map((star) => (
                      <Star key={star} size={14} fill="hsl(var(--accent))" className="text-accent" />
                    ))}
                    <Star size={14} fill="hsl(var(--accent))" className="text-accent" fillOpacity={0.5} />
                  </div>
                  <span className="text-xs text-muted-foreground">(4.7)</span>
                </div>
                <span className="text-xs text-muted-foreground">08 August 2024</span>
              </div>
            </div>
          </div>
          
          {/* Pagination dots */}
          <div className="flex justify-center gap-1.5 mt-6">
            <div className="w-2 h-2 rounded-full bg-cyan" />
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <div className="w-2 h-2 rounded-full bg-secondary" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ClientFeedback;
