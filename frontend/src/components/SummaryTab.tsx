import { FileText, CheckCircle2, Loader2 } from 'lucide-react';

export default function SummaryTab({
  overview,
  decisions,
}: {
  overview: string | null | undefined;
  decisions: string[] | null | undefined;
}) {
  if (!overview) {
    return (
      <div className="py-20 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-border border-t-primary animate-spin mx-auto mb-4" />
        <p className="text-text-primary font-medium mb-1">Generating Summary</p>
        <p className="text-sm text-text-secondary">
          The AI is currently analyzing the transcript.
        </p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Main Overview - Takes 2 columns */}
      <div className="lg:col-span-2 space-y-6">
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">
              Overview
            </h3>
          </div>
          <p className="text-text-primary leading-relaxed">{overview}</p>
        </div>

        {/* Key Decisions */}
        {decisions && decisions.length > 0 && (
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">
                Key Decisions
              </h3>
            </div>
            <ul className="space-y-4">
              {decisions.map((d, i) => (
                <li key={i} className="flex gap-3 items-start group">
                  <span className="flex-shrink-0 w-6 h-6 rounded-md bg-surface flex items-center justify-center text-xs font-semibold text-text-secondary group-hover:bg-primary group-hover:text-white transition-colors">
                    {i + 1}
                  </span>
                  <span className="text-text-primary leading-relaxed flex-1">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sidebar Stats - Takes 1 column */}
      <div className="space-y-4">
        <div className="card p-5">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-4">
            Meeting Insights
          </h4>
          <div className="space-y-4">
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {overview.split(/\s+/).length}
              </p>
              <p className="text-xs text-text-secondary mt-0.5">Words in summary</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {decisions?.length || 0}
              </p>
              <p className="text-xs text-text-secondary mt-0.5">Key decisions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
