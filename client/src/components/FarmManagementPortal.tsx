import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import RoleSelector from './RoleSelector';
import FarmerLoginForm from './FarmerLoginForm';
import VetLoginForm from './VetLoginForm';
import CooperativeLoginForm from './CooperativeLoginForm';
import FarmerDashboard from './FarmerDashboard';
import VetDashboard from './VetDashboard';
import CooperativeDashboard from './CooperativeDashboard';
import AnalyticsModal from './AnalyticsModal';
import { BarChart3, Leaf, Stethoscope, Users, Sparkles, TrendingUp, Activity, Zap } from 'lucide-react';
import type { UserRole, VetType } from '@shared/schema';

type AppState = 'role-selection' | 'farmer-login' | 'vet-login' | 'cooperative-login' | 'farmer-dashboard' | 'vet-dashboard' | 'cooperative-dashboard';

interface UserData {
  role: UserRole;
  phoneNumber?: string;
  vetType?: VetType;
  certification?: File;
  region?: string;
  associationName?: string;
}

export default function FarmManagementPortal() {
  const [appState, setAppState] = useState<AppState>('role-selection');
  const [selectedRole, setSelectedRole] = useState<UserRole>();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    console.log('Role selected:', role);
    
    switch (role) {
      case 'farmer':
        setAppState('farmer-login');
        break;
      case 'vet':
        setAppState('vet-login');
        break;
      case 'cooperative':
        setAppState('cooperative-login');
        break;
    }
  };

  const handleFarmerLogin = (phoneNumber: string, otp: string) => {
    console.log('Farmer login:', { phoneNumber, otp });
    if (otp === '123456') { // Mock OTP validation
      const data: UserData = { role: 'farmer', phoneNumber };
      setUserData(data);
      setAppState('farmer-dashboard');
    } else {
      alert('Invalid OTP. Please use 123456 for demo.');
    }
  };

  const handleVetLogin = (vetType: VetType, certification: File | null) => {
    console.log('Vet login:', { vetType, certification: certification?.name });
    if (certification) {
      const data: UserData = { role: 'vet', vetType, certification };
      setUserData(data);
      setAppState('vet-dashboard');
    } else {
      alert('Please upload certification to continue.');
    }
  };

  const handleCooperativeLogin = (region: string, associationName: string) => {
    console.log('Cooperative login:', { region, associationName });
    const data: UserData = { role: 'cooperative', region, associationName };
    setUserData(data);
    setAppState('cooperative-dashboard');
  };

  const handleBackToRoleSelection = () => {
    setAppState('role-selection');
    setSelectedRole(undefined);
  };

  const handleLogout = () => {
    setAppState('role-selection');
    setSelectedRole(undefined);
    setUserData(null);
    console.log('User logged out');
  };

  const renderContent = () => {
    switch (appState) {
      case 'role-selection':
        return (
          <div className="text-center space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-center mb-8 relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl border-4 border-white dark:border-gray-800 animate-pulse">
                  <Leaf className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                    <Sparkles className="w-3 h-3 text-yellow-700" />
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  ResiTrace
                </h1>
                <div className="flex justify-center mb-4">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 px-4 py-2 rounded-full border border-green-200 dark:border-green-700">
                    <Activity className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">Next-Gen Agricultural Technology</span>
                  </div>
                </div>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  🌾 Comprehensive livestock management system for farmers, veterinarians, and cooperatives.<br/>
                  📊 Track animal health, manage prescriptions, and ensure compliance with antimicrobial usage guidelines.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <RoleSelector onRoleSelect={handleRoleSelect} selectedRole={selectedRole} />
            </div>

            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-3 rounded-full shadow-lg border border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Stethoscope className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-medium text-blue-700 dark:text-blue-300">Professional Vet Services</span>
              </div>
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-3 rounded-full shadow-lg border border-purple-200 dark:border-purple-700 hover:shadow-xl transition-all">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <span className="font-medium text-purple-700 dark:text-purple-300">Community Network</span>
              </div>
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-3 rounded-full shadow-lg border border-orange-200 dark:border-orange-700 hover:shadow-xl transition-all">
                <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-orange-600" />
                </div>
                <span className="font-medium text-orange-700 dark:text-orange-300">Smart Analytics</span>
              </div>
            </div>
          </div>
        );

      case 'farmer-login':
        return (
          <div className="flex justify-center">
            <FarmerLoginForm 
              onSubmit={handleFarmerLogin} 
              onBack={handleBackToRoleSelection}
            />
          </div>
        );

      case 'vet-login':
        return (
          <div className="flex justify-center">
            <VetLoginForm 
              onSubmit={handleVetLogin} 
              onBack={handleBackToRoleSelection}
            />
          </div>
        );

      case 'cooperative-login':
        return (
          <div className="flex justify-center">
            <CooperativeLoginForm 
              onSubmit={handleCooperativeLogin} 
              onBack={handleBackToRoleSelection}
            />
          </div>
        );

      case 'farmer-dashboard':
        return userData?.phoneNumber ? (
          <FarmerDashboard 
            phoneNumber={userData.phoneNumber}
            onLogout={handleLogout}
          />
        ) : null;

      case 'vet-dashboard':
        return userData?.vetType ? (
          <VetDashboard 
            vetType={userData.vetType}
            certificationFile={userData.certification?.name}
            onLogout={handleLogout}
          />
        ) : null;

      case 'cooperative-dashboard':
        return userData?.region && userData?.associationName ? (
          <CooperativeDashboard 
            region={userData.region}
            associationName={userData.associationName}
            onLogout={handleLogout}
          />
        ) : null;

      default:
        return null;
    }
  };

  const showFloatingAnalytics = ['farmer-login', 'vet-login', 'cooperative-login'].includes(appState);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Main Content */}
      <main className="min-h-screen">
        {appState === 'role-selection' || appState.includes('login') ? (
          <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-screen">
            {renderContent()}
          </div>
        ) : (
          renderContent()
        )}
      </main>

      {/* Floating Analytics Button */}
      {showFloatingAnalytics && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="relative">
            <Button
              onClick={() => setShowAnalytics(true)}
              className="rounded-full w-16 h-16 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:from-orange-500 hover:via-pink-600 hover:to-purple-700 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 border-4 border-white dark:border-gray-800"
              data-testid="button-floating-analytics"
            >
              <BarChart3 className="w-8 h-8 text-white" />
            </Button>
            <div className="absolute -top-1 -right-1">
              <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center animate-ping">
                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              </div>
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                📊 View Analytics
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      <AnalyticsModal 
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
      />

      {/* Future Features Indicator */}
      {appState === 'role-selection' && (
        <div className="fixed top-4 right-4 z-40">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary font-medium">AI Features Coming Soon</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}