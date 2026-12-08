import { isInt, isStr, makeValidator, oneOf } from '../common/validate.js';

export const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
export const STATUSES = ['available', 'borrowed', 'repair'];

export const equipmentValidator = makeValidator({
  name: [(v) => isStr(v, 1, 120), 'name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ'],
  type: [oneOf(TYPES), `type ต้องเป็น ${TYPES.join(', ')}`],
  status: [oneOf(STATUSES), `status ต้องเป็น ${STATUSES.join(', ')}`],
  pricePerDay: [(v) => isInt(v, 0, 5000), 'pricePerDay ต้องเป็นจำนวนเต็ม 0 ถึง 5000'],
  year: [(v) => isInt(v, 2550, 2569), 'year ต้องเป็นจำนวนเต็ม 2550 ถึง 2569'],
});
