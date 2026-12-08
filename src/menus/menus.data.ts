export type Menu = {
  id: number; name: string; shop: string;
  category: string; price: number; spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1,  name: 'ข้าวกะเพราไก่ไข่ดาว', shop: 'ครัวป้านิด',  category: 'rice',    price: 50, spicyLevel: 3 },
  { id: 2,  name: 'ข้าวมันไก่',          shop: 'ไก่ลุงชัย',   category: 'rice',    price: 45, spicyLevel: 0 },
  { id: 3,  name: 'ก๋วยเตี๋ยวเรือ',       shop: 'เรือนครัว',   category: 'noodle',  price: 55, spicyLevel: 2 },
  { id: 4,  name: 'ผัดซีอิ๊วหมู',         shop: 'ครัวป้านิด',  category: 'noodle',  price: 50, spicyLevel: 0 },
  { id: 5,  name: 'ชาเย็น',              shop: 'เครื่องดื่มลุงแดง', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6,  name: 'กาแฟโบราณ',           shop: 'เครื่องดื่มลุงแดง', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 7,  name: 'บัวลอยไข่หวาน',        shop: 'หวานเย็นป้าแอ๊ด', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 8,  name: 'ข้าวเหนียวมะม่วง',     shop: 'หวานเย็นป้าแอ๊ด', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9,  name: 'ข้าวผัดพริกแกงหมู',    shop: 'เรือนครัว',   category: 'rice',    price: 55, spicyLevel: 5 },
  { id: 10, name: 'บะหมี่ต้มยำ',          shop: 'ไก่ลุงชัย',   category: 'noodle',  price: 60, spicyLevel: 4 },
];
