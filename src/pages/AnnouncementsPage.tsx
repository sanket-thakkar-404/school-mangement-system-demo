import { motion } from "framer-motion";
import { Bell, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const announcements = [
  { id: 1, title: "Sports Day Registration Open", content: "Register for Annual Sports Day events by March 18. Events include 100m dash, relay, long jump, and shot put. All grades welcome.", date: "Mar 12, 2026", author: "Dr. Sarah Mitchell", category: "Sports", priority: "High" },
  { id: 2, title: "Mid-Term Exam Schedule Released", content: "Mid-term examinations will be held from April 20-28. Detailed timetable has been uploaded to the study materials section. Students must carry their ID cards.", date: "Mar 11, 2026", author: "Academic Office", category: "Academic", priority: "High" },
  { id: 3, title: "Library Extended Hours", content: "The school library will remain open until 6:00 PM during exam preparation weeks (April 13-28). Additional reading rooms will also be available.", date: "Mar 10, 2026", author: "Mrs. Thompson", category: "General", priority: "Normal" },
  { id: 4, title: "Science Exhibition — Call for Projects", content: "Students interested in showcasing their science projects at the exhibition on April 2 should submit their proposals to their science teacher by March 20.", date: "Mar 9, 2026", author: "Mrs. Angela Foster", category: "Academic", priority: "Normal" },
  { id: 5, title: "Bus Route C — Timing Change", content: "Due to road construction on Elm Avenue, Bus Route C will depart 10 minutes earlier (7:00 AM) starting March 15 until further notice.", date: "Mar 8, 2026", author: "Transport Office", category: "Transport", priority: "High" },
  { id: 6, title: "Coding Workshop — Guest Speaker", content: "A guest speaker from Google will conduct a workshop on AI & Machine Learning on March 22. Open to Grades 9-10. Register with Mrs. Nguyen.", date: "Mar 7, 2026", author: "Mrs. Lisa Nguyen", category: "Workshop", priority: "Normal" },
];

const priorityColor = (p: string) => p === "High" ? "bg-destructive/10 text-destructive" : "bg-secondary text-secondary-foreground";

const AnnouncementsPage = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold">Announcements</h1>
      <p className="text-muted-foreground text-sm mt-1">Latest school announcements and notices</p>
    </div>

    <div className="space-y-4">
      {announcements.map((a, i) => (
        <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl bg-card shadow-card p-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Bell className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-xs text-muted-foreground">by {a.author}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge className={`${priorityColor(a.priority)} border-0 text-xs font-semibold`}>{a.priority}</Badge>
              <Badge variant="secondary" className="text-xs">{a.category}</Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{a.content}</p>
          <div className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />{a.date}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default AnnouncementsPage;
