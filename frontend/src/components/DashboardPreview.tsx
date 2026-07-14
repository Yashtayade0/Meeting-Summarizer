'use client';
import { FileText, CheckCircle2, TrendingUp } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <div className="relative">
      {/* Glow Effect */}
      <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-3xl" />
      
      {/* Main Preview Card */}
      <div className="relative card p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div>
            <h3 className="text-sm font-semibold text-text-primary">Q3 Planning Meeting</h3>
            <p className="text-xs text-text-secondary mt-0.5">42 minutes • 3 participants</p>
          </div>
          <div className="badge-success">Complete</div>
        </div>

        {/* Tabs Preview */}
        <div className="flex gap-2 pb-2">
          <div className="px-3 py-1.5 bg-primary/10 text-primary rounded-md text-xs font-medium border border-primary/20">
            Summary
          </div>
          <div className="px-3 py-1.5 text-text-secondary rounded-md text-xs font-medium hover:bg-surface">
            Actions
          </div>
          <div className="px-3 py-1.5 text-text-secondary rounded-md text-xs font-medium hover:bg-surface">
            Transcript
          </div>
        </div>

        {/* Summary Content */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1 space-y-1">
              <p className="text-xs font-medium text-text-primary">Overview</p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Team discussed Q3 roadmap priorities and resource allocation for new features...
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            <div className="flex-1 space-y-1">
              <p className="text-xs font-medium text-text-primary">Key Decisions</p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Approved mobile app development for Q3. Marketing budget increased by 15%...
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <TrendingUp className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
            <div className="flex-1 space-y-1">
              <p className="text-xs font-medium text-text-primary">Action Items</p>
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-text-secondary">Sarah: Draft mobile app proposal</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-text-secondary">Mike: Update Q3 timeline by Friday</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Footer */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-lg font-semibold text-text-primary">2,847</p>
            <p className="text-xs text-text-secondary">Words</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-text-primary">12</p>
            <p className="text-xs text-text-secondary">Decisions</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-text-primary">8</p>
            <p className="text-xs text-text-secondary">Actions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
