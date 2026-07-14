'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getMeeting, getMeetingSummary, getMeetingActions } from '@/lib/api';
import type { Meeting, SummaryResponse, ActionItem } from '@/types';
import StatusBadge from '@/components/StatusBadge';
import TranscriptTab from '@/components/TranscriptTab';
import SummaryTab from '@/components/SummaryTab';
import ActionItemsTab from '@/components/ActionItemsTab';
import MinutesTab from '@/components/MinutesTab';
import { ArrowLeft, Calendar, File } from 'lucide-react';

type Tab = 'mom' | 'summary' | 'actions' | 'transcript';

const TABS: { key: Tab; label: string }[] = [
  { key: 'mom', label: 'Minutes (MOM)' },
  { key: 'summary', label: 'Summary' },
  { key: 'actions', label: 'Action Items' },
  { key: 'transcript', label: 'Transcript' },
];

export default function MeetingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [summary, setSummary] = useState<SummaryResponse | null>(null);
  const [actions, setActions] = useState<ActionItem[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('mom');
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [m, s, a] = await Promise.all([
        getMeeting(id),
        getMeetingSummary(id),
        getMeetingActions(id),
      ]);
      setMeeting(m);
      setSummary(s);
      setActions(a.actions);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 3000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-3">
            <div className="skeleton h-8 w-1/3 rounded-lg" />
            <div className="skeleton h-4 w-1/4 rounded" />
          </div>
          <div className="skeleton h-12 rounded-lg" />
          <div className="skeleton h-96 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!meeting) {
    return (
      <div className="min-h-screen px-6 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-text-primary mb-6">
            Meeting not found
          </p>
          <Link href="/meetings" className="btn-secondary">
            <ArrowLeft className="w-4 h-4" />
            Back to meetings
          </Link>
        </div>
      </div>
    );
  }

  const date = new Date(meeting.created_at);

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          href="/meetings"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to meetings
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-6 mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-semibold text-text-primary mb-3 break-words">
                {meeting.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {date.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <File className="w-4 h-4" />
                  <span className="truncate">{meeting.filename}</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <StatusBadge status={meeting.status} />
            </div>
          </div>

          {/* Error Message */}
          {meeting.error_message && (
            <div className="badge-danger px-4 py-3 rounded-lg flex items-center gap-2">
              <span className="text-sm">{meeting.error_message}</span>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border mb-8 overflow-x-auto">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
                activeTab === key
                  ? 'border-primary text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
              {key === 'actions' && actions.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 rounded text-xs bg-primary/10 text-primary">
                  {actions.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="pb-16">
          {activeTab === 'mom' && (
            <MinutesTab meeting={meeting} summary={summary} actions={actions} />
          )}
          {activeTab === 'summary' && (
            <SummaryTab overview={summary?.overview} decisions={summary?.decisions} />
          )}
          {activeTab === 'actions' && <ActionItemsTab actions={actions} />}
          {activeTab === 'transcript' && <TranscriptTab transcript={meeting.transcript} />}
        </div>
      </div>
    </div>
  );
}
