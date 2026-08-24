import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/store';
import { Navbar } from '@/components/Navbar';
import { CommandPalette } from '@/components/CommandPalette';
import { DemoControlPanel } from '@/components/DemoControlPanel';
import { HackathonDemoGuide } from '@/components/HackathonDemoGuide';
import { AIShoppingWidget } from '@/components/AIShoppingWidget';
import { Footer } from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'COMMERCE AI OS — Autonomous Multi-Agent Commerce & Revenue Intelligence Platform',
  description: 'AI buyers discover. AI agents decide. Merchants grow. Every important action stays governed.',
  keywords: [
    'Commerce AI OS',
    'Agentic Commerce',
    'Autonomous AI Agents',
    'Revenue Intelligence',
    'Razorpay',
    'Dynamic Negotiation',
    'Multi-Agent Debate',
    'FinTech 2026'
  ],
  authors: [{ name: 'Antigravity Engineering' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col bg-[#090d16] text-slate-100 antialiased`}>
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <CommandPalette />
          <DemoControlPanel />
          <HackathonDemoGuide />
          <AIShoppingWidget />
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
