import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Heart, MessageCircle, FileText, Clock, AlertTriangle, Users } from "lucide-react";

interface HealthMetric {
  label: string;
  value: string;
  status: "good" | "warning" | "danger";
}

interface Appointment {
  id: string;
  doctor: string;
  date: string;
  time: string;
  status: "pending" | "approved" | "completed";
  reason: string;
}

interface HealthAlert {
  id: string;
  message: string;
  type: "reminder" | "urgent" | "info";
  date: string;
}

interface TeacherDashboardProps {
  teacher: {
    firstName: string;
    lastName: string;
    healthId: string;
    department: string;
  };
  healthMetrics: HealthMetric[];
  upcomingAppointments: Appointment[];
  healthAlerts: HealthAlert[];
  onBookAppointment: () => void;
  onViewRecords: () => void;
  onOpenChatbot: () => void;
  onViewStudentHealth: () => void;
}

export default function TeacherDashboard({ 
  teacher, 
  healthMetrics, 
  upcomingAppointments,
  healthAlerts,
  onBookAppointment,
  onViewRecords,
  onOpenChatbot,
  onViewStudentHealth
}: TeacherDashboardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "warning": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "danger": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "approved": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "completed": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "urgent": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "reminder": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "info": return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome, Professor {teacher.lastName}!
        </h1>
        <p className="text-muted-foreground">
          {teacher.department} Department • Health ID: {teacher.healthId}
        </p>
      </div>

      {/* Health Alerts */}
      {healthAlerts.length > 0 && (
        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <span>Health Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {healthAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-2 border rounded-md">
                  <div>
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.date}</p>
                  </div>
                  <Badge className={getStatusColor(alert.type)}>
                    {alert.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-elevate cursor-pointer" onClick={onBookAppointment}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Book Appointment</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">Schedule</div>
            <p className="text-xs text-muted-foreground">Personal healthcare</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={onViewRecords}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Health Records</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">View</div>
            <p className="text-xs text-muted-foreground">Medical history</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={onOpenChatbot}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Counselor</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">Chat</div>
            <p className="text-xs text-muted-foreground">AI guidance</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={onViewStudentHealth}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Student Wellness</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">Monitor</div>
            <p className="text-xs text-muted-foreground">Class health trends</p>
          </CardContent>
        </Card>
      </div>

      {/* Health Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-primary" />
            <span>Personal Health Overview</span>
          </CardTitle>
          <CardDescription>Your current health indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {healthMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <p className="text-sm font-medium">{metric.label}</p>
                  <p className="text-lg font-bold">{metric.value}</p>
                </div>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Upcoming Appointments</span>
          </CardTitle>
          <CardDescription>Your scheduled healthcare visits</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No upcoming appointments</p>
              <Button onClick={onBookAppointment} variant="outline" className="mt-2">
                Schedule an appointment
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-md">
                  <div className="space-y-1">
                    <p className="font-medium">Dr. {appointment.doctor}</p>
                    <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.date} at {appointment.time}
                    </p>
                  </div>
                  <Badge className={getStatusColor(appointment.status)}>
                    {appointment.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}