import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bus, Plus, MapPin } from "lucide-react";

const routes = [
  { id: "BUS-01", route: "Route A — North Zone", driver: "Mr. Rajesh Kumar", vehicle: "KA-01-AB-1234", capacity: 42, occupied: 38, stops: "Green Park → Maple Ave → Oak St → School", status: "Active", departure: "7:15 AM" },
  { id: "BUS-02", route: "Route B — South Zone", driver: "Mr. Ahmed Khan", vehicle: "KA-01-CD-5678", capacity: 42, occupied: 35, stops: "Lake View → Hill Rd → Pine St → School", status: "Active", departure: "7:00 AM" },
  { id: "BUS-03", route: "Route C — East Zone", driver: "Mr. Thomas Joseph", vehicle: "KA-01-EF-9012", capacity: 36, occupied: 36, stops: "River Side → Bridge Ln → Elm Ave → School", status: "Full", departure: "7:10 AM" },
  { id: "BUS-04", route: "Route D — West Zone", driver: "Mrs. Sunita Devi", vehicle: "KA-01-GH-3456", capacity: 42, occupied: 28, stops: "Sunset Blvd → Garden Rd → Cedar St → School", status: "Active", departure: "7:20 AM" },
  { id: "BUS-05", route: "Route E — Central", driver: "Mr. John Peter", vehicle: "KA-01-IJ-7890", capacity: 30, occupied: 12, stops: "City Center → Main Rd → School", status: "Active", departure: "7:30 AM" },
  { id: "BUS-06", route: "Route F — Express", driver: "Mr. Vikram Singh", vehicle: "KA-01-KL-2345", capacity: 36, occupied: 0, stops: "Station → Highway → School", status: "Maintenance", departure: "—" },
];

const TransportPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Transport Management</h1>
        <p className="text-muted-foreground text-sm mt-1">Bus routes, drivers, and fleet status</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Add Route</Button>
    </div>

    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {routes.map((r, i) => (
        <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl bg-card shadow-card p-6 hover:shadow-card-hover transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bus className="h-5 w-5 text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground">{r.id}</span>
            </div>
            <Badge className={`text-xs border-0 font-semibold ${r.status === "Active" ? "bg-success/10 text-success" : r.status === "Full" ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"}`}>{r.status}</Badge>
          </div>
          <h3 className="font-semibold mb-1">{r.route}</h3>
          <p className="text-sm text-muted-foreground mb-3">Driver: {r.driver}</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
            <MapPin className="h-3 w-3" />{r.stops}
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Occupancy</span>
            <span className="font-medium tabular-nums">{r.occupied}/{r.capacity}</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 mt-2">
            <div className="bg-primary rounded-full h-1.5 transition-all" style={{ width: `${(r.occupied / r.capacity) * 100}%` }} />
          </div>
          <p className="text-xs text-muted-foreground mt-3">Departure: {r.departure} | {r.vehicle}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default TransportPage;
