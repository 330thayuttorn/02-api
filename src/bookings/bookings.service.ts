import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/store.js';
import { Booking, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService extends MemoryStore<Booking> {
  constructor() {
    super(bookings, 'การจอง');
  }

  findAll(room: string | undefined, date: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (b) => (!room || b.room === room) && (!date || b.date === date),
    );
    return this.paginate(filtered, page, limit);
  }

  // ค้นจากชื่อผู้จอง
  search(q: string) {
    const k = q.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }
}
