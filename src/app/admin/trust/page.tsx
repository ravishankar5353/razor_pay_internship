'use client';

import React from 'react';
import TrustCenterPage from '@/app/trust-center/page';
import { useApp } from '@/lib/store';
import { AccessDenied } from '@/components/AccessDenied';

export default function AdminTrustPage() {
  const { currentUser } = useApp();

  if (currentUser && currentUser.role !== 'admin') {
    return <AccessDenied requiredRole="admin" />;
  }

  return <TrustCenterPage />;
}
