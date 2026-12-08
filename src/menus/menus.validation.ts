import { isInt, isStr, makeValidator, oneOf } from '../common/validate.js';

export const CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'];

export const menuValidator = makeValidator({
  name: [(v) => isStr(v, 1, 120), 'name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ'],
  shop: [(v) => isStr(v, 1, 60), 'shop ต้องเป็นข้อความยาว 1 ถึง 60 อักขระ'],
  category: [oneOf(CATEGORIES), `category ต้องเป็น ${CATEGORIES.join(', ')}`],
  price: [(v) => isInt(v, 10, 500), 'price ต้องเป็นจำนวนเต็ม 10 ถึง 500'],
  spicyLevel: [(v) => isInt(v, 0, 5), 'spicyLevel ต้องเป็นจำนวนเต็ม 0 ถึง 5'],
});
