import { BadRequestException } from '@nestjs/common';

export const MAX_LIMIT = 50;

export function parsePaging(page: unknown, limit: unknown) {
  const p = typeof page === 'string' ? Number(page) : NaN;
  const l = typeof limit === 'string' ? Number(limit) : NaN;
  if (!Number.isInteger(p) || p < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  if (!Number.isInteger(l) || l < 1 || l > MAX_LIMIT) {
    throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
  }
  return { page: p, limit: l };
}
