import { NotFoundException } from '@nestjs/common';

// คลังข้อมูลในหน่วยความจำ ใช้ร่วมกันทุกทรัพยากร (ข้อมูลกลับเป็นชุดเดิมเมื่อสั่งทำงานใหม่)
export abstract class MemoryStore<T extends { id: number }> {
  protected items: T[];
  protected nextId: number;

  constructor(seed: T[], private readonly label: string) {
    this.items = seed.map((x) => ({ ...x }));
    this.nextId = Math.max(...seed.map((s) => s.id)) + 1;
  }

  protected paginate(list: T[], page: number, limit: number) {
    const start = (page - 1) * limit;
    return {
      data: list.slice(start, start + limit),
      meta: { page, limit, total: list.length, totalPages: Math.ceil(list.length / limit) },
    };
  }

  findOne(id: number): T {
    const item = this.items.find((x) => x.id === id);
    if (!item) throw new NotFoundException(`ไม่พบ${this.label}รหัส ${id}`);
    return item;
  }

  create(input: Omit<T, 'id'>): T {
    const item = { id: this.nextId++, ...input } as T;
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<T, 'id'>>): T {
    return Object.assign(this.findOne(id), changes);
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
