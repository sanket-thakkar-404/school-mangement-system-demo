import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Download } from "lucide-react";

const allFees = [
  { id: "INV-0842", student: "Alex Johnson", grade: "8B", type: "Academic", amount: "₹12,000.00", due: "Mar 31, 2026", paid: "₹0.00", status: "Pending" },
  { id: "INV-0843", student: "Sophia Martinez", grade: "9A", type: "Transport", amount: "₹4,500.00", due: "Mar 15, 2026", paid: "₹4,500.00", status: "Paid" },
  { id: "INV-0844", student: "Liam Chen", grade: "7C", type: "Academic", amount: "₹12,000.00", due: "Feb 28, 2026", paid: "₹12,000.00", status: "Paid" },
  { id: "INV-0845", student: "Olivia Brown", grade: "10A", type: "Activity", amount: "₹2,500.00", due: "Feb 15, 2026", paid: "0.00", status: "Overdue" },
  { id: "INV-0846", student: "Noah Williams", grade: "8B", type: "Academic", amount: "₹12,000.00", due: "Mar 31, 2026", paid: "₹6,000.00", status: "Partial" },
  { id: "INV-0847", student: "Emma Taylor", grade: "9A", type: "Transport", amount: "₹4,500.00", due: "Mar 31, 2026", paid: "₹4,500.00", status: "Paid" },
  { id: "INV-0848", student: "Ethan Patel", grade: "7A", type: "Academic", amount: "₹12,000.00", due: "Mar 31, 2026", paid: "₹0.00", status: "Pending" },
  { id: "INV-0849", student: "Ava Kim", grade: "10B", type: "Activity", amount: "₹3,500.00", due: "Jan 31, 2026", paid: "₹0.00", status: "Overdue" },
  { id: "INV-0850", student: "Alex Johnson", grade: "8B", type: "Transport", amount: "₹4,050.00", due: "Mar 31, 2026", paid: "₹0.00", status: "Pending" },
  { id: "INV-0851", student: "Mason Rodriguez", grade: "8A", type: "Academic", amount: "₹12,000.00", due: "Mar 31, 2026", paid: "₹12,000.00", status: "Paid" },
];

const parentFees = allFees.filter(f => f.student === "Alex Johnson");

const statusBadge = (s: string) => {
  const map: Record<string, string> = { Paid: "bg-success/10 text-success", Pending: "bg-warning/10 text-warning", Overdue: "bg-destructive/10 text-destructive", Partial: "bg-info/10 text-info" };
  return <Badge className={`${map[s] || ""} border-0 font-semibold text-xs`}>{s}</Badge>;
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

const FeesPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const fees = isAdmin ? allFees : parentFees;

  const totalDue = fees.reduce((sum, f) => sum + parseFloat(f.amount.replace(/[$,]/g, "")) - parseFloat(f.paid.replace(/[$,]/g, "")), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Fee Management</h1>
          <p className="text-muted-foreground text-sm mt-1">{isAdmin ? "Track and manage all fee records" : "Your fee status and payments"}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
          {isAdmin && <Button><DollarSign className="h-4 w-4 mr-2" />Record Payment</Button>}
          {!isAdmin && <Button><DollarSign className="h-4 w-4 mr-2" />Pay Now</Button>}
        </div>
      </div>

      {/* Summary cards */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div variants={item} className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Total Due</p>
          <p className="text-2xl font-bold tabular-nums mt-1">${totalDue.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </motion.div>
        <motion.div variants={item} className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Total Collected</p>
          <p className="text-2xl font-bold tabular-nums mt-1">${fees.reduce((s, f) => s + parseFloat(f.paid.replace(/[$,]/g, "")), 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </motion.div>
        <motion.div variants={item} className="rounded-xl bg-card shadow-card p-5">
          <p className="text-sm text-muted-foreground">Overdue Invoices</p>
          <p className="text-2xl font-bold tabular-nums mt-1">{fees.filter(f => f.status === "Overdue").length}</p>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Invoice</th>
                {isAdmin && <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Student</th>}
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Type</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Paid</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Due Date</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f) => (
                <tr key={f.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-3 text-sm font-mono">{f.id}</td>
                  {isAdmin && <td className="px-6 py-3 text-sm">{f.student} <span className="text-muted-foreground">({f.grade})</span></td>}
                  <td className="px-6 py-3 text-sm">{f.type}</td>
                  <td className="px-6 py-3 text-sm tabular-nums font-medium">{f.amount}</td>
                  <td className="px-6 py-3 text-sm tabular-nums">{f.paid}</td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">{f.due}</td>
                  <td className="px-6 py-3">{statusBadge(f.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default FeesPage;
