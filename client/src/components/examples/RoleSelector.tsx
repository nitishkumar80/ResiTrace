import { useState } from 'react';
import RoleSelector from '../RoleSelector';
import type { UserRole } from '@shared/schema';

export default function RoleSelectorExample() {
  const [selectedRole, setSelectedRole] = useState<UserRole>();

  return (
    <div className="p-6 min-h-screen bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Select Your Role</h1>
          <p className="text-muted-foreground">Choose how you want to use the ResiTrace</p>
        </div>
        <div className="flex justify-center">
          <RoleSelector onRoleSelect={setSelectedRole} selectedRole={selectedRole} />
        </div>
        {selectedRole && (
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">Selected: {selectedRole}</p>
          </div>
        )}
      </div>
    </div>
  );
}