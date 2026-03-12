import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Users } from "lucide-react";

const clubs = [
  { id: 1, name: "Robotics Club", advisor: "Mrs. Lisa Nguyen", members: 24, maxMembers: 30, schedule: "Wed 3:30 PM", room: "Tech Lab", status: "Open", description: "Build and program robots for competitions." },
  { id: 2, name: "Drama Society", advisor: "Mr. Robert Kim", members: 32, maxMembers: 35, schedule: "Thu 4:00 PM", room: "Auditorium", status: "Open", description: "Theater productions and acting workshops." },
  { id: 3, name: "Science Olympiad", advisor: "Mrs. Angela Foster", members: 20, maxMembers: 20, schedule: "Tue 3:30 PM", room: "Science Lab", status: "Full", description: "Competitive science events and study groups." },
  { id: 4, name: "Art Club", advisor: "Ms. Rachel Green", members: 18, maxMembers: 25, schedule: "Fri 3:00 PM", room: "Art Room", status: "Open", description: "Painting, sculpture, and creative arts." },
  { id: 5, name: "Debate Club", advisor: "Mr. David Okafor", members: 15, maxMembers: 20, schedule: "Mon 4:00 PM", room: "Room 108", status: "Open", description: "Public speaking and debate competitions." },
  { id: 6, name: "Music Band", advisor: "Mr. Carlos Rivera", members: 28, maxMembers: 28, schedule: "Wed & Fri 4:00 PM", room: "Music Room", status: "Full", description: "School band rehearsals and performances." },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

const ClubsPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Clubs & Activities</h1>
        <p className="text-muted-foreground text-sm mt-1">Extracurricular clubs and registrations</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Create Club</Button>
    </div>

    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {clubs.map(c => (
        <motion.div key={c.id} variants={item} className="rounded-xl bg-card shadow-card p-6 hover:shadow-card-hover transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold">{c.name}</h3>
            <Badge className={`text-xs border-0 font-semibold ${c.status === "Open" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>{c.status}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4">{c.description}</p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Advisor: <span className="text-foreground">{c.advisor}</span></p>
            <p>Schedule: <span className="text-foreground">{c.schedule}</span></p>
            <p>Room: <span className="text-foreground">{c.room}</span></p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="flex items-center gap-1.5 text-sm">
              <Users className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="tabular-nums">{c.members}/{c.maxMembers}</span>
            </div>
            <Button size="sm" variant={c.status === "Full" ? "secondary" : "default"} disabled={c.status === "Full"}>
              {c.status === "Full" ? "Full" : "Join Club"}
            </Button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default ClubsPage;
