import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Calendar,
  FileText,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Phone,
  MapPin,
  LogOut,
  Stethoscope,
  Heart
} from 'lucide-react';
import type { VetType } from '@shared/schema';

interface VetDashboardProps {
  vetType: VetType;
  certificationFile?: string;
  onLogout: () => void;
}

// Mock data for demonstration
const mockAppointments = [
  { id: 1, farmer: 'Ram Kumar', location: 'Village Sundarpur', time: '10:00 AM', status: 'confirmed', animals: 3 },
  { id: 2, farmer: 'Sita Devi', location: 'Village Ramgarh', time: '2:00 PM', status: 'pending', animals: 5 },
  { id: 3, farmer: 'Mohan Singh', location: 'Village Krishnapet', time: '4:30 PM', status: 'completed', animals: 2 },
];

const mockRecentCases = [
  { id: 1, type: 'Vaccination', farmer: 'Ram Kumar', animals: 3, date: '2024-01-15', prescription: 'Completed' },
  { id: 2, type: 'Treatment', farmer: 'Sita Devi', animals: 1, date: '2024-01-14', prescription: 'Ongoing' },
];

export default function VetDashboard({ vetType, certificationFile, onLogout }: VetDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarFallback className="bg-blue-100 text-blue-700">
                  {vetType === 'volunteer' ? (
                    <Heart className="w-5 h-5" />
                  ) : (
                    <Stethoscope className="w-5 h-5" />
                  )}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">Veterinarian Dashboard</h1>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={vetType === 'volunteer' ? 'secondary' : 'default'}
                    className={vetType === 'volunteer' ? 'bg-green-100 text-green-800' : ''}
                  >
                    {vetType === 'volunteer' ? 'Volunteer Service' : 'Professional Service'}
                  </Badge>
                  {certificationFile && (
                    <Badge variant="outline" className="text-xs">
                      Certified
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={onLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Calendar className="w-8 h-8 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold">{mockAppointments.length}</p>
                  <p className="text-xs text-muted-foreground">Today's Visits</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-muted-foreground">Active Farmers</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <FileText className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                  <p className="text-2xl font-bold">15</p>
                  <p className="text-xs text-muted-foreground">Prescriptions</p>
                </CardContent>
              </Card>
            </div>

            {/* Today's Appointments */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Appointments</CardTitle>
                    <CardDescription>Scheduled farm visits and consultations</CardDescription>
                  </div>
                  <Button data-testid="button-add-appointment">
                    <Calendar className="w-4 h-4 mr-2" />
                    New Visit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAppointments.map((appointment) => (
                    <div 
                      key={appointment.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-sm font-medium">{appointment.time}</p>
                          <Badge 
                            variant={
                              appointment.status === 'confirmed' ? 'default' :
                              appointment.status === 'completed' ? 'secondary' : 'outline'
                            }
                            className="text-xs"
                          >
                            {appointment.status}
                          </Badge>
                        </div>
                        <div>
                          <p className="font-medium">{appointment.farmer}</p>
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {appointment.location}
                            </span>
                            <span>{appointment.animals} animals</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`button-call-${appointment.id}`}>
                          <Phone className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`button-directions-${appointment.id}`}>
                          <MapPin className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Cases */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Cases</CardTitle>
                <CardDescription>Latest treatments and consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockRecentCases.map((case_) => (
                    <div 
                      key={case_.id}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{case_.type} - {case_.farmer}</p>
                          <p className="text-xs text-muted-foreground">
                            {case_.animals} animals • {case_.date}
                          </p>
                        </div>
                      </div>
                      <Badge 
                        variant={case_.prescription === 'Completed' ? 'default' : 'secondary'}
                        className={case_.prescription === 'Completed' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {case_.prescription}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Service Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {vetType === 'volunteer' ? (
                    <Heart className="w-5 h-5 text-green-600" />
                  ) : (
                    <Stethoscope className="w-5 h-5 text-blue-600" />
                  )}
                  Service Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                {vetType === 'volunteer' ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Thank you for your volunteer service to the farming community!
                    </p>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Volunteer Benefits:
                      </p>
                      <ul className="text-xs text-green-700 dark:text-green-300 mt-1 space-y-1">
                        <li>• Community recognition</li>
                        <li>• Continuing education credits</li>
                        <li>• Impact tracking dashboard</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Professional veterinary services with payment tracking.
                    </p>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        Professional Features:
                      </p>
                      <ul className="text-xs text-blue-700 dark:text-blue-300 mt-1 space-y-1">
                        <li>• Payment processing</li>
                        <li>• Insurance integration</li>
                        <li>• Advanced reporting</li>
                      </ul>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common veterinary tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-write-prescription">
                  <FileText className="w-4 h-4 mr-2" />
                  Write Prescription
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-schedule-visit">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Visit
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-case-history">
                  <Users className="w-4 h-4 mr-2" />
                  View Case History
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-emergency-contact">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Emergency Contact
                </Button>
              </CardContent>
            </Card>

            {/* Pending Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Pending Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-900/20">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Follow-up Required</p>
                      <p className="text-xs text-muted-foreground">
                        2 cases need prescription updates
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-900/20">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Appointment Requests</p>
                      <p className="text-xs text-muted-foreground">
                        3 farmers waiting for confirmation
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}