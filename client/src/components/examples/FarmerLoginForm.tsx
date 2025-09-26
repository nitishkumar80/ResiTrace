import { useState } from 'react';
import FarmerLoginForm from '../FarmerLoginForm';

export default function FarmerLoginFormExample() {
  const [loginData, setLoginData] = useState<{phoneNumber: string; otp: string} | null>(null);

  const handleSubmit = (phoneNumber: string, otp: string) => {
    console.log('Login submitted:', { phoneNumber, otp });
    setLoginData({ phoneNumber, otp });
  };

  const handleBack = () => {
    console.log('Back button clicked');
    setLoginData(null);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full">
        <FarmerLoginForm onSubmit={handleSubmit} onBack={handleBack} />
        {loginData && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
            <p className="text-green-700 dark:text-green-300">
              Demo Login: {loginData.phoneNumber} with OTP: {loginData.otp}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}