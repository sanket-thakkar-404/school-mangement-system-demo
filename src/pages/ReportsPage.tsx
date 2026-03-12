import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, BarChart3 } from "lucide-react";

const reportCards = [
  { title: "Fee Collection Report", description: "Detailed breakdown of fee collection, pending, and overdue amounts by grade.", generated: "Mar 12, 2026", format: "PDF" },
  { title: "Attendance Summary Report", description: "Monthly attendance statistics across all grades with trend analysis.", generated: "Mar 11, 2026", format: "Excel" },
  { title: "Academic Performance Report", description: "Grade-wise academic performance comparison across subjects.", generated: "Mar 10, 2026", format: "PDF" },
  { title: "Transport Utilization Report", description: "Bus route occupancy, maintenance schedules, and cost analysis.", generated: "Mar 8, 2026", format: "PDF" },
  { title: "Library Usage Report", description: "Book borrowing trends, popular titles, and overdue returns.", generated: "Mar 5, 2026", format: "Excel" },
  { title: "Club Activity Report", description: "Participation rates, events conducted, and budget utilization for all clubs.", generated: "Mar 1, 2026", format: "PDF" },
];

const summaryData = [
  { label: "Total Revenue", value: "$284,500", change: "+12.3%" },
  { label: "Student Enrollment", value: "1,247", change: "+1.9%" },
  { label: "Teacher Retention", value: "96.5%", change: "+2.1%" },
  { label: "Avg. Attendance", value: "94.7%", change: "-0.3%" },
];

const ReportsPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Reports & Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">Institutional performance reports and analytics</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {summaryData.map((s, i) => (
        <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">{s.label}</p>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold tabular-nums">{s.value}</p>
            <span className={`text-xs font-medium tabular-nums ${s.change.startsWith("+") ? "text-success" : "text-destructive"}`}>{s.change}</span>
          </div>
        </motion.div>
      ))}
    </div>

    <h2 className="text-lg font-semibold mb-4">Available Reports</h2>
    <div className="space-y-3">
      {reportCards.map((r, i) => (
        <motion.div key={r.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }} className="rounded-xl bg-card shadow-card p-5 flex items-center justify-between hover:shadow-card-hover transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">{r.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{r.description}</p>
              <p className="text-xs text-muted-foreground mt-1">Generated: {r.generated} • {r.format}</p>
            </div>
          </div>
          <Button size="sm" variant="outline"><Download className="h-4 w-4 mr-1" />Download</Button>
        </motion.div>
      ))}
    </div>
  </div>
);

export default ReportsPage;
