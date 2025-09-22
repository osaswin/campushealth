import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Search, Calendar, Heart, Pill, AlertTriangle, Download, Plus } from "lucide-react";

interface HealthRecord {
  id: string;
  type: "checkup" | "vaccination" | "medication" | "allergy" | "condition";
  title: string;
  description: string;
  date: string;
  doctor: string;
  vitals?: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    weight: string;
  };
  medications?: string[];
  allergies?: string[];
}

interface HealthRecordsProps {
  records: HealthRecord[];
  canEdit: boolean;
  onAddRecord?: () => void;
  onEditRecord?: (recordId: string) => void;
  onDownloadRecord?: (recordId: string) => void;
}

export default function HealthRecords({ 
  records, 
  canEdit, 
  onAddRecord, 
  onEditRecord, 
  onDownloadRecord 
}: HealthRecordsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "checkup": return <Heart className="h-4 w-4" />;
      case "vaccination": return <Pill className="h-4 w-4" />;
      case "medication": return <Pill className="h-4 w-4" />;
      case "allergy": return <AlertTriangle className="h-4 w-4" />;
      case "condition": return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getRecordColor = (type: string) => {
    switch (type) {
      case "checkup": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "vaccination": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "medication": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "allergy": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "condition": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const filteredRecords = records
    .filter(record => {
      const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           record.doctor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === "all" || record.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (sortBy === "type") {
        return a.type.localeCompare(b.type);
      } else {
        return a.title.localeCompare(b.title);
      }
    });

  const recordsByType = {
    checkup: filteredRecords.filter(r => r.type === "checkup"),
    vaccination: filteredRecords.filter(r => r.type === "vaccination"),
    medication: filteredRecords.filter(r => r.type === "medication"),
    allergy: filteredRecords.filter(r => r.type === "allergy"),
    condition: filteredRecords.filter(r => r.type === "condition")
  };

  const RecordCard = ({ record }: { record: HealthRecord }) => (
    <Card key={record.id} className="hover-elevate">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-md ${getRecordColor(record.type)}`}>
            {getRecordIcon(record.type)}
          </div>
          <div>
            <CardTitle className="text-base">{record.title}</CardTitle>
            <CardDescription className="text-sm">
              {record.date} • Dr. {record.doctor}
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={getRecordColor(record.type)}>
            {record.type}
          </Badge>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDownloadRecord?.(record.id)}
            data-testid={`button-download-${record.id}`}
          >
            <Download className="h-3 w-3" />
          </Button>
          {canEdit && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onEditRecord?.(record.id)}
              data-testid={`button-edit-${record.id}`}
            >
              Edit
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-3">{record.description}</p>
        
        {record.vitals && (
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="text-xs">
              <span className="font-medium">BP:</span> {record.vitals.bloodPressure}
            </div>
            <div className="text-xs">
              <span className="font-medium">HR:</span> {record.vitals.heartRate}
            </div>
            <div className="text-xs">
              <span className="font-medium">Temp:</span> {record.vitals.temperature}
            </div>
            <div className="text-xs">
              <span className="font-medium">Weight:</span> {record.vitals.weight}
            </div>
          </div>
        )}
        
        {record.medications && record.medications.length > 0 && (
          <div className="mb-2">
            <p className="text-xs font-medium text-muted-foreground mb-1">Medications:</p>
            <div className="flex flex-wrap gap-1">
              {record.medications.map((med, index) => (
                <Badge key={index} variant="outline" className="text-xs">{med}</Badge>
              ))}
            </div>
          </div>
        )}
        
        {record.allergies && record.allergies.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Allergies:</p>
            <div className="flex flex-wrap gap-1">
              {record.allergies.map((allergy, index) => (
                <Badge key={index} variant="secondary" className="text-xs bg-red-100 text-red-800">{allergy}</Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Health Records</h1>
          <p className="text-muted-foreground">Complete medical history and health information</p>
        </div>
        {canEdit && (
          <Button onClick={onAddRecord} data-testid="button-add-record">
            <Plus className="h-4 w-4 mr-2" />
            Add Record
          </Button>
        )}
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search records, doctors, conditions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
            data-testid="input-search-records"
          />
        </div>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="checkup">Checkups</SelectItem>
            <SelectItem value="vaccination">Vaccinations</SelectItem>
            <SelectItem value="medication">Medications</SelectItem>
            <SelectItem value="allergy">Allergies</SelectItem>
            <SelectItem value="condition">Conditions</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="type">Type</SelectItem>
            <SelectItem value="title">Title</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Records Display */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All ({filteredRecords.length})</TabsTrigger>
          <TabsTrigger value="checkup">Checkups ({recordsByType.checkup.length})</TabsTrigger>
          <TabsTrigger value="vaccination">Vaccines ({recordsByType.vaccination.length})</TabsTrigger>
          <TabsTrigger value="medication">Medications ({recordsByType.medication.length})</TabsTrigger>
          <TabsTrigger value="allergy">Allergies ({recordsByType.allergy.length})</TabsTrigger>
          <TabsTrigger value="condition">Conditions ({recordsByType.condition.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-4">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No records found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredRecords.map(record => <RecordCard key={record.id} record={record} />)}
            </div>
          )}
        </TabsContent>
        
        {Object.entries(recordsByType).map(([type, typeRecords]) => (
          <TabsContent key={type} value={type} className="space-y-4">
            {typeRecords.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No {type} records found</p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {typeRecords.map(record => <RecordCard key={record.id} record={record} />)}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}