import { Loader2, Copy } from 'lucide-react';

export default function TranscriptTab({ transcript }: { transcript: string | null | undefined }) {
  if (!transcript) {
    return (
      <div className="py-20 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-border border-t-primary animate-spin mx-auto mb-4" />
        <p className="text-text-primary font-medium mb-1">Transcribing Audio</p>
        <p className="text-sm text-text-secondary">
          This may take a few minutes depending on audio length.
        </p>
      </div>
    );
  }

  const wordCount = transcript.split(/\s+/).length;

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">
            Transcript
          </h3>
          <span className="badge-primary text-xs">
            {wordCount.toLocaleString()} words
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="btn-ghost gap-2 text-sm"
        >
          <Copy className="w-4 h-4" />
          Copy
        </button>
      </div>

      {/* Transcript Content */}
      <div className="card p-6 max-h-[600px] overflow-y-auto">
        <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap font-mono">
          {transcript}
        </p>
      </div>
    </div>
  );
}
