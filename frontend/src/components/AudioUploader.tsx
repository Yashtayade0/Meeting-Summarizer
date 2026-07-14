'use client';
import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { uploadAudio } from '@/lib/api';
import { Upload, FileAudio, CheckCircle2 } from 'lucide-react';

type ProcessStep = 'uploading' | 'transcribing' | 'summarizing' | 'extracting' | 'done';

const WORKFLOW_STEPS: { key: ProcessStep; label: string }[] = [
  { key: 'uploading', label: 'Uploading' },
  { key: 'transcribing', label: 'Transcribing' },
  { key: 'summarizing', label: 'Generating Summary' },
  { key: 'extracting', label: 'Extracting Tasks' },
  { key: 'done', label: 'Done' },
];

export default function AudioUploader() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [currentStep, setCurrentStep] = useState<ProcessStep>('uploading');
  const [error, setError] = useState('');

  const handleFile = useCallback((f: File) => {
    const ext = f.name.split('.').pop()?.toLowerCase();
    const validFormats = ['mp3', 'wav', 'm4a', 'mp4'];
    
    if (!validFormats.includes(ext || '')) {
      setError('Unsupported format. Use MP3, WAV, M4A, or MP4.');
      return;
    }
    
    if (f.size > 100 * 1024 * 1024) {
      setError('File exceeds 100 MB limit.');
      return;
    }
    
    setError('');
    setFile(f);
    if (!title) setTitle(f.name.replace(/\.[^/.]+$/, ''));
  }, [title]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError('');
    setProgress(0);
    setCurrentStep('uploading');
    
    try {
      const result = await uploadAudio(file, title, (p) => {
        setProgress(p);
        if (p > 90) setCurrentStep('transcribing');
      });
      setCurrentStep('done');
      setTimeout(() => router.push(`/meetings/${result.id}`), 500);
    } catch (err: any) {
      setError(err.message || 'Upload failed.');
      setUploading(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Upload Dropzone */}
      <div
        className={`dropzone ${dragging ? 'dropzone-active' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".mp3,.wav,.m4a,.mp4"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center border border-border">
            {file ? (
              <FileAudio className="w-5 h-5 text-primary" />
            ) : (
              <Upload className="w-5 h-5 text-text-secondary" />
            )}
          </div>
          
          {file ? (
            <div className="text-center">
              <p className="text-text-primary font-medium">{file.name}</p>
              <p className="text-sm text-text-secondary mt-1">
                {(file.size / (1024 * 1024)).toFixed(1)} MB
              </p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-text-primary font-medium mb-1">
                Drag & drop or click to upload
              </p>
              <p className="text-sm text-text-secondary">
                Supported formats: MP3, WAV, M4A, MP4 • Maximum size: 100 MB
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Meeting Title Input */}
      {file && (
        <div className="animate-slide-up space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            Meeting Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Q3 Planning Meeting"
            className="input"
          />
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="badge-danger px-4 py-3 rounded-lg flex items-center gap-2 animate-slide-up">
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Processing Workflow */}
      {uploading ? (
        <div className="card p-6 space-y-4 animate-slide-up">
          <div className="space-y-3">
            {WORKFLOW_STEPS.map((step, index) => {
              const stepIndex = WORKFLOW_STEPS.findIndex((s) => s.key === currentStep);
              const isComplete = index < stepIndex;
              const isActive = index === stepIndex;
              const isPending = index > stepIndex;

              return (
                <div key={step.key} className="timeline-step">
                  <div
                    className={
                      isComplete
                        ? 'timeline-icon-complete'
                        : isActive
                        ? 'timeline-icon-active'
                        : 'timeline-icon-pending'
                    }
                  >
                    {isComplete ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${
                        isComplete || isActive ? 'text-text-primary' : 'text-text-secondary'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                  {isActive && (
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : (
        file && (
          <button
            onClick={handleUpload}
            disabled={!title.trim()}
            className="btn-primary w-full h-11 text-base"
          >
            Process Meeting
          </button>
        )
      )}

      {/* Recent Uploads Info */}
      {!file && !uploading && (
        <div className="text-center pt-4">
          <p className="text-sm text-text-secondary">
            View your{' '}
            <a href="/meetings" className="text-primary hover:underline">
              recent uploads
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
