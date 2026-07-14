'use client';
import Link from 'next/link';
import { Calendar, ArrowLeft } from 'lucide-react';

export default function HistoryPage() {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="text-center py-20">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-text-secondary" />
          </div>
          <h1 className="text-3xl font-semibold text-text-primary mb-3">
            History
          </h1>
          <p className="text-text-secondary max-w-md mx-auto">
            View your meeting history, analytics, and insights.
          </p>
        </div>
      </div>
    </div>
  );
}
