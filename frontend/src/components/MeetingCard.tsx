import Link from 'next/link';
import type { Meeting } from '@/types';
import StatusBadge from './StatusBadge';
import { ChevronRight, Calendar, Clock } from 'lucide-react';

export default function MeetingCard({ meeting }: { meeting: Meeting }) {
  const date = new Date(meeting.created_at);
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Link href={`/meetings/${meeting.id}`} className="block group">
      <div className="card p-5 card-hover flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-3">
            <h3 className="font-medium text-text-primary truncate group-hover:text-primary transition-colors">
              {meeting.title}
            </h3>
            <StatusBadge status={meeting.status} />
          </div>
          
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{formattedTime}</span>
            </div>
            <span className="truncate">{meeting.filename}</span>
          </div>
        </div>
        
        <ChevronRight className="w-5 h-5 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
      </div>
    </Link>
  );
}
