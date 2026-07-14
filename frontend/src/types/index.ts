export interface Meeting {
  id: string;
  title: string;
  filename: string;
  status: 'uploading' | 'transcribing' | 'summarizing' | 'done' | 'error';
  created_at: string;
  updated_at: string;
  transcript?: string | null;
  summary_overview?: string | null;
  summary_decisions?: string | null;
  error_message?: string | null;
}

export interface MeetingListResponse {
  meetings: Meeting[];
  total: number;
}

export interface ActionItem {
  id: string;
  task: string;
  owner: string | null;
  deadline: string | null;
  status: string;
}

export interface ActionItemListResponse {
  actions: ActionItem[];
}

export interface SummaryResponse {
  overview: string | null;
  decisions: string[] | null;
  action_items: ActionItem[];
}

export interface UploadResponse {
  id: string;
  title: string;
  status: string;
  created_at: string;
}
