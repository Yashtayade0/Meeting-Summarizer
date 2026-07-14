'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getMeetings } from '@/lib/api';
import type { Meeting } from '@/types';
import MeetingCard from '@/components/MeetingCard';
import { Plus, Search, Calendar } from 'lucide-react';

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const fetch_ = async () => {
    try {
      const d = await getMeetings();
      // Filter out meetings with error status
      const validMeetings = d.meetings.filter((m) => m.status !== 'error');
      setMeetings(validMeetings);
      setTotal(validMeetings.length);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch_();
    const i = setInterval(fetch_, 5000);
    return () => clearInterval(i);
  }, []);

  const filteredMeetings = meetings.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-text-primary mb-2">
              Meetings
            </h1>
            <p className="text-text-secondary">
              {total} recorded session{total !== 1 ? 's' : ''}
            </p>
          </div>

          <Link href="/" className="btn-primary gap-2">
            <Plus className="w-4 h-4" />
            Upload Recording
          </Link>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search meetings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-10"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-24 rounded-lg" />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="card p-8 text-center">
            <div className="badge-danger inline-flex mb-4">Error</div>
            <p className="text-text-primary font-medium mb-2">
              Failed to load meetings
            </p>
            <p className="text-sm text-text-secondary mb-6">{error}</p>
            <button onClick={fetch_} className="btn-secondary">
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredMeetings.length === 0 && !searchQuery && (
          <div className="card p-16 text-center">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-text-secondary" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              No meetings yet
            </h2>
            <p className="text-sm text-text-secondary mb-6 max-w-md mx-auto">
              Your transcribed and summarized meetings will appear here. Upload your first recording to get started.
            </p>
            <Link href="/" className="btn-primary inline-flex">
              <Plus className="w-4 h-4" />
              Upload Recording
            </Link>
          </div>
        )}

        {/* No Search Results */}
        {!loading && !error && filteredMeetings.length === 0 && searchQuery && (
          <div className="card p-12 text-center">
            <Search className="w-12 h-12 text-text-secondary mx-auto mb-3" />
            <p className="text-text-primary font-medium mb-1">No results found</p>
            <p className="text-sm text-text-secondary">
              Try adjusting your search query
            </p>
          </div>
        )}

        {/* Meetings List */}
        {!loading && filteredMeetings.length > 0 && (
          <div className="space-y-3">
            {filteredMeetings.map((m) => (
              <MeetingCard key={m.id} meeting={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
