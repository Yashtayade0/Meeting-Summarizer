import AudioUploader from '@/components/AudioUploader';
import DashboardPreview from '@/components/DashboardPreview';
import { Mic2, Zap, ClipboardCheck } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Mic2,
      title: 'Private & Local',
      description: 'Audio transcribed on your machine using Whisper AI. Your data never leaves your server.',
    },
    {
      icon: Zap,
      title: 'Intelligent Summaries',
      description: 'AI-powered analysis provides concise, structured overviews of long discussions.',
    },
    {
      icon: ClipboardCheck,
      title: 'Action Tracking',
      description: 'Automatically identifies action items, assigns owners, and flags deadlines.',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Hero Content */}
            <div className="space-y-8">
              <div className="space-y-5">
                <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold text-text-primary leading-[1.1] tracking-tight">
                  Meeting notes that write themselves.
                </h1>
                <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
                  Upload a meeting recording and instantly receive accurate transcripts, concise summaries, 
                  key decisions, and actionable tasks—all in one place.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#upload" className="btn-primary h-11 px-6">
                  Upload Recording
                </a>
              </div>
            </div>

            {/* Right: Dashboard Preview */}
            <div className="relative">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload" className="px-6 py-16 bg-surface/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-text-primary mb-3">
              Get Started in Seconds
            </h2>
            <p className="text-text-secondary">
              Drag and drop your meeting recording or browse to select a file
            </p>
          </div>
          <AudioUploader />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="card p-6 card-hover group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 transition-all group-hover:bg-primary group-hover:scale-105">
                    <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
