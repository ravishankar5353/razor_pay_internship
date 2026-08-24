'use client';

import React from 'react';
import MerchantBrainPage from '@/app/merchant/page';
import { useApp } from '@/lib/store';
import { AccessDenied } from '@/components/AccessDenied';

export default function AdminRevenuePage() {
  const { currentUser } = useApp();

  if (currentUser && currentUser.role !== 'admin') {
    return <AccessDenied requiredRole="admin" />;
  }

  return <MerchantBrainPage />;
}
