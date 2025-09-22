import TeacherDashboard from '../TeacherDashboard'

export default function TeacherDashboardExample() {
  const mockTeacher = {
    firstName: "Dr. Maria",
    lastName: "Garcia",
    healthId: "T789012",
    department: "Computer Science"
  };

  const mockHealthMetrics = [
    { label: "Blood Pressure", value: "118/75", status: "good" as const },
    { label: "Heart Rate", value: "68 bpm", status: "good" as const },
    { label: "Stress Level", value: "Moderate", status: "warning" as const },
    { label: "Last Checkup", value: "3 months ago", status: "warning" as const }
  ];

  const mockAppointments = [
    {
      id: "1",
      doctor: "Emily Johnson",
      date: "March 20, 2024",
      time: "11:00 AM",
      status: "approved" as const,
      reason: "Annual health screening"
    }
  ];

  const mockHealthAlerts = [
    {
      id: "1",
      message: "Annual flu vaccination due next week",
      type: "reminder" as const,
      date: "March 10, 2024"
    },
    {
      id: "2", 
      message: "High stress levels detected - consider wellness resources",
      type: "urgent" as const,
      date: "March 8, 2024"
    }
  ];

  return (
    <TeacherDashboard
      teacher={mockTeacher}
      healthMetrics={mockHealthMetrics}
      upcomingAppointments={mockAppointments}
      healthAlerts={mockHealthAlerts}
      onBookAppointment={() => console.log('Book appointment clicked')}
      onViewRecords={() => console.log('View records clicked')}
      onOpenChatbot={() => console.log('Open chatbot clicked')}
      onViewStudentHealth={() => console.log('View student health clicked')}
    />
  );
}