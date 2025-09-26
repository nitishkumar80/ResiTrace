import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tractor, Stethoscope, Users, Sparkles, Heart, Shield } from "lucide-react";
import type { UserRole } from "@shared/schema";

interface RoleSelectorProps {
  onRoleSelect: (role: UserRole) => void;
  selectedRole?: UserRole;
}

export default function RoleSelector({ onRoleSelect, selectedRole }: RoleSelectorProps) {
  const roles = [
    {
      id: 'farmer' as const,
      title: 'Farmer',
      description: 'Manage your livestock and track animal health data',
      icon: Tractor,
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      badge: 'Smart Farming',
      badgeIcon: Sparkles,
    },
    {
      id: 'vet' as const,
      title: 'Veterinarian',
      description: 'Provide professional animal health services',
      icon: Stethoscope,
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-sky-50 dark:from-blue-900/20 dark:to-sky-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800',
      badge: 'Expert Care',
      badgeIcon: Heart,
    },
    {
      id: 'cooperative' as const,
      title: 'Cooperative',
      description: 'Manage regional data and support local farmers',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800',
      badge: 'Trusted Network',
      badgeIcon: Shield,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
      {roles.map((role) => {
        const IconComponent = role.icon;
        const BadgeIcon = role.badgeIcon;
        const isSelected = selectedRole === role.id;
        
        return (
          <Card 
            key={role.id}
            className={`cursor-pointer transition-all duration-300 hover-elevate hover:scale-105 ${
              isSelected 
                ? `${role.borderColor} ${role.bgColor} border-2 shadow-lg` 
                : 'hover:border-primary/30 hover:shadow-md'
            }`}
            onClick={() => onRoleSelect(role.id)}
            data-testid={`card-role-${role.id}`}
          >
            <CardHeader className="text-center pb-3 relative">
              {isSelected && (
                <div className="absolute -top-2 -right-2">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}
              <div className={`mx-auto w-20 h-20 rounded-full ${role.bgColor} flex items-center justify-center mb-3 border-4 border-white dark:border-gray-800 shadow-lg`}>
                <IconComponent className={`w-10 h-10 ${role.color}`} />
              </div>
              <Badge variant="secondary" className="mb-2 gap-1 text-xs">
                <BadgeIcon className="w-3 h-3" />
                {role.badge}
              </Badge>
              <CardTitle className="text-xl font-bold">{role.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <CardDescription className="text-center text-sm leading-relaxed">
                {role.description}
              </CardDescription>
              <Button 
                variant={isSelected ? "default" : "outline"} 
                className="w-full mt-4"
                data-testid={`button-select-${role.id}`}
              >
                {isSelected ? 'Selected' : 'Select Role'}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}