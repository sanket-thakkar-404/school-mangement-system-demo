import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Plus, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";

const books = [
  { id: "LIB-001", title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0-06-112008-4", category: "Fiction", copies: 5, available: 3, status: "Available" },
  { id: "LIB-002", title: "A Brief History of Time", author: "Stephen Hawking", isbn: "978-0-553-38016-3", category: "Science", copies: 3, available: 0, status: "Checked Out" },
  { id: "LIB-003", title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0-7432-7356-5", category: "Fiction", copies: 4, available: 2, status: "Available" },
  { id: "LIB-004", title: "Sapiens", author: "Yuval Noah Harari", isbn: "978-0-06-231609-7", category: "History", copies: 6, available: 4, status: "Available" },
  { id: "LIB-005", title: "Physics: Principles", author: "Raymond Serway", isbn: "978-1-133-10426-8", category: "Textbook", copies: 20, available: 8, status: "Available" },
  { id: "LIB-006", title: "Calculus: Early Transcendentals", author: "James Stewart", isbn: "978-1-285-74155-0", category: "Textbook", copies: 15, available: 0, status: "Checked Out" },
  { id: "LIB-007", title: "1984", author: "George Orwell", isbn: "978-0-452-28423-4", category: "Fiction", copies: 4, available: 1, status: "Low Stock" },
  { id: "LIB-008", title: "The Art of War", author: "Sun Tzu", isbn: "978-1-59030-227-7", category: "Philosophy", copies: 3, available: 3, status: "Available" },
];

const LibraryPage = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Library</h1>
        <p className="text-muted-foreground text-sm mt-1">Book catalog, issuing, and inventory</p>
      </div>
      <Button><Plus className="h-4 w-4 mr-2" />Add Book</Button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="rounded-xl bg-card shadow-card p-5">
        <p className="text-sm text-muted-foreground">Total Books</p>
        <p className="text-2xl font-bold tabular-nums mt-1">2,847</p>
      </div>
      <div className="rounded-xl bg-card shadow-card p-5">
        <p className="text-sm text-muted-foreground">Currently Issued</p>
        <p className="text-2xl font-bold tabular-nums mt-1">342</p>
      </div>
      <div className="rounded-xl bg-card shadow-card p-5">
        <p className="text-sm text-muted-foreground">Overdue Returns</p>
        <p className="text-2xl font-bold tabular-nums mt-1">18</p>
      </div>
    </div>

    <div className="flex gap-3 mb-6">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search books..." className="pl-9" />
      </div>
    </div>

    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">ID</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Title</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Author</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Category</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Available</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {books.map(b => (
              <tr key={b.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-3 text-sm font-mono text-muted-foreground">{b.id}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{b.title}</p>
                      <p className="text-xs text-muted-foreground">{b.isbn}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm">{b.author}</td>
                <td className="px-6 py-3"><Badge variant="secondary" className="text-xs">{b.category}</Badge></td>
                <td className="px-6 py-3 text-sm tabular-nums">{b.available}/{b.copies}</td>
                <td className="px-6 py-3">
                  <Badge className={`text-xs border-0 font-semibold ${b.status === "Available" ? "bg-success/10 text-success" : b.status === "Low Stock" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}`}>{b.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  </div>
);

export default LibraryPage;
