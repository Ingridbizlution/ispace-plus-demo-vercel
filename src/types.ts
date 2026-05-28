// ============================================
// 全域型別定義
// ============================================

export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  avatar: string;
  role: UserRole;
}

export type RoomStatus = 'available' | 'busy' | 'soon';

export interface Room {
  id: string;
  name: string;
  floor: string;
  capacity: number;
  amenities: string[];
  status: RoomStatus;
  current?: string;
  releaseIn?: number;
}

export type BookingStatus = 'in_progress' | 'soon' | 'upcoming' | 'finished';

export interface Booking {
  id: string;
  title: string;
  roomId: string;
  roomName: string;
  date: string;
  start: string;
  end: string;
  attendees: number;
  organizer: string;
  status: BookingStatus;
}

export interface TeamMember {
  id: string;
  name: string;
  dept: string;
  avatar: string;
}

export type TimelineSlotStatus =
  | 'available'
  | 'booked'
  | 'booked_cont'
  | 'recommended'
  | 'lunch'
  | 'off';

export interface TimelineSlot {
  time: string;
  status: TimelineSlotStatus;
  title?: string;
  duration?: string;
}

export interface NotificationSettings {
  line: boolean;
  email: boolean;
  calendar: boolean;
  reminder: boolean;
}

export interface ToastMessage {
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface ReportRankingRow {
  rank: number;
  name: string;
  bookings: number;
  utilization: number;
  avgDuration: string;
  ghostRate: number;
  suggestion: 'expand' | 'low' | null;
}

export interface ReportData {
  kpis: {
    totalBookings: number;
    avgUtilization: number;
    ghostMeetings: number;
    peakTime: string;
    peakUtilization: number;
  };
  ranking: ReportRankingRow[];
}
