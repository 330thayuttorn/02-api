// ตัวช่วยตรวจข้อมูล (ใบงานที่ 2 ยังไม่ใช้ ValidationPipe จึงตรวจเอง)
export type Rules = Record<string, [(v: unknown) => boolean, string]>;

export const isInt = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;

export const isStr = (v: unknown, min: number, max: number) =>
  typeof v === 'string' && v.trim().length >= min && v.length <= max;

export const oneOf = (list: readonly string[]) => (v: unknown) =>
  typeof v === 'string' && list.includes(v);

// YYYY-MM-DD และต้องเป็นวันที่ที่มีอยู่จริง (2026-02-31 ไม่ผ่าน)
export function isDate(v: unknown): boolean {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

// แปลงค่าจาก Query String เป็นตัวเลข คืน null ถ้าแปลงไม่ได้
export function toNumber(v: unknown): number | null {
  if (typeof v !== 'string' || v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function makeValidator(rules: Rules) {
  const keys = Object.keys(rules);
  return {
    // partial = true สำหรับ PATCH (ส่งเฉพาะบางเขตข้อมูลได้)
    validate(body: unknown, partial: boolean): string[] {
      const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
      const errors: string[] = [];
      for (const k of keys) {
        if (b[k] === undefined) {
          if (!partial) errors.push(`${k} จำเป็นต้องระบุ`);
        } else if (!rules[k][0](b[k])) {
          errors.push(rules[k][1]);
        }
      }
      if (partial && !keys.some((k) => b[k] !== undefined)) {
        errors.push('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่แก้ไขได้');
      }
      return errors;
    },
    // เลือกเฉพาะเขตข้อมูลที่อนุญาต กัน id หรือเขตข้อมูลแปลกปลอม (mass assignment)
    pick<T = Record<string, unknown>>(body: unknown): T {
      const b = (body ?? {}) as Record<string, unknown>;
      const out: Record<string, unknown> = {};
      for (const k of keys) if (b[k] !== undefined) out[k] = b[k];
      return out as T;
    },
  };
}
