import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Bell, 
  Camera, 
  Dog, 
  PlusCircle, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  LogOut,
  Smartphone
} from 'lucide-react';

interface FarmerDashboardProps {
  phoneNumber: string;
  onLogout: () => void;
}

// Mock data for demonstration
const mockAnimals = [
  { id: 1, type: 'Dog', tag: 'C001', status: 'healthy', lastCheckup: '2024-01-15' },
  { id: 2, type: 'Buffalo', tag: 'B002', status: 'treatment', lastCheckup: '2024-01-10' },
  { id: 3, type: 'Goat', tag: 'G003', status: 'healthy', lastCheckup: '2024-01-12' },
];

const mockAlerts = [
  { id: 1, type: 'withdrawal', message: 'Dog C001 - Withdrawal period ends tomorrow', urgent: true },
  { id: 2, type: 'checkup', message: 'Buffalo B002 requires follow-up checkup', urgent: false },
];

export default function FarmerDashboard({ phoneNumber, onLogout }: FarmerDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarFallback className="bg-green-100 text-green-700">
                  <Smartphone className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">Farmer Dashboard</h1>
                <p className="text-sm text-muted-foreground">{phoneNumber}</p>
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
                  <Dog className="w-8 h-8 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold">{mockAnimals.length}</p>
                  <p className="text-xs text-muted-foreground">Total Animals</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-xs text-muted-foreground">Healthy</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-xs text-muted-foreground">In Treatment</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-xs text-muted-foreground">Due Checkups</p>
                </CardContent>
              </Card>
            </div>

            {/* Animal Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Animals</CardTitle>
                    <CardDescription>Manage your livestock data</CardDescription>
                  </div>
                  <Button data-testid="button-add-animal">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Add Animal
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAnimals.map((animal) => (
                    <div 
                      key={animal.id}
                      className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Dog className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{animal.type} {animal.tag}</p>
                          <p className="text-xs text-muted-foreground">
                            Last checkup: {animal.lastCheckup}
                          </p>
                        </div>
                      </div>
                      <Badge 
                        variant={animal.status === 'healthy' ? 'default' : 'secondary'}
                        className={animal.status === 'healthy' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {animal.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Future Features Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Prescription Scanner</CardTitle>
                <CardDescription>AI-powered prescription analysis (Coming Soon)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Scan & Analyze Prescriptions</p>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      Upload prescription images for automatic extraction of drug names, 
                      dosages, and withdrawal periods using AI technology.
                    </p>
                  </div>
                  <Button variant="outline" disabled>
                    <Camera className="w-4 h-4 mr-2" />
                    Upload Prescription
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Alerts & Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Alerts
                </CardTitle>
                <CardDescription>Important notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAlerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className={`p-3 rounded-lg border-l-4 ${
                      alert.urgent 
                        ? 'border-l-red-500 bg-red-50 dark:bg-red-900/20' 
                        : 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {alert.urgent ? (
                        <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                      ) : (
                        <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
                      )}
                      <p className="text-sm">{alert.message}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-record-treatment">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Record Treatment
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-schedule-checkup">
                  <Clock className="w-4 h-4 mr-2" />
                  Schedule Checkup
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-withdrawal-calculator">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Withdrawal Calculator
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}