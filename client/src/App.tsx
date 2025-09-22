import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import AppSidebar from "@/components/AppSidebar";
import LoginForm from "@/components/LoginForm";
import StudentDashboard from "@/components/StudentDashboard";
import TeacherDashboard from "@/components/TeacherDashboard";
import AdminDashboard from "@/components/AdminDashboard";
import HealthRecords from "@/components/HealthRecords";
import AppointmentBooking from "@/components/AppointmentBooking";
import HealthChatbot from "@/components/HealthChatbot";
import NotFound from "@/pages/not-found";

// Mock user data for demo
const mockUsers = {
  student: {
    firstName: "Alex",
    lastName: "Johnson", 
    healthId: "H123456",
    role: "student" as const
  },
  teacher: {
    firstName: "Dr. Maria",
    lastName: "Garcia",
    healthId: "T789012", 
    role: "teacher" as const
  },
  admin: {
    firstName: "John",
    lastName: "Smith",
    healthId: "A345678",
    role: "admin" as const
  }
};

function Router({ user, onLogout }: { user: any; onLogout: () => void }) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  
  // Mock data for components
  const mockHealthMetrics = [
    { label: "Blood Pressure", value: "120/80", status: "good" as const },
    { label: "Heart Rate", value: "72 bpm", status: "good" as const },
    { label: "BMI", value: "22.5", status: "good" as const },
    { label: "Last Checkup", value: "2 months ago", status: "warning" as const }
  ];

  const mockAppointments = [
    {
      id: "1",
      doctor: "Sarah Smith",
      date: "March 15, 2024",
      time: "10:30 AM",
      status: "approved" as const,
      reason: "Annual physical exam"
    }
  ];

  const mockPendingAppointments = [
    {
      id: "1",
      patientName: "Emma Wilson",
      doctorName: "Sarah Smith",
      date: "March 15, 2024",
      time: "10:30 AM",
      reason: "Annual physical exam",
      status: "pending" as const
    }
  ];

  const mockHealthRecords = [
    {
      id: "1",
      type: "checkup" as const,
      title: "Annual Physical Examination",
      description: "Comprehensive health checkup including blood work, vitals check, and general health assessment.",
      date: "2024-02-15",
      doctor: "Sarah Smith",
      vitals: {
        bloodPressure: "120/80",
        heartRate: "72 bpm", 
        temperature: "98.6°F",
        weight: "155 lbs"
      }
    }
  ];

  const mockDoctors = [
    {
      id: "1",
      name: "Sarah Smith",
      specialization: "General Medicine",
      availableSlots: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"]
    }
  ];

  const mockHealthAlerts = [
    {
      id: "1",
      message: "Annual flu vaccination due next week",
      type: "reminder" as const,
      date: "March 10, 2024"
    }
  ];

  const handleSendMessage = async (message: string): Promise<string> => {
    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock AI responses
    const responses = {
      'flu': "Common flu symptoms include fever, body aches, fatigue, sore throat, and congestion. Rest, stay hydrated, and consider seeing a doctor if symptoms worsen or persist beyond 7-10 days.",
      'sleep': "For better sleep: maintain a regular schedule, avoid screens before bed, keep your room cool and dark, limit caffeine after 2 PM, and create a relaxing bedtime routine.",
      'doctor': "You should see a doctor if you experience: persistent fever over 101°F, severe pain, difficulty breathing, chest pain, sudden severe headache, or any symptoms that concern you.",
      'stress': "Healthy stress management includes: regular exercise, deep breathing, meditation, talking to friends/counselors, maintaining work-life balance, and getting adequate sleep."
    };

    const lowerMessage = message.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return "I understand you're asking about health topics. While I can provide general wellness information, please remember that I'm not a replacement for professional medical advice. For specific concerns, I recommend consulting with campus health services.";
  };

  return (
    <div className="flex h-screen w-full">
      <AppSidebar user={user} onLogout={onLogout} />
      <div className="flex flex-col flex-1">
        <header className="flex items-center justify-between p-4 border-b">
          <SidebarTrigger data-testid="button-sidebar-toggle" />
          <ThemeToggle />
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Switch>
            <Route path="/" component={() => 
              user.role === "student" ? (
                <StudentDashboard
                  student={user}
                  healthMetrics={mockHealthMetrics}
                  upcomingAppointments={mockAppointments}
                  onBookAppointment={() => console.log('Navigate to booking')}
                  onViewRecords={() => console.log('Navigate to records')}
                  onOpenChatbot={() => setIsChatbotOpen(true)}
                />
              ) : user.role === "teacher" ? (
                <TeacherDashboard
                  teacher={user}
                  healthMetrics={mockHealthMetrics}
                  upcomingAppointments={mockAppointments}
                  healthAlerts={mockHealthAlerts}
                  onBookAppointment={() => console.log('Navigate to booking')}
                  onViewRecords={() => console.log('Navigate to records')}
                  onOpenChatbot={() => setIsChatbotOpen(true)}
                  onViewStudentHealth={() => console.log('Navigate to student health')}
                />
              ) : (
                <AdminDashboard
                  stats={{
                    totalUsers: 1247,
                    pendingAppointments: 23,
                    activeRecords: 892,
                    alertsCount: 5
                  }}
                  pendingAppointments={mockPendingAppointments}
                  onApproveAppointment={(id) => console.log('Approve:', id)}
                  onRejectAppointment={(id) => console.log('Reject:', id)}
                  onManageUsers={() => console.log('Manage users')}
                  onManageDoctors={() => console.log('Manage doctors')}
                  onViewReports={() => console.log('View reports')}
                />
              )
            } />
            <Route path="/dashboard" component={() => 
              user.role === "student" ? (
                <StudentDashboard
                  student={user}
                  healthMetrics={mockHealthMetrics}
                  upcomingAppointments={mockAppointments}
                  onBookAppointment={() => console.log('Navigate to booking')}
                  onViewRecords={() => console.log('Navigate to records')}
                  onOpenChatbot={() => setIsChatbotOpen(true)}
                />
              ) : user.role === "teacher" ? (
                <TeacherDashboard
                  teacher={user}
                  healthMetrics={mockHealthMetrics}
                  upcomingAppointments={mockAppointments}
                  healthAlerts={mockHealthAlerts}
                  onBookAppointment={() => console.log('Navigate to booking')}
                  onViewRecords={() => console.log('Navigate to records')}
                  onOpenChatbot={() => setIsChatbotOpen(true)}
                  onViewStudentHealth={() => console.log('Navigate to student health')}
                />
              ) : (
                <AdminDashboard
                  stats={{
                    totalUsers: 1247,
                    pendingAppointments: 23,
                    activeRecords: 892,
                    alertsCount: 5
                  }}
                  pendingAppointments={mockPendingAppointments}
                  onApproveAppointment={(id) => console.log('Approve:', id)}
                  onRejectAppointment={(id) => console.log('Reject:', id)}
                  onManageUsers={() => console.log('Manage users')}
                  onManageDoctors={() => console.log('Manage doctors')}
                  onViewReports={() => console.log('View reports')}
                />
              )
            } />
            <Route path="/records" component={() =>
              <HealthRecords
                records={mockHealthRecords}
                canEdit={user.role === "admin"}
                onAddRecord={() => console.log('Add record')}
                onEditRecord={(id) => console.log('Edit record:', id)}
                onDownloadRecord={(id) => console.log('Download record:', id)}
              />
            } />
            <Route path="/appointments" component={() =>
              <AppointmentBooking
                doctors={mockDoctors}
                onBookAppointment={(data) => console.log('Book appointment:', data)}
                isLoading={false}
                error=""
              />
            } />
            <Route path="/chatbot" component={() =>
              <div className="h-full relative">
                <div className="text-center py-12">
                  <h1 className="text-2xl font-bold mb-4">Health Counselor</h1>
                  <p className="text-muted-foreground mb-6">
                    Click the chat button to start a conversation with our AI Health Counselor.
                  </p>
                </div>
                <HealthChatbot
                  isOpen={true}
                  onToggle={() => {}}
                  onSendMessage={handleSendMessage}
                />
              </div>
            } />
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
      
      {/* Global Chatbot */}
      <HealthChatbot
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

function App() {
  const [user, setUser] = useState<any>(null);
  const [loginError, setLoginError] = useState("");

  const handleLogin = (healthId: string, password: string) => {
    setLoginError("");
    
    // Mock authentication - in real app, this would call the backend
    const mockCredentials = {
      "H123456": { password: "student123", user: mockUsers.student },
      "T789012": { password: "teacher123", user: mockUsers.teacher },
      "A345678": { password: "admin123", user: mockUsers.admin }
    };

    const credentials = mockCredentials[healthId as keyof typeof mockCredentials];
    
    if (credentials && credentials.password === password) {
      setUser(credentials.user);
    } else {
      setLoginError("Invalid Health ID or password. Try H123456/student123, T789012/teacher123, or A345678/admin123");
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Sidebar width configuration
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="campus-health-theme">
        <TooltipProvider>
          {!user ? (
            <LoginForm
              onLogin={handleLogin}
              error={loginError}
              isLoading={false}
            />
          ) : (
            <SidebarProvider style={style as React.CSSProperties}>
              <Router user={user} onLogout={handleLogout} />
            </SidebarProvider>
          )}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;