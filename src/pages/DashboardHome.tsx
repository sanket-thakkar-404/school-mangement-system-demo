import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Users, DollarSign, GraduationCap, Calendar, ClipboardList, TrendingUp, BookOpen, Trophy } from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ElementType;
}

const StatCard = ({ title, value, subtitle, icon: Icon }: StatCardProps) => (
  <motion.div variants={item} className="rounded-xl bg-card p-6 shadow-card hover:shadow-card-hover transition-shadow duration-200">
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
        <Icon className="h-5 w-5 text-secondary-foreground" />
      </div>
    </div>
    <p className="text-2xl font-bold tabular-nums">{value}</p>
    <p className="text-sm text-muted-foreground mt-1">{title}</p>
    {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
  </motion.div>
);

const adminStats: StatCardProps[] = [
  { title: "Total Students", value: "1,247", subtitle: "+23 this semester", icon: Users },
  { title: "Total Teachers", value: "86", subtitle: "4 departments", icon: GraduationCap },
  { title: "Fee Collection", value: "₹284,500", subtitle: "$14,250 overdue", icon: DollarSign },
  { title: "Today's Attendance", value: "94.7%", subtitle: "1,181 present", icon: ClipboardList },
  { title: "Upcoming Events", value: "8", subtitle: "Next: Sports Day", icon: Calendar },
  { title: "Pass Rate", value: "91.2%", subtitle: "Last semester", icon: TrendingUp },
];

const teacherStats: StatCardProps[] = [
  { title: "My Classes", value: "5", subtitle: "Grade 7-10", icon: BookOpen },
  { title: "Total Students", value: "162", subtitle: "Across all classes", icon: Users },
  { title: "Today's Attendance", value: "96.3%", subtitle: "156 present", icon: ClipboardList },
  { title: "Pending Submissions", value: "12", subtitle: "Grade 8B assignments", icon: GraduationCap },
];

const parentStats: StatCardProps[] = [
  { title: "Attendance Rate", value: "97.2%", subtitle: "Alex Johnson", icon: ClipboardList },
  { title: "Outstanding Fees", value: "$1,450", subtitle: "Due: Mar 31, 2026", icon: DollarSign },
  { title: "Class Rank", value: "#4", subtitle: "Out of 38 students", icon: Trophy },
  { title: "Upcoming Events", value: "3", subtitle: "Next: Parent-Teacher Meet", icon: Calendar },
];

const studentStats: StatCardProps[] = [
  { title: "My Attendance", value: "97.2%", subtitle: "This semester", icon: ClipboardList },
  { title: "Class Rank", value: "#4", subtitle: "Out of 38 students", icon: Trophy },
  { title: "Next Class", value: "Physics", subtitle: "10:00 AM — Room 204", icon: BookOpen },
  { title: "Announcements", value: "2 New", subtitle: "Posted today", icon: Calendar },
];

const statsMap: Record<string, StatCardProps[]> = {
  admin: adminStats,
  teacher: teacherStats,
  parent: parentStats,
  student: studentStats,
};

const greetingMap: Record<string, string> = {
  admin: "Here's your school overview",
  teacher: "Here's your teaching overview",
  parent: "Here's your child's overview",
  student: "Here's your academic overview",
};

const DashboardHome = () => {
  const { user } = useAuth();
  const role = user?.role || "student";
  const stats = statsMap[role] || studentStats;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ fontSize: "var(--font-size-heading)" }}>
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-1">{greetingMap[role]}</p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </motion.div>

      {/* Recent Activity placeholder */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="rounded-xl bg-card shadow-card divide-y divide-border">
          {[
            { text: "Fee payment received from Emily Davis", time: "2 hours ago" },
            { text: "Attendance marked for Grade 8B", time: "3 hours ago" },
            { text: "New announcement: Sports Day Schedule", time: "5 hours ago" },
            { text: "Study material uploaded: Physics Ch.12", time: "Yesterday" },
          ].map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="flex items-center justify-between px-6 py-4"
            >
              <p className="text-sm">{activity.text}</p>
              <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
