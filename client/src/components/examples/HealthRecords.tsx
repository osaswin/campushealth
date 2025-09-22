import HealthRecords from '../HealthRecords'

export default function HealthRecordsExample() {
  const mockRecords = [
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
    },
    {
      id: "2",
      type: "vaccination" as const,
      title: "COVID-19 Booster Shot",
      description: "Updated COVID-19 booster vaccination administered as per health guidelines.",
      date: "2024-01-10",
      doctor: "Michael Brown"
    },
    {
      id: "3",
      type: "medication" as const,
      title: "Prescription Medication Review",
      description: "Review and adjustment of ongoing medication for blood pressure management.",
      date: "2024-01-05",
      doctor: "Emily Johnson",
      medications: ["Lisinopril 10mg", "Metoprolol 25mg"]
    },
    {
      id: "4",
      type: "allergy" as const,
      title: "Allergy Testing Results",
      description: "Comprehensive allergy panel testing completed with positive results for environmental allergens.",
      date: "2023-12-20",
      doctor: "Lisa Davis",
      allergies: ["Pollen", "Dust mites", "Pet dander"]
    },
    {
      id: "5",
      type: "condition" as const,
      title: "Seasonal Allergic Rhinitis",
      description: "Diagnosed with seasonal allergic rhinitis. Treatment plan includes antihistamines and nasal spray.",
      date: "2023-12-22",
      doctor: "Lisa Davis",
      medications: ["Claritin 10mg", "Flonase nasal spray"]
    }
  ];

  return (
    <HealthRecords
      records={mockRecords}
      canEdit={true}
      onAddRecord={() => console.log('Add record clicked')}
      onEditRecord={(id) => console.log('Edit record:', id)}
      onDownloadRecord={(id) => console.log('Download record:', id)}
    />
  );
}