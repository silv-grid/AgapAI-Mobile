export type DashboardHighlight = {
  session_id: string;
  device_id: string;
  updated_at: string;
  summary: string;
};

export type DashboardTrend = {
  date: string;
  avg_breathing_rate: number | null;
  avg_snore_level: number | null;
};

export type DashboardResponse = {
  total_sessions: number;
  average_breathing_rate: number | null;
  average_snore_level: number | null;
  latest_highlights: DashboardHighlight[];
  trends: DashboardTrend[];
};
