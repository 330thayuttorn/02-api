export type Equipment = {
  id: number; name: string; type: string;
  status: string; pricePerDay: number; year: number;
};

export const equipments: Equipment[] = [
  { id: 1,  name: 'กล้อง Canon R50',        type: 'camera',    status: 'available', pricePerDay: 300, year: 2565 },
  { id: 2,  name: 'โน้ตบุ๊ก Dell XPS',       type: 'laptop',    status: 'borrowed',  pricePerDay: 250, year: 2566 },
  { id: 3,  name: 'เซนเซอร์อุณหภูมิ DHT22',  type: 'sensor',    status: 'available', pricePerDay: 20,  year: 2564 },
  { id: 4,  name: 'โปรเจกเตอร์ Epson',       type: 'projector', status: 'repair',    pricePerDay: 400, year: 2562 },
  { id: 5,  name: 'กล้อง Sony A7',           type: 'camera',    status: 'borrowed',  pricePerDay: 500, year: 2567 },
  { id: 6,  name: 'โน้ตบุ๊ก MacBook Air',    type: 'laptop',    status: 'available', pricePerDay: 350, year: 2567 },
  { id: 7,  name: 'เซนเซอร์ความชื้นดิน',      type: 'sensor',    status: 'repair',    pricePerDay: 15,  year: 2563 },
  { id: 8,  name: 'โปรเจกเตอร์ BenQ',        type: 'projector', status: 'available', pricePerDay: 380, year: 2566 },
  { id: 9,  name: 'โน้ตบุ๊ก Lenovo',         type: 'laptop',    status: 'available', pricePerDay: 200, year: 2565 },
  { id: 10, name: 'กล้อง GoPro 12',          type: 'camera',    status: 'available', pricePerDay: 150, year: 2568 },
];
