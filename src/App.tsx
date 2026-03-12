import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import EmailConfirmationPage from "@/pages/EmailConfirmationPage";
import DashboardHome from "@/pages/DashboardHome";
import StudentsPage from "@/pages/StudentsPage";
import TeachersPage from "@/pages/TeachersPage";
import FeesPage from "@/pages/FeesPage";
import AttendancePage from "@/pages/AttendancePage";
import EventsPage from "@/pages/EventsPage";
import TransportPage from "@/pages/TransportPage";
import LibraryPage from "@/pages/LibraryPage";
import ClubsPage from "@/pages/ClubsPage";
import TripsPage from "@/pages/TripsPage";
import ReportsPage from "@/pages/ReportsPage";
import PerformancePage from "@/pages/PerformancePage";
import LeaderboardPage from "@/pages/LeaderboardPage";
import AnnouncementsPage from "@/pages/AnnouncementsPage";
import MaterialsPage from "@/pages/MaterialsPage";
import SyllabusPage from "@/pages/SyllabusPage";
import ResultsPage from "@/pages/ResultsPage";
import MessagesPage from "@/pages/MessagesPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/email-confirmation" element={<EmailConfirmationPage />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardHome />} />
                <Route path="/dashboard/students" element={<StudentsPage />} />
                <Route path="/dashboard/teachers" element={<TeachersPage />} />
                <Route path="/dashboard/fees" element={<FeesPage />} />
                <Route path="/dashboard/attendance" element={<AttendancePage />} />
                <Route path="/dashboard/events" element={<EventsPage />} />
                <Route path="/dashboard/transport" element={<TransportPage />} />
                <Route path="/dashboard/library" element={<LibraryPage />} />
                <Route path="/dashboard/clubs" element={<ClubsPage />} />
                <Route path="/dashboard/trips" element={<TripsPage />} />
                <Route path="/dashboard/reports" element={<ReportsPage />} />
                <Route path="/dashboard/performance" element={<PerformancePage />} />
                <Route path="/dashboard/leaderboard" element={<LeaderboardPage />} />
                <Route path="/dashboard/announcements" element={<AnnouncementsPage />} />
                <Route path="/dashboard/materials" element={<MaterialsPage />} />
                <Route path="/dashboard/syllabus" element={<SyllabusPage />} />
                <Route path="/dashboard/results" element={<ResultsPage />} />
                <Route path="/dashboard/messages" element={<MessagesPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
