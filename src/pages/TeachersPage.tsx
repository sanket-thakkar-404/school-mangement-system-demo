import { motion } from "framer-motion";
import { Search, Plus, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const teachers = [
  { id: "TCH-001", name: "Mr. James Wilson", department: "Physics", classes: "8A, 8B, 9A", experience: "12 yrs", email: "j.wilson@school.edu", phone: "+1 555-0101", status: "Active", rating: "4.8" },
  { id: "TCH-002", name: "Ms. Priya Sharma", department: "Mathematics", classes: "7A, 7B, 10A", experience: "8 yrs", email: "p.sharma@school.edu", phone: "+1 555-0102", status: "Active", rating: "4.9" },
  { id: "TCH-003", name: "Mr. Robert Kim", department: "English", classes: "9A, 9B", experience: "15 yrs", email: "r.kim@school.edu", phone: "+1 555-0103", status: "Active", rating: "4.7" },
  { id: "TCH-004", name: "Mrs. Angela Foster", department: "Chemistry", classes: "10A, 10B", experience: "10 yrs", email: "a.foster@school.edu", phone: "+1 555-0104", status: "Active", rating: "4.6" },
  { id: "TCH-005", name: "Mr. David Okafor", department: "History", classes: "8A, 9B", experience: "6 yrs", email: "d.okafor@school.edu", phone: "+1 555-0105", status: "On Leave", rating: "4.5" },
  { id: "TCH-006", name: "Ms. Sarah Chen", department: "Biology", classes: "7C, 8B", experience: "9 yrs", email: "s.chen@school.edu", phone: "+1 555-0106", status: "Active", rating: "4.8" },
  { id: "TCH-007", name: "Mr. Carlos Rivera", department: "Physical Ed", classes: "All Grades", experience: "11 yrs", email: "c.rivera@school.edu", phone: "+1 555-0107", status: "Active", rating: "4.9" },
  { id: "TCH-008", name: "Mrs. Lisa Nguyen", department: "Computer Science", classes: "9A, 10A, 10B", experience: "7 yrs", email: "l.nguyen@school.edu", phone: "+1 555-0108", status: "Active", rating: "4.7" },
];

const TeachersPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Teachers</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage faculty and staff</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Add Teacher</Button>
    </div>

    <div className="flex gap-3 mb-6">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search teachers..." className="pl-9" />
      </div>
    </div>

    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">ID</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Name</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Department</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Classes</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Experience</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Rating</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-3 text-sm font-mono text-muted-foreground">{t.id}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">{t.name.split(" ").pop()?.charAt(0)}</div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm">{t.department}</td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{t.classes}</td>
                <td className="px-6 py-3 text-sm tabular-nums">{t.experience}</td>
                <td className="px-6 py-3 text-sm tabular-nums">⭐ {t.rating}</td>
                <td className="px-6 py-3">
                  <Badge variant={t.status === "Active" ? "default" : "secondary"} className="text-xs">{t.status}</Badge>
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

export default TeachersPage;
