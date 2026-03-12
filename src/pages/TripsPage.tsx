import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, Calendar, DollarSign } from "lucide-react";

const trips = [
  { id: 1, title: "Science Museum Visit", destination: "National Science Museum", date: "Apr 10, 2026", grades: "7-8", cost: "$25.00", spots: 40, registered: 34, status: "Open", deadline: "Apr 5, 2026" },
  { id: 2, title: "Historical Fort Tour", destination: "Fort Heritage Park", date: "Apr 18, 2026", grades: "9-10", cost: "$35.00", spots: 30, registered: 30, status: "Full", deadline: "Apr 12, 2026" },
  { id: 3, title: "Wildlife Sanctuary Trip", destination: "Green Valley Sanctuary", date: "May 2, 2026", grades: "All", cost: "$45.00", spots: 50, registered: 22, status: "Open", deadline: "Apr 25, 2026" },
  { id: 4, title: "University Campus Tour", destination: "State University", date: "May 15, 2026", grades: "10", cost: "$15.00", spots: 35, registered: 18, status: "Open", deadline: "May 10, 2026" },
  { id: 5, title: "Art Gallery Excursion", destination: "Modern Art Gallery", date: "Mar 28, 2026", grades: "8-9", cost: "$20.00", spots: 25, registered: 25, status: "Completed", deadline: "—" },
];

const TripsPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Trips & Travel</h1>
        <p className="text-muted-foreground text-sm mt-1">Educational trips and excursion management</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Plan Trip</Button>
    </div>

    <div className="space-y-4">
      {trips.map((t, i) => (
        <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl bg-card shadow-card p-6 hover:shadow-card-hover transition-shadow">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold text-base">{t.title}</h3>
                <Badge className={`text-xs border-0 font-semibold ${t.status === "Open" ? "bg-success/10 text-success" : t.status === "Full" ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"}`}>{t.status}</Badge>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{t.destination}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{t.date}</span>
                <span className="flex items-center gap-1.5"><DollarSign className="h-3.5 w-3.5" />{t.cost}</span>
                <span>Grades: {t.grades}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm tabular-nums font-medium">{t.registered}/{t.spots} registered</p>
                {t.deadline !== "—" && <p className="text-xs text-muted-foreground">Deadline: {t.deadline}</p>}
              </div>
              <Button size="sm" variant={t.status === "Open" ? "default" : "secondary"} disabled={t.status !== "Open"}>
                {t.status === "Open" ? "Register" : t.status}
              </Button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default TripsPage;
