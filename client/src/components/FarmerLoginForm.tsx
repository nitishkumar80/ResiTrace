import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Shield, Zap, CheckCircle, Clock, Leaf } from 'lucide-react';

interface FarmerLoginFormProps {
  onSubmit: (phoneNumber: string, otp: string) => void;
  onBack: () => void;
}

export default function FarmerLoginForm({ onSubmit, onBack }: FarmerLoginFormProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) return;
    
    setIsLoading(true);
    // Simulate OTP sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setOtpSent(true);
    console.log('OTP sent to:', phoneNumber);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber && otp) {
      console.log('Farmer login attempt:', { phoneNumber, otp });
      onSubmit(phoneNumber, otp);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-2xl border-0 bg-gradient-to-br from-white to-green-50 dark:from-gray-900 dark:to-green-950">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-4 shadow-xl border-4 border-white dark:border-gray-800">
          <Smartphone className="w-10 h-10 text-white" />
        </div>
        <div className="flex justify-center mb-3">
          <Badge className="gap-1 bg-green-100 text-green-700 border-green-200">
            <Leaf className="w-3 h-3" />
            Smart Farming
          </Badge>
        </div>
        <CardTitle className="text-3xl font-bold text-green-800 dark:text-green-200">Farmer Portal</CardTitle>
        <CardDescription className="text-base text-green-600 dark:text-green-300">
          🌾 Enter your mobile number to access your farm dashboard
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              Mobile Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              disabled={otpSent}
              data-testid="input-phone"
              className="text-base"
            />
          </div>
          
          {!otpSent ? (
            <Button 
              type="button"
              onClick={handleSendOtp}
              disabled={!phoneNumber || phoneNumber.length < 10 || isLoading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg transform hover:scale-105 transition-all"
              data-testid="button-send-otp"
            >
              {isLoading ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Send OTP
                </>
              )}
            </Button>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-sm font-medium">
                  Enter OTP
                </Label>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <Input
                    id="otp"
                    type="text"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    data-testid="input-otp"
                    className="text-center text-lg tracking-widest"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  OTP sent to {phoneNumber}. Use '123456' for demo.
                </p>
              </div>
              
              <Button 
                type="submit"
                disabled={!otp || otp.length !== 6}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg transform hover:scale-105 transition-all"
                data-testid="button-verify-otp"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify & Enter Farm
              </Button>
              
              <Button 
                type="button"
                variant="outline"
                onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                }}
                className="w-full"
                data-testid="button-resend-otp"
              >
                Resend OTP
              </Button>
            </>
          )}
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