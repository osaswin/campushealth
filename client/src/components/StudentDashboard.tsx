import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Heart, MessageCircle, FileText, Clock, Plus } from "lucide-react";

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

interface StudentDashboardProps {
  student: {
    firstName: string;
    lastName: string;
    healthId: string;
  };
  healthMetrics: HealthMetric[];
  upcomingAppointments: Appointment[];
  onBookAppointment: () => void;
  onViewRecords: () => void;
  onOpenChatbot: () => void;
}

export default function StudentDashboard({ 
  student, 
  healthMetrics, 
  upcomingAppointments,
  onBookAppointment,
  onViewRecords,
  onOpenChatbot 
}: StudentDashboardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "warning": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "danger": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "approved": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "completed": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {student.firstName}!
        </h1>
        <p className="text-muted-foreground">
          Health ID: {student.healthId} • Your health dashboard
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover-elevate cursor-pointer" onClick={onBookAppointment}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Book Appointment</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">Schedule</div>
            <p className="text-xs text-muted-foreground">Book with campus doctors</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={onViewRecords}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Records</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">View</div>
            <p className="text-xs text-muted-foreground">Access your medical history</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={onOpenChatbot}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Counselor</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">Chat</div>
            <p className="text-xs text-muted-foreground">Get health guidance</p>
          </CardContent>
        </Card>
      </div>

      {/* Health Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-primary" />
            <span>Health Overview</span>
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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>Upcoming Appointments</span>
            </CardTitle>
            <CardDescription>Your scheduled healthcare visits</CardDescription>
          </div>
          <Button onClick={onBookAppointment} size="sm" data-testid="button-book-appointment">
            <Plus className="h-4 w-4 mr-2" />
            Book New
          </Button>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No upcoming appointments</p>
              <Button onClick={onBookAppointment} variant="outline" className="mt-2">
                Schedule your first appointment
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