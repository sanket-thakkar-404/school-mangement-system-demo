import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";

const syllabusData = [
  { subject: "Mathematics", teacher: "Ms. Priya Sharma", totalChapters: 14, completed: 10, topics: ["Algebra", "Geometry", "Trigonometry", "Statistics", "Probability", "Calculus Intro", "Number Theory", "Mensuration", "Linear Equations", "Quadratic Equations", "Polynomials", "Coordinate Geometry", "Sets", "Sequences"] },
  { subject: "Physics", teacher: "Mr. James Wilson", totalChapters: 12, completed: 8, topics: ["Motion", "Force & Laws", "Gravitation", "Work & Energy", "Sound", "Light", "Electricity", "Magnetism", "EM Waves", "Optics", "Nuclear Physics", "Thermodynamics"] },
  { subject: "Chemistry", teacher: "Mrs. Angela Foster", totalChapters: 10, completed: 6, topics: ["Atomic Structure", "Chemical Bonding", "Periodic Table", "Acids & Bases", "Chemical Reactions", "Metals & Non-metals", "Carbon Compounds", "Electrochemistry", "Polymers", "Environmental Chemistry"] },
  { subject: "English", teacher: "Mr. Robert Kim", totalChapters: 8, completed: 6, topics: ["Prose — Ch 1-4", "Poetry — Selected Poems", "Grammar — Tenses", "Grammar — Voice", "Writing — Essays", "Writing — Letters", "Literature — Hamlet", "Comprehension"] },
  { subject: "Biology", teacher: "Ms. Sarah Chen", totalChapters: 11, completed: 7, topics: ["Cell Biology", "Genetics", "Evolution", "Ecology", "Human Physiology", "Plant Physiology", "Reproduction", "Biotechnology", "Health & Disease", "Biodiversity", "Environmental Biology"] },
  { subject: "Computer Science", teacher: "Mrs. Lisa Nguyen", totalChapters: 9, completed: 7, topics: ["Python Basics", "Data Structures", "Algorithms", "OOP", "Database (SQL)", "Networking", "Cyber Security", "Web Development", "AI Intro"] },
];

const SyllabusPage = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Syllabus Progress</h1>
        <p className="text-muted-foreground text-sm mt-1">Track curriculum completion across subjects</p>
      </div>

      <div className="space-y-4">
        {syllabusData.map((s, i) => {
          const pct = Math.round((s.completed / s.totalChapters) * 100);
          return (
            <motion.div key={s.subject} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl bg-card shadow-card p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-base">{s.subject}</h3>
                  <p className="text-sm text-muted-foreground">{s.teacher}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold tabular-nums">{pct}%</p>
                  <p className="text-xs text-muted-foreground">{s.completed}/{s.totalChapters} chapters</p>
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 mb-4">
                <div className="bg-primary rounded-full h-2 transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.topics.map((topic, ti) => (
                  <Badge key={topic} variant="secondary" className={`text-xs ${ti < s.completed ? "bg-success/10 text-success" : ""}`}>
                    {topic}
                  </Badge>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SyllabusPage;
