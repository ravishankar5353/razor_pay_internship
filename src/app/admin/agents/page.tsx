'use client';

import React from 'react';
import AgentStudioPage from '@/app/agent-studio/page';
import { useApp } from '@/lib/store';
import { AccessDenied } from '@/components/AccessDenied';

export default function AdminAgentsPage() {
  const { currentUser } = useApp();

  if (currentUser && currentUser.role !== 'admin') {
    return <AccessDenied requiredRole="admin" />;
  }

  return <AgentStudioPage />;
}
