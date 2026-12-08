import { isDate, isInt, isStr, makeValidator, oneOf } from '../common/validate.js';

export const ROOMS = ['R301', 'R302', 'R401', 'R402'];

export const bookingValidator = makeValidator({
  room: [oneOf(ROOMS), `room ต้องเป็น ${ROOMS.join(', ')}`],
  bookedBy: [(v) => isStr(v, 1, 80), 'bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ'],
  date: [isDate, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง'],
  startHour: [(v) => isInt(v, 8, 18), 'startHour ต้องเป็นจำนวนเต็ม 8 ถึง 18'],
  hours: [(v) => isInt(v, 1, 4), 'hours ต้องเป็นจำนวนเต็ม 1 ถึง 4'],
});
