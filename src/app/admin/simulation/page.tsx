'use client';

import React from 'react';
import SimulationLabPage from '@/app/simulation-lab/page';
import { useApp } from '@/lib/store';
import { AccessDenied } from '@/components/AccessDenied';

export default function AdminSimulationPage() {
  const { currentUser } = useApp();

  if (currentUser && currentUser.role !== 'admin') {
    return <AccessDenied requiredRole="admin" />;
  }

  return <SimulationLabPage />;
}
