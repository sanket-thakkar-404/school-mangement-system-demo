import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { BookOpen, Download, Upload, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const materials = [
  { id: 1, title: "Physics Ch.12 — Electromagnetic Waves", subject: "Physics", type: "PDF", size: "2.4 MB", uploadedBy: "Mr. James Wilson", date: "Mar 11, 2026", downloads: 28 },
  { id: 2, title: "Algebra Practice Problems Set 4", subject: "Mathematics", type: "PDF", size: "1.1 MB", uploadedBy: "Ms. Priya Sharma", date: "Mar 10, 2026", downloads: 35 },
  { id: 3, title: "English Literature — Hamlet Notes", subject: "English", type: "DOCX", size: "890 KB", uploadedBy: "Mr. Robert Kim", date: "Mar 9, 2026", downloads: 22 },
  { id: 4, title: "Chemistry Lab Report Template", subject: "Chemistry", type: "DOCX", size: "340 KB", uploadedBy: "Mrs. Angela Foster", date: "Mar 8, 2026", downloads: 40 },
  { id: 5, title: "History — World War II Timeline", subject: "History", type: "PDF", size: "5.2 MB", uploadedBy: "Mr. David Okafor", date: "Mar 7, 2026", downloads: 19 },
  { id: 6, title: "Python Programming Basics", subject: "Computer Science", type: "PDF", size: "3.8 MB", uploadedBy: "Mrs. Lisa Nguyen", date: "Mar 6, 2026", downloads: 45 },
  { id: 7, title: "Biology — Cell Division Diagrams", subject: "Biology", type: "PPTX", size: "8.1 MB", uploadedBy: "Ms. Sarah Chen", date: "Mar 5, 2026", downloads: 31 },
];

const MaterialsPage = () => {
  const { user } = useAuth();
  const isTeacher = user?.role === "teacher";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Study Materials</h1>
          <p className="text-muted-foreground text-sm mt-1">{isTeacher ? "Upload and manage study resources" : "Access your study resources"}</p>
        </div>
        {isTeacher && <Button><Upload className="h-4 w-4 mr-2" />Upload Material</Button>}
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Material</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Subject</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Uploaded By</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Date</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Size</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Downloads</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {materials.map(m => (
              <tr key={m.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3"><Badge variant="secondary" className="text-xs">{m.subject}</Badge></td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{m.uploadedBy}</td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{m.date}</td>
                <td className="px-6 py-3 text-sm tabular-nums text-muted-foreground">{m.size}</td>
                <td className="px-6 py-3 text-sm tabular-nums">{m.downloads}</td>
                <td className="px-6 py-3">
                  <Button size="sm" variant="ghost"><Download className="h-4 w-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default MaterialsPage;
