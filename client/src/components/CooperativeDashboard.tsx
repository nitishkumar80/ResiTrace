import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Users,
  TrendingUp,
  MapPin,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Calendar,
  FileText,
  LogOut,
  Building
} from 'lucide-react';

interface CooperativeDashboardProps {
  region: string;
  associationName: string;
  onLogout: () => void;
}

// Mock data for demonstration
const mockFarmers = [
  { name: 'Ram Kumar', village: 'Sundarpur', animals: 15, compliance: 92 },
  { name: 'Sita Devi', village: 'Ramgarh', animals: 8, compliance: 87 },
  { name: 'Mohan Singh', village: 'Krishnapet', animals: 22, compliance: 95 },
];

const mockVets = [
  { name: 'Dr. Priya Sharma', type: 'Professional', active: true, cases: 45 },
  { name: 'Dr. Rajesh Kumar', type: 'Volunteer', active: true, cases: 28 },
];

const regionalStats = {
  totalFarmers: 156,
  totalAnimals: 2847,
  avgCompliance: 89,
  activeVets: 12,
  recentIncidents: 3,
  monthlyGrowth: 8.5
};

export default function CooperativeDashboard({ region, associationName, onLogout }: CooperativeDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarFallback className="bg-purple-100 text-purple-700">
                  <Building className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">Cooperative Dashboard</h1>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{associationName}</span>
                  <span>•</span>
                  <span>{region}</span>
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
            {/* Regional Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold">{regionalStats.totalFarmers}</p>
                  <p className="text-xs text-muted-foreground">Registered Farmers</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <BarChart3 className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <p className="text-2xl font-bold">{regionalStats.totalAnimals.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Total Animals</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold">{regionalStats.avgCompliance}%</p>
                  <p className="text-xs text-muted-foreground">Avg Compliance</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                  <p className="text-2xl font-bold">+{regionalStats.monthlyGrowth}%</p>
                  <p className="text-xs text-muted-foreground">Monthly Growth</p>
                </CardContent>
              </Card>
            </div>

            {/* Regional Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Performance</CardTitle>
                <CardDescription>AMU compliance and trends across your region</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Overall Compliance Rate</span>
                    <span className="text-sm text-muted-foreground">{regionalStats.avgCompliance}%</span>
                  </div>
                  <Progress value={regionalStats.avgCompliance} className="h-2" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">High Compliance</p>
                        <p className="text-2xl font-bold text-green-600">78</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Needs Attention</p>
                        <p className="text-2xl font-bold text-orange-600">43</p>
                      </div>
                      <AlertTriangle className="w-8 h-8 text-orange-600" />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Critical Issues</p>
                        <p className="text-2xl font-bold text-red-600">{regionalStats.recentIncidents}</p>
                      </div>
                      <AlertTriangle className="w-8 h-8 text-red-600" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Farmer Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Registered Farmers</CardTitle>
                    <CardDescription>Monitor farmer activity and compliance</CardDescription>
                  </div>
                  <Button data-testid="button-view-all-farmers">
                    <Users className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockFarmers.map((farmer, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {farmer.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{farmer.name}</p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {farmer.village}
                            </span>
                            <span>{farmer.animals} animals</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{farmer.compliance}%</span>
                          <Badge 
                            variant={farmer.compliance >= 90 ? 'default' : farmer.compliance >= 80 ? 'secondary' : 'destructive'}
                            className={
                              farmer.compliance >= 90 ? 'bg-green-100 text-green-800' :
                              farmer.compliance >= 80 ? '' : ''
                            }
                          >
                            {farmer.compliance >= 90 ? 'Excellent' : 
                             farmer.compliance >= 80 ? 'Good' : 'Needs Help'}
                          </Badge>
                        </div>
                        <Progress value={farmer.compliance} className="w-20 h-1 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Veterinarians */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Active Veterinarians
                </CardTitle>
                <CardDescription>Regional vet network</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockVets.map((vet, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium text-sm">{vet.name}</p>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={vet.type === 'Professional' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {vet.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{vet.cases} cases</span>
                      </div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${vet.active ? 'bg-green-500' : 'bg-gray-300'}`} />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Actions</CardTitle>
                <CardDescription>Cooperative management tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-compliance-report">
                  <FileText className="w-4 h-4 mr-2" />
                  Compliance Report
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-farmer-outreach">
                  <Users className="w-4 h-4 mr-2" />
                  Farmer Outreach
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-training-schedule">
                  <Calendar className="w-4 h-4 mr-2" />
                  Training Schedule
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-regional-analytics">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Regional Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Regional Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg border-l-4 border-l-red-500 bg-red-50 dark:bg-red-900/20">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Critical Compliance</p>
                      <p className="text-xs text-muted-foreground">
                        3 farms need immediate attention
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 rounded-lg border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-900/20">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-orange-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Training Due</p>
                      <p className="text-xs text-muted-foreground">
                        Monthly training session scheduled
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 rounded-lg border-l-4 border-l-green-500 bg-green-50 dark:bg-green-900/20">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">New Registrations</p>
                      <p className="text-xs text-muted-foreground">
                        8 new farmers joined this month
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