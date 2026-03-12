import { motion } from "framer-motion";
import { Trophy, Medal } from "lucide-react";

const leaderboard = [
  { rank: 1, name: "Ava Kim", grade: "10B", percentage: "96.4%", trend: "+2", avatar: "AK" },
  { rank: 2, name: "Emma Taylor", grade: "9A", percentage: "94.8%", trend: "+1", avatar: "ET" },
  { rank: 3, name: "Isabella Lee", grade: "9B", percentage: "93.2%", trend: "0", avatar: "IL" },
  { rank: 4, name: "Alex Johnson", grade: "8B", percentage: "88.0%", trend: "+2", avatar: "AJ" },
  { rank: 5, name: "Sophia Martinez", grade: "9A", percentage: "87.5%", trend: "-1", avatar: "SM" },
  { rank: 6, name: "Liam Chen", grade: "7C", percentage: "87.1%", trend: "+3", avatar: "LC" },
  { rank: 7, name: "Mason Rodriguez", grade: "8A", percentage: "86.3%", trend: "0", avatar: "MR" },
  { rank: 8, name: "Ethan Patel", grade: "7A", percentage: "85.7%", trend: "-2", avatar: "EP" },
  { rank: 9, name: "Noah Williams", grade: "8B", percentage: "84.2%", trend: "-1", avatar: "NW" },
  { rank: 10, name: "Olivia Brown", grade: "10A", percentage: "83.9%", trend: "+1", avatar: "OB" },
];

const rankIcon = (rank: number) => {
  if (rank === 1) return <Trophy className="h-5 w-5 text-warning" />;
  if (rank <= 3) return <Medal className="h-5 w-5 text-muted-foreground" />;
  return <span className="w-5 text-center text-sm tabular-nums font-bold text-muted-foreground">{rank}</span>;
};

const LeaderboardPage = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold">Leaderboard</h1>
      <p className="text-muted-foreground text-sm mt-1">Top performing students this semester</p>
    </div>

    {/* Top 3 podium */}
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center items-end gap-4 mb-8">
      {[leaderboard[1], leaderboard[0], leaderboard[2]].map((s, i) => {
        const heights = ["h-28", "h-36", "h-24"];
        const ranks = [2, 1, 3];
        return (
          <div key={s.rank} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-sm font-bold mb-2">{s.avatar}</div>
            <p className="text-sm font-medium text-center">{s.name}</p>
            <p className="text-xs text-muted-foreground mb-2">{s.percentage}</p>
            <div className={`${heights[i]} w-20 rounded-t-lg bg-secondary flex items-center justify-center`}>
              <span className="text-2xl font-bold text-muted-foreground">#{ranks[i]}</span>
            </div>
          </div>
        );
      })}
    </motion.div>

    {/* Full list */}
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl bg-card shadow-card overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground w-16">Rank</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Student</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Grade</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Percentage</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Trend</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((s, i) => (
            <motion.tr key={s.rank} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.03 }} className={`border-b last:border-0 hover:bg-muted/50 ${s.name === "Alex Johnson" ? "bg-secondary/50" : ""}`}>
              <td className="px-6 py-3">{rankIcon(s.rank)}</td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">{s.avatar}</div>
                  <span className="text-sm font-medium">{s.name}</span>
                </div>
              </td>
              <td className="px-6 py-3 text-sm">{s.grade}</td>
              <td className="px-6 py-3 text-sm tabular-nums font-medium">{s.percentage}</td>
              <td className="px-6 py-3 text-sm tabular-nums">
                <span className={parseInt(s.trend) > 0 ? "text-success" : parseInt(s.trend) < 0 ? "text-destructive" : "text-muted-foreground"}>
                  {parseInt(s.trend) > 0 ? `↑${s.trend}` : parseInt(s.trend) < 0 ? `↓${Math.abs(parseInt(s.trend))}` : "—"}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  </div>
);

export default LeaderboardPage;
