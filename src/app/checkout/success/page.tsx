import type { Metadata } from 'next';
import CustomLetterPrintClient from './CustomLetterPrintClient';

export const metadata: Metadata = {
  title: 'Your Custom Demand Letter & 7-File Suite | TenantFig',
  description: 'Download your 2027 Security Deposit Demand & Rebuttal Kit and print your pre-filled custom demand letter.',
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <CustomLetterPrintClient />
    </main>
  );
}
