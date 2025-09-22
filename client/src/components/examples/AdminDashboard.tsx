import AdminDashboard from '../AdminDashboard'

export default function AdminDashboardExample() {
  const mockStats = {
    totalUsers: 1247,
    pendingAppointments: 23,
    activeRecords: 892,
    alertsCount: 5
  };

  const mockPendingAppointments = [
    {
      id: "1",
      patientName: "Emma Wilson",
      doctorName: "Sarah Smith",
      date: "March 15, 2024",
      time: "10:30 AM",
      reason: "Annual physical exam",
      status: "pending" as const
    },
    {
      id: "2",
      patientName: "James Thompson",
      doctorName: "Michael Brown",
      date: "March 16, 2024", 
      time: "2:00 PM",
      reason: "Follow-up consultation",
      status: "pending" as const
    },
    {
      id: "3",
      patientName: "Sofia Rodriguez",
      doctorName: "Lisa Davis",
      date: "March 17, 2024",
      time: "9:00 AM", 
      reason: "Allergy testing",
      status: "pending" as const
    }
  ];

  return (
    <AdminDashboard
      stats={mockStats}
      pendingAppointments={mockPendingAppointments}
      onApproveAppointment={(id) => console.log('Approve appointment:', id)}
      onRejectAppointment={(id) => console.log('Reject appointment:', id)}
      onManageUsers={() => console.log('Manage users clicked')}
      onManageDoctors={() => console.log('Manage doctors clicked')}
      onViewReports={() => console.log('View reports clicked')}
    />
  );
}