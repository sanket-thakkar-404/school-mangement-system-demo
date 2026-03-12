import { motion } from "framer-motion";
import { Users, Search, Plus, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const students = [
  { id: "STU-001", name: "Alex Johnson", grade: "8B", section: "Science", age: 14, gender: "Male", guardian: "Mrs. Emily Davis", phone: "+1 234-567-8901", status: "Active", attendance: "97.2%", fees: "Paid" },
  { id: "STU-002", name: "Sophia Martinez", grade: "9A", section: "Arts", age: 15, gender: "Female", guardian: "Mr. Carlos Martinez", phone: "+1 234-567-8902", status: "Active", attendance: "94.5%", fees: "Pending" },
  { id: "STU-003", name: "Liam Chen", grade: "7C", section: "Commerce", age: 13, gender: "Male", guardian: "Mrs. Wei Chen", phone: "+1 234-567-8903", status: "Active", attendance: "98.1%", fees: "Paid" },
  { id: "STU-004", name: "Olivia Brown", grade: "10A", section: "Science", age: 16, gender: "Female", guardian: "Mr. David Brown", phone: "+1 234-567-8904", status: "Active", attendance: "91.3%", fees: "Overdue" },
  { id: "STU-005", name: "Noah Williams", grade: "8B", section: "Science", age: 14, gender: "Male", guardian: "Mrs. Sarah Williams", phone: "+1 234-567-8905", status: "Inactive", attendance: "88.7%", fees: "Paid" },
  { id: "STU-006", name: "Emma Taylor", grade: "9A", section: "Arts", age: 15, gender: "Female", guardian: "Mr. James Taylor", phone: "+1 234-567-8906", status: "Active", attendance: "96.8%", fees: "Paid" },
  { id: "STU-007", name: "Ethan Patel", grade: "7A", section: "Science", age: 13, gender: "Male", guardian: "Mrs. Priya Patel", phone: "+1 234-567-8907", status: "Active", attendance: "95.4%", fees: "Pending" },
  { id: "STU-008", name: "Ava Kim", grade: "10B", section: "Commerce", age: 16, gender: "Female", guardian: "Mr. Hyun Kim", phone: "+1 234-567-8908", status: "Active", attendance: "99.1%", fees: "Paid" },
  { id: "STU-009", name: "Mason Rodriguez", grade: "8A", section: "Science", age: 14, gender: "Male", guardian: "Mrs. Maria Rodriguez", phone: "+1 234-567-8909", status: "Active", attendance: "93.6%", fees: "Paid" },
  { id: "STU-010", name: "Isabella Lee", grade: "9B", section: "Arts", age: 15, gender: "Female", guardian: "Mr. Daniel Lee", phone: "+1 234-567-8910", status: "Active", attendance: "97.9%", fees: "Paid" },
];

const feesBadge = (status: string) => {
  if (status === "Paid") return <Badge className="bg-success/10 text-success border-0 font-semibold text-xs">Paid</Badge>;
  if (status === "Pending") return <Badge className="bg-warning/10 text-warning border-0 font-semibold text-xs">Pending</Badge>;
  return <Badge className="bg-destructive/10 text-destructive border-0 font-semibold text-xs">Overdue</Badge>;
};

const StudentsPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Students</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage all enrolled students</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Add Student</Button>
    </div>

    <div className="flex gap-3 mb-6">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search students..." className="pl-9" />
      </div>
    </div>

    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">ID</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Name</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Grade</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Guardian</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Attendance</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Fees</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-3 text-sm font-mono text-muted-foreground">{s.id}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">{s.name.charAt(0)}</div>
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.gender}, {s.age} yrs</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm">{s.grade} — {s.section}</td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{s.guardian}</td>
                <td className="px-6 py-3 text-sm tabular-nums">{s.attendance}</td>
                <td className="px-6 py-3">{feesBadge(s.fees)}</td>
                <td className="px-6 py-3">
                  <Badge variant={s.status === "Active" ? "default" : "secondary"} className="text-xs">{s.status}</Badge>
                </td>
                <td className="px-6 py-3"><button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  </div>
);

export default StudentsPage;
