import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/store.js';
import { Equipment, equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService extends MemoryStore<Equipment> {
  constructor() {
    super(equipments, 'อุปกรณ์');
  }

  findAll(type: string | undefined, status: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (e) => (!type || e.type === type) && (!status || e.status === status),
    );
    return this.paginate(filtered, page, limit);
  }

  search(q: string) {
    const k = q.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }
}
