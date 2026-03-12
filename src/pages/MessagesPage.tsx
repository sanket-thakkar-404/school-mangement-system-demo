import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { useState } from "react";

interface Message {
  id: number;
  sender: string;
  role: string;
  content: string;
  time: string;
  isMe: boolean;
}

const conversations = [
  { id: 1, name: "Mr. James Wilson", role: "Physics Teacher", lastMessage: "Alex's project is looking great!", time: "2:30 PM", unread: 1 },
  { id: 2, name: "Ms. Priya Sharma", role: "Math Teacher", lastMessage: "The extra practice problems are uploaded", time: "Yesterday", unread: 0 },
  { id: 3, name: "Mrs. Emily Davis", role: "Parent — Alex Johnson", lastMessage: "Thank you for the update!", time: "Yesterday", unread: 0 },
  { id: 4, name: "Dr. Sarah Mitchell", role: "Principal", lastMessage: "Please review the event schedule", time: "Mar 10", unread: 2 },
];

const chatMessages: Message[] = [
  { id: 1, sender: "Mr. James Wilson", role: "teacher", content: "Good afternoon! I wanted to discuss Alex's performance in the recent physics test.", time: "2:15 PM", isMe: false },
  { id: 2, sender: "You", role: "parent", content: "Hello Mr. Wilson! Sure, how did he do?", time: "2:18 PM", isMe: true },
  { id: 3, sender: "Mr. James Wilson", role: "teacher", content: "He scored 88/100 which is a great improvement from last time. His understanding of electromagnetic waves is particularly strong.", time: "2:20 PM", isMe: false },
  { id: 4, sender: "You", role: "parent", content: "That's wonderful to hear! He's been studying extra hours at home.", time: "2:22 PM", isMe: true },
  { id: 5, sender: "Mr. James Wilson", role: "teacher", content: "It shows! His project on electromagnetic waves is also looking great. I'd recommend he participates in the Science Exhibition.", time: "2:25 PM", isMe: false },
  { id: 6, sender: "You", role: "parent", content: "He would love that! I'll encourage him to sign up.", time: "2:28 PM", isMe: true },
  { id: 7, sender: "Mr. James Wilson", role: "teacher", content: "Alex's project is looking great! The deadline for exhibition registration is March 20.", time: "2:30 PM", isMe: false },
];

const MessagesPage = () => {
  const { user } = useAuth();
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState("");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-muted-foreground text-sm mt-1">Communicate with teachers and parents</p>
      </div>

      <div className="rounded-xl bg-card shadow-card overflow-hidden flex" style={{ height: "calc(100vh - 200px)" }}>
        {/* Sidebar */}
        <div className="w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <Input placeholder="Search conversations..." className="h-9" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedChat(c)}
                className={`w-full text-left p-4 hover:bg-muted/50 transition-colors border-b ${selectedChat.id === c.id ? "bg-secondary" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold shrink-0">
                    {c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-medium truncate">{c.name}</p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{c.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{c.role}</p>
                    <p className="text-xs text-muted-foreground truncate mt-1">{c.lastMessage}</p>
                  </div>
                  {c.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">{c.unread}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
              {selectedChat.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div>
              <p className="text-sm font-medium">{selectedChat.name}</p>
              <p className="text-xs text-muted-foreground">{selectedChat.role}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map(m => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.isMe ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${m.isMe ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                  <p className="text-sm">{m.content}</p>
                  <p className={`text-xs mt-1 ${m.isMe ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{m.time}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-4 border-t flex gap-2">
            <Input
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1"
            />
            <Button size="icon"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
