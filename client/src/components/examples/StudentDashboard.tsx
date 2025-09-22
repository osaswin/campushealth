import StudentDashboard from '../StudentDashboard'

export default function StudentDashboardExample() {
  const mockStudent = {
    firstName: "Alex",
    lastName: "Johnson",
    healthId: "H123456"
  };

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
    },
    {
      id: "2", 
      doctor: "Michael Brown",
      date: "March 22, 2024",
      time: "2:00 PM",
      status: "pending" as const,
      reason: "Follow-up consultation"
    }
  ];

  return (
    <StudentDashboard
      student={mockStudent}
      healthMetrics={mockHealthMetrics}
      upcomingAppointments={mockAppointments}
      onBookAppointment={() => console.log('Book appointment clicked')}
      onViewRecords={() => console.log('View records clicked')}
      onOpenChatbot={() => console.log('Open chatbot clicked')}
    />
  );
}