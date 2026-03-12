import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Download } from "lucide-react";

const results = [
  { student: "Alex Johnson", roll: 1, math: 92, physics: 88, chemistry: 78, english: 95, history: 82, biology: 85, cs: 96, total: 616, percentage: "88.0%", grade: "A" },
  { student: "Sophia Martinez", roll: 2, math: 78, physics: 72, chemistry: 85, english: 90, history: 88, biology: 80, cs: 82, total: 575, percentage: "82.1%", grade: "A-" },
  { student: "Liam Chen", roll: 3, math: 95, physics: 92, chemistry: 88, english: 82, history: 75, biology: 90, cs: 94, total: 616, percentage: "88.0%", grade: "A" },
  { student: "Olivia Brown", roll: 4, math: 68, physics: 65, chemistry: 72, english: 88, history: 90, biology: 78, cs: 70, total: 531, percentage: "75.9%", grade: "B+" },
  { student: "Noah Williams", roll: 5, math: 85, physics: 80, chemistry: 76, english: 78, history: 82, biology: 74, cs: 88, total: 563, percentage: "80.4%", grade: "A-" },
  { student: "Emma Taylor", roll: 6, math: 90, physics: 94, chemistry: 92, english: 96, history: 88, biology: 95, cs: 90, total: 645, percentage: "92.1%", grade: "A+" },
  { student: "Ethan Patel", roll: 7, math: 88, physics: 82, chemistry: 80, english: 75, history: 70, biology: 82, cs: 92, total: 569, percentage: "81.3%", grade: "A-" },
  { student: "Ava Kim", roll: 8, math: 98, physics: 96, chemistry: 94, english: 92, history: 90, biology: 96, cs: 98, total: 664, percentage: "94.9%", grade: "A+" },
];

const scoreColor = (score: number) => {
  if (score >= 90) return "text-success";
  if (score >= 75) return "text-foreground";
  if (score >= 60) return "text-warning";
  return "text-destructive";
};

const ResultsPage = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Exam Results</h1>
          <p className="text-muted-foreground text-sm mt-1">Grade 8B — Mid-Term 2026</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
          {user?.role === "teacher" && <Button><Upload className="h-4 w-4 mr-2" />Upload Results</Button>}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Roll</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Student</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Math</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Phy</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Chem</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Eng</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Hist</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">Bio</th>
                <th className="text-center px-3 py-3 text-xs font-medium text-muted-foreground">CS</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">Total</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">%</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">Grade</th>
              </tr>
            </thead>
            <tbody>
              {results.map(r => (
                <tr key={r.roll} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 text-sm tabular-nums">{r.roll}</td>
                  <td className="px-4 py-3 text-sm font-medium">{r.student}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.math)}`}>{r.math}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.physics)}`}>{r.physics}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.chemistry)}`}>{r.chemistry}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.english)}`}>{r.english}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.history)}`}>{r.history}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.biology)}`}>{r.biology}</td>
                  <td className={`text-center px-3 py-3 text-sm tabular-nums ${scoreColor(r.cs)}`}>{r.cs}</td>
                  <td className="text-center px-4 py-3 text-sm tabular-nums font-bold">{r.total}</td>
                  <td className="text-center px-4 py-3 text-sm tabular-nums font-medium">{r.percentage}</td>
                  <td className="text-center px-4 py-3">
                    <Badge className={`border-0 text-xs font-semibold ${r.grade.includes("+") ? "bg-success/10 text-success" : r.grade.startsWith("A") ? "bg-info/10 text-info" : "bg-warning/10 text-warning"}`}>{r.grade}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsPage;
