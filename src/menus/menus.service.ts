import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/store.js';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService extends MemoryStore<Menu> {
  constructor() {
    super(menus, 'เมนู');
  }

  findAll(shop: string | undefined, maxPrice: number | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (m) => (!shop || m.shop === shop) && (maxPrice === undefined || m.price <= maxPrice),
    );
    return this.paginate(filtered, page, limit);
  }

  // ค้นจากชื่ออาหารและชื่อร้าน
  search(q: string) {
    const k = q.toLowerCase();
    return this.items.filter((m) => `${m.name} ${m.shop}`.toLowerCase().includes(k));
  }
}
