import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardList } from "lucide-react";

const days = ["Mon Mar 9", "Tue Mar 10", "Wed Mar 11", "Thu Mar 12", "Fri Mar 13"];

const classStudents = [
  { name: "Alex Johnson", roll: 1, attendance: days.map((_, i) => i !== 2) },
  { name: "Sophia Martinez", roll: 2, attendance: [true, true, true, true, true] },
  { name: "Liam Chen", roll: 3, attendance: [true, true, true, true, false] },
  { name: "Olivia Brown", roll: 4, attendance: [true, false, true, true, true] },
  { name: "Noah Williams", roll: 5, attendance: [false, true, true, true, true] },
  { name: "Emma Taylor", roll: 6, attendance: [true, true, true, true, true] },
  { name: "Ethan Patel", roll: 7, attendance: [true, true, false, true, true] },
  { name: "Ava Kim", roll: 8, attendance: [true, true, true, true, true] },
  { name: "Mason Rodriguez", roll: 9, attendance: [true, true, true, false, true] },
  { name: "Isabella Lee", roll: 10, attendance: [true, true, true, true, true] },
];

const monthlyStats = [
  { month: "January", present: 22, absent: 0, percentage: "100%" },
  { month: "February", present: 19, absent: 1, percentage: "95%" },
  { month: "March", present: 8, absent: 1, percentage: "88.9%" },
];

const AttendancePage = () => {
  const { user } = useAuth();
  const isTeacherOrAdmin = user?.role === "teacher" || user?.role === "admin";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {isTeacherOrAdmin ? "Mark and track class attendance" : "Your attendance record"}
          </p>
        </div>
        {isTeacherOrAdmin && (
          <Button><ClipboardList className="h-4 w-4 mr-2" />Mark Attendance</Button>
        )}
      </div>

      {isTeacherOrAdmin ? (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold">Grade 8B — Week of March 9, 2026</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Roll</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Student</th>
                  {days.map(d => <th key={d} className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">{d}</th>)}
                  <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">%</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map(s => {
                  const pct = Math.round(s.attendance.filter(Boolean).length / s.attendance.length * 100);
                  return (
                    <tr key={s.roll} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="px-6 py-3 text-sm tabular-nums">{s.roll}</td>
                      <td className="px-6 py-3 text-sm font-medium">{s.name}</td>
                      {s.attendance.map((present, i) => (
                        <td key={i} className="text-center px-4 py-3">
                          <span className={`inline-block w-6 h-6 rounded-full text-xs leading-6 font-medium ${present ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                            {present ? "P" : "A"}
                          </span>
                        </td>
                      ))}
                      <td className="text-center px-4 py-3 text-sm tabular-nums font-medium">{pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-card shadow-card p-5">
              <p className="text-sm text-muted-foreground">Overall Attendance</p>
              <p className="text-2xl font-bold tabular-nums mt-1">97.2%</p>
            </div>
            <div className="rounded-xl bg-card shadow-card p-5">
              <p className="text-sm text-muted-foreground">Days Present</p>
              <p className="text-2xl font-bold tabular-nums mt-1">49 / 51</p>
            </div>
            <div className="rounded-xl bg-card shadow-card p-5">
              <p className="text-sm text-muted-foreground">Days Absent</p>
              <p className="text-2xl font-bold tabular-nums mt-1">2</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl bg-card shadow-card overflow-hidden">
            <div className="px-6 py-4 border-b"><h2 className="font-semibold">Monthly Breakdown</h2></div>
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Month</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Present</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Absent</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {monthlyStats.map(m => (
                  <tr key={m.month} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="px-6 py-3 text-sm font-medium">{m.month}</td>
                    <td className="px-6 py-3 text-sm tabular-nums text-success">{m.present}</td>
                    <td className="px-6 py-3 text-sm tabular-nums text-destructive">{m.absent}</td>
                    <td className="px-6 py-3 text-sm tabular-nums font-medium">{m.percentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AttendancePage;
