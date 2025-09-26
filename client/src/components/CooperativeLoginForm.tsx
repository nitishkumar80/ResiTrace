import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Users, MapPin, Network, Building2, Globe } from 'lucide-react';

interface CooperativeLoginFormProps {
  onSubmit: (region: string, associationName: string) => void;
  onBack: () => void;
}

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export default function CooperativeLoginForm({ onSubmit, onBack }: CooperativeLoginFormProps) {
  const [region, setRegion] = useState('');
  const [associationName, setAssociationName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (region && associationName) {
      console.log('Cooperative login attempt:', { region, associationName });
      onSubmit(region, associationName);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50 dark:from-gray-900 dark:to-purple-950">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center mb-4 shadow-xl border-4 border-white dark:border-gray-800">
          <Users className="w-10 h-10 text-white" />
        </div>
        <div className="flex justify-center mb-3">
          <Badge className="gap-1 bg-purple-100 text-purple-700 border-purple-200">
            <Network className="w-3 h-3" />
            Trusted Network
          </Badge>
        </div>
        <CardTitle className="text-3xl font-bold text-purple-800 dark:text-purple-200">Cooperative Portal</CardTitle>
        <CardDescription className="text-base text-purple-600 dark:text-purple-300">
          🌎 Connect with your regional farming network
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="region" className="text-sm font-medium">
              Region/State
            </Label>
            <Select value={region} onValueChange={setRegion} data-testid="select-region">
              <SelectTrigger>
                <SelectValue placeholder="Select your state" />
              </SelectTrigger>
              <SelectContent>
                {indianStates.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="association" className="text-sm font-medium">
              Association Name
            </Label>
            <Input
              id="association"
              type="text"
              placeholder="Enter cooperative association name"
              value={associationName}
              onChange={(e) => setAssociationName(e.target.value)}
              data-testid="input-association"
              className="text-base"
            />
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm">About Cooperative Access</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Manage regional AMU data and analytics</li>
              <li>• Support local farmers with guidance</li>
              <li>• Track regional compliance metrics</li>
              <li>• Coordinate with veterinarians</li>
            </ul>
          </div>
          
          <Button 
            type="submit"
            disabled={!region || !associationName}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg transform hover:scale-105 transition-all"
            data-testid="button-submit-cooperative"
          >
            <Globe className="w-4 h-4 mr-2" />
            Access Regional Dashboard
          </Button>
        </form>
        
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="w-full"
          data-testid="button-back"
        >
          Back to Role Selection
        </Button>
      </CardContent>
    </Card>
  );
}