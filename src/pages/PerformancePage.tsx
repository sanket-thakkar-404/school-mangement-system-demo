import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, BarChart3 } from "lucide-react";

const subjects = [
  { name: "Mathematics", score: 92, grade: "A+", maxScore: 100, teacher: "Ms. Priya Sharma" },
  { name: "Physics", score: 88, grade: "A", maxScore: 100, teacher: "Mr. James Wilson" },
  { name: "Chemistry", score: 78, grade: "B+", maxScore: 100, teacher: "Mrs. Angela Foster" },
  { name: "English", score: 95, grade: "A+", maxScore: 100, teacher: "Mr. Robert Kim" },
  { name: "History", score: 82, grade: "A-", maxScore: 100, teacher: "Mr. David Okafor" },
  { name: "Biology", score: 85, grade: "A", maxScore: 100, teacher: "Ms. Sarah Chen" },
  { name: "Computer Science", score: 96, grade: "A+", maxScore: 100, teacher: "Mrs. Lisa Nguyen" },
];

const examHistory = [
  { exam: "Mid-Term 2025", total: 680, percentage: "85.0%", rank: 6, totalStudents: 38 },
  { exam: "Final 2025", total: 712, percentage: "89.0%", rank: 4, totalStudents: 38 },
  { exam: "Mid-Term 2026", total: 616, percentage: "88.0%", rank: 4, totalStudents: 38 },
];

const gradeColor = (grade: string) => {
  if (grade.startsWith("A")) return "bg-success/10 text-success";
  if (grade.startsWith("B")) return "bg-info/10 text-info";
  if (grade.startsWith("C")) return "bg-warning/10 text-warning";
  return "bg-destructive/10 text-destructive";
};

const PerformancePage = () => {
  const { user } = useAuth();
  const studentName = user?.role === "parent" ? "Alex Johnson" : user?.name || "Student";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Performance Reports</h1>
          <p className="text-muted-foreground text-sm mt-1">{user?.role === "parent" ? `Academic performance for ${studentName}` : "Your academic performance"}</p>
        </div>
        <Button variant="outline"><Download className="h-4 w-4 mr-2" />Download Report</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Overall Percentage</p>
          <p className="text-2xl font-bold tabular-nums mt-1">88.0%</p>
        </div>
        <div className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Class Rank</p>
          <p className="text-2xl font-bold tabular-nums mt-1">#4 / 38</p>
        </div>
        <div className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Highest Score</p>
          <p className="text-2xl font-bold tabular-nums mt-1">96 <span className="text-sm font-normal text-muted-foreground">CS</span></p>
        </div>
        <div className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Subjects</p>
          <p className="text-2xl font-bold tabular-nums mt-1">7</p>
        </div>
      </div>

      {/* Subject-wise */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden mb-6">
        <div className="px-6 py-4 border-b"><h2 className="font-semibold">Subject-wise Performance — Mid-Term 2026</h2></div>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Subject</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Teacher</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Score</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Grade</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Progress</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map(s => (
              <tr key={s.name} className="border-b last:border-0 hover:bg-muted/50">
                <td className="px-6 py-3 text-sm font-medium">{s.name}</td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{s.teacher}</td>
                <td className="px-6 py-3 text-sm tabular-nums">{s.score}/{s.maxScore}</td>
                <td className="px-6 py-3"><Badge className={`${gradeColor(s.grade)} border-0 text-xs font-semibold`}>{s.grade}</Badge></td>
                <td className="px-6 py-3 w-40">
                  <div className="w-full bg-secondary rounded-full h-1.5">
                    <div className="bg-primary rounded-full h-1.5" style={{ width: `${s.score}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Exam history */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl bg-card shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b"><h2 className="font-semibold">Exam History</h2></div>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Examination</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Total</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Percentage</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Rank</th>
            </tr>
          </thead>
          <tbody>
            {examHistory.map(e => (
              <tr key={e.exam} className="border-b last:border-0 hover:bg-muted/50">
                <td className="px-6 py-3 text-sm font-medium">{e.exam}</td>
                <td className="px-6 py-3 text-sm tabular-nums">{e.total}/800</td>
                <td className="px-6 py-3 text-sm tabular-nums font-medium">{e.percentage}</td>
                <td className="px-6 py-3 text-sm tabular-nums">#{e.rank} of {e.totalStudents}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default PerformancePage;
