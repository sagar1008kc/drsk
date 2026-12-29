'use client';

import { Printer } from 'lucide-react';

export default function PrintButton({ className }: { className: string }) {
  return <button type="button" onClick={() => window.print()} className={className}><Printer className="h-5 w-5" aria-hidden />Print or save as PDF</button>;
}
