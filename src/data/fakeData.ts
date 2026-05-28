import type {
  User,
  Room,
  Booking,
  TeamMember,
  TimelineSlot,
  ReportData,
} from '../types';

// ============================================
// 假資料
// ============================================

export const FAKE_USER: User = {
  id: 'u_001',
  name: '王小明',
  email: 'ming@mitac.com.tw',
  department: '研發部',
  avatar: '王',
  role: 'admin', // demo 中讓使用者同時是員工 + 管理員
};

export const FAKE_ROOMS: Room[] = [
  {
    id: 'r1',
    name: '2F 小會議室 A',
    floor: '2F',
    capacity: 4,
    amenities: ['投影機', '視訊'],
    status: 'available',
  },
  {
    id: 'r2',
    name: '3F 大會議室',
    floor: '3F',
    capacity: 12,
    amenities: ['投影機', '視訊', '麥克風'],
    status: 'busy',
    current: 'ABC 公司會議 (14:00-15:30)',
  },
  {
    id: 'r3',
    name: '4F 小討論室',
    floor: '4F',
    capacity: 6,
    amenities: ['白板'],
    status: 'soon',
    releaseIn: 10,
  },
  {
    id: 'r4',
    name: '2F 會議室 B',
    floor: '2F',
    capacity: 8,
    amenities: ['投影機', '白板'],
    status: 'available',
  },
  {
    id: 'r5',
    name: '5F 訓練教室',
    floor: '5F',
    capacity: 30,
    amenities: ['投影機', '音響'],
    status: 'available',
  },
  {
    id: 'r6',
    name: '4F 視訊會議室',
    floor: '4F',
    capacity: 10,
    amenities: ['視訊', '投影機'],
    status: 'available',
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    title: '產品週會',
    roomId: 'r1',
    roomName: '2F 小會議室 A',
    date: '2026-06-15',
    start: '10:00',
    end: '11:00',
    attendees: 8,
    organizer: '我',
    status: 'in_progress',
  },
  {
    id: 'b2',
    title: '與 ABC 公司會議',
    roomId: 'r2',
    roomName: '3F 大會議室',
    date: '2026-06-15',
    start: '14:00',
    end: '15:30',
    attendees: 12,
    organizer: '我',
    status: 'soon',
  },
  {
    id: 'b3',
    title: '1-on-1 with Mary',
    roomId: 'r3',
    roomName: '4F 小討論室',
    date: '2026-06-15',
    start: '16:30',
    end: '17:00',
    attendees: 2,
    organizer: '我',
    status: 'upcoming',
  },
  {
    id: 'b4',
    title: '產品策略討論',
    roomId: 'r4',
    roomName: '2F 會議室 B',
    date: '2026-06-16',
    start: '14:00',
    end: '15:00',
    attendees: 5,
    organizer: '我',
    status: 'upcoming',
  },
  {
    id: 'b5',
    title: '月度檢討會議',
    roomId: 'r5',
    roomName: '5F 訓練教室',
    date: '2026-06-20',
    start: '14:00',
    end: '16:00',
    attendees: 25,
    organizer: '張經理',
    status: 'upcoming',
  },
];

export const FAKE_TEAM: TeamMember[] = [
  { id: 'u2', name: 'Mary Lin', dept: '產品部', avatar: 'M' },
  { id: 'u3', name: '張經理', dept: '研發部', avatar: '張' },
  { id: 'u4', name: 'John Wu', dept: '業務部', avatar: 'J' },
  { id: 'u5', name: '李小華', dept: '設計部', avatar: '李' },
];

export const TIMELINE_SLOTS: TimelineSlot[] = [
  { time: '09:00', status: 'available' },
  { time: '10:00', status: 'booked', title: '產品週會 (小明)', duration: '10:00~11:00' },
  { time: '11:00', status: 'available' },
  { time: '12:00', status: 'lunch' },
  { time: '13:00', status: 'available' },
  { time: '14:00', status: 'booked', title: 'ABC 公司會議 (小明)', duration: '14:00~15:30' },
  { time: '15:00', status: 'booked_cont' },
  { time: '16:00', status: 'recommended' },
  { time: '17:00', status: 'available' },
  { time: '18:00', status: 'off' },
];

export const REPORT_DATA: ReportData = {
  kpis: {
    totalBookings: 234,
    avgUtilization: 68,
    ghostMeetings: 5.2,
    peakTime: '14:00-15:00',
    peakUtilization: 92,
  },
  ranking: [
    { rank: 1, name: '3F 大會議室', bookings: 62, utilization: 92, avgDuration: '1.5 hr', ghostRate: 2, suggestion: 'expand' },
    { rank: 2, name: '2F 小會議室 A', bookings: 54, utilization: 85, avgDuration: '0.8 hr', ghostRate: 4, suggestion: null },
    { rank: 3, name: '4F 視訊會議室', bookings: 48, utilization: 72, avgDuration: '1.2 hr', ghostRate: 6, suggestion: null },
    { rank: 4, name: '2F 會議室 B', bookings: 32, utilization: 55, avgDuration: '0.9 hr', ghostRate: 8, suggestion: null },
    { rank: 5, name: '5F 訓練教室', bookings: 8, utilization: 12, avgDuration: '2.0 hr', ghostRate: 15, suggestion: 'low' },
  ],
};
