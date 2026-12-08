export type Booking = {
  id: number; room: string; bookedBy: string;
  date: string; startHour: number; hours: number;
};

export const bookings: Booking[] = [
  { id: 1,  room: 'R301', bookedBy: 'สมชาย ใจดี',     date: '2026-03-02', startHour: 9,  hours: 2 },
  { id: 2,  room: 'R301', bookedBy: 'สมหญิง รักเรียน', date: '2026-03-02', startHour: 13, hours: 3 },
  { id: 3,  room: 'R302', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-03-03', startHour: 8,  hours: 1 },
  { id: 4,  room: 'R302', bookedBy: 'ปวีณา สุขเจริญ',  date: '2026-03-03', startHour: 10, hours: 4 },
  { id: 5,  room: 'R401', bookedBy: 'อนุชา พรหมมา',   date: '2026-03-04', startHour: 14, hours: 2 },
  { id: 6,  room: 'R401', bookedBy: 'สิรินทร์ ใจงาม',  date: '2026-03-04', startHour: 16, hours: 2 },
  { id: 7,  room: 'R402', bookedBy: 'สมชาย ใจดี',     date: '2026-03-05', startHour: 9,  hours: 3 },
  { id: 8,  room: 'R402', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-03-05', startHour: 13, hours: 1 },
  { id: 9,  room: 'R301', bookedBy: 'ปวีณา สุขเจริญ',  date: '2026-03-06', startHour: 11, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'อนุชา พรหมมา',   date: '2026-03-06', startHour: 15, hours: 4 },
];
