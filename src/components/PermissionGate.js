'use client';

import { useAuth } from '@/hooks/useAuth';

export default function PermissionGate({ 
  children, 
  allowedProfiles = ['admin'], 
  fallback = null 
}) {
  const { user } = useAuth();

  if (!user) {
    return fallback;
  }

  const hasPermission = allowedProfiles.includes(user.perfil);

  if (!hasPermission) {
    return fallback;
  }

  return children;
}
