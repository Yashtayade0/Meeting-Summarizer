import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface Props {
  status: string;
}

const STATUS_CONFIG: Record<string, { label: string; className: string; icon: any }> = {
  uploading: { label: 'Uploading', className: 'badge-warning', icon: Loader2 },
  transcribing: { label: 'Transcribing', className: 'badge-warning', icon: Loader2 },
  summarizing: { label: 'Summarizing', className: 'badge-warning', icon: Loader2 },
  done: { label: 'Complete', className: 'badge-success', icon: CheckCircle2 },
  error: { label: 'Error', className: 'badge-danger', icon: AlertCircle },
};

export default function StatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.error;
  const Icon = config.icon;
  const isProcessing = ['uploading', 'transcribing', 'summarizing'].includes(status);

  return (
    <span className={config.className}>
      <Icon className={`w-3 h-3 ${isProcessing ? 'animate-spin' : ''}`} />
      {config.label}
    </span>
  );
}
