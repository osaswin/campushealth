import AppointmentBooking from '../AppointmentBooking'

export default function AppointmentBookingExample() {
  const mockDoctors = [
    {
      id: "1",
      name: "Sarah Smith",
      specialization: "General Medicine",
      availableSlots: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"]
    },
    {
      id: "2", 
      name: "Michael Brown",
      specialization: "Cardiology",
      availableSlots: ["9:30 AM", "11:00 AM", "1:00 PM", "4:00 PM"]
    },
    {
      id: "3",
      name: "Emily Johnson", 
      specialization: "Dermatology",
      availableSlots: ["10:00 AM", "11:30 AM", "1:30 PM", "3:00 PM"]
    },
    {
      id: "4",
      name: "Lisa Davis",
      specialization: "Mental Health Counseling",
      availableSlots: ["9:00 AM", "10:00 AM", "2:30 PM", "4:00 PM"]
    }
  ];

  const handleBookAppointment = (appointmentData: any) => {
    console.log('Booking appointment:', appointmentData);
    // In real app, this would submit to the backend
  };

  return (
    <AppointmentBooking
      doctors={mockDoctors}
      onBookAppointment={handleBookAppointment}
      isLoading={false}
      error=""
    />
  );
}