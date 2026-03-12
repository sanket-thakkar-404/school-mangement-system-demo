import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, MapPin, Clock } from "lucide-react";

const events = [
  { id: 1, title: "Annual Sports Day", date: "Mar 20, 2026", time: "8:00 AM — 4:00 PM", location: "School Ground", type: "Sports", description: "Inter-house athletics and relay competitions for all grades." },
  { id: 2, title: "Parent-Teacher Meeting", date: "Mar 25, 2026", time: "10:00 AM — 1:00 PM", location: "Auditorium", type: "Meeting", description: "Semester progress discussion with class teachers." },
  { id: 3, title: "Science Exhibition", date: "Apr 2, 2026", time: "9:00 AM — 3:00 PM", location: "Science Lab", type: "Academic", description: "Student science projects showcase and judging." },
  { id: 4, title: "Independence Day Celebration", date: "Apr 15, 2026", time: "8:30 AM — 12:00 PM", location: "Main Hall", type: "Cultural", description: "Flag hoisting, patriotic songs, and cultural performances." },
  { id: 5, title: "Mid-Term Examinations", date: "Apr 20-28, 2026", time: "9:00 AM — 12:00 PM", location: "Classrooms", type: "Exam", description: "Mid-semester examinations for all grades." },
  { id: 6, title: "Art Workshop", date: "May 5, 2026", time: "2:00 PM — 5:00 PM", location: "Art Room", type: "Workshop", description: "Guest artist conducting watercolor painting workshop." },
];

const typeBadge = (type: string) => {
  const colors: Record<string, string> = {
    Sports: "bg-info/10 text-info", Meeting: "bg-warning/10 text-warning", Academic: "bg-success/10 text-success",
    Cultural: "bg-accent text-accent-foreground", Exam: "bg-destructive/10 text-destructive", Workshop: "bg-secondary text-secondary-foreground",
  };
  return <Badge className={`${colors[type] || "bg-secondary"} border-0 text-xs font-semibold`}>{type}</Badge>;
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

const EventsPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Events & Announcements</h1>
        <p className="text-muted-foreground text-sm mt-1">School events, meetings, and important dates</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Create Event</Button>
    </div>

    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {events.map(e => (
        <motion.div key={e.id} variants={item} className="rounded-xl bg-card shadow-card p-6 hover:shadow-card-hover transition-shadow duration-200">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-base">{e.title}</h3>
            {typeBadge(e.type)}
          </div>
          <p className="text-sm text-muted-foreground mb-4">{e.description}</p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />{e.date}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />{e.time}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />{e.location}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default EventsPage;
