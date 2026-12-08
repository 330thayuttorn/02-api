import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePaging } from '../common/paging.js';
import { isDate } from '../common/validate.js';
import { Booking } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import { bookingValidator as v, ROOMS } from './bookings.validation.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !ROOMS.includes(room)) {
      throw new BadRequestException(`room ต้องเป็น ${ROOMS.join(', ')}`);
    }
    if (date !== undefined && !isDate(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }
    const p = parsePaging(page, limit);
    return this.service.findAll(room, date, p.page, p.limit);
  }

  @Get('search') // ต้องอยู่ก่อน :id
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    return { data: this.service.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    const errors = v.validate(body, false);
    if (errors.length) throw new BadRequestException(errors.join(' / '));
    return this.service.create(v.pick<Omit<Booking, 'id'>>(body));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const errors = v.validate(body, true);
    if (errors.length) throw new BadRequestException(errors.join(' / '));
    return this.service.update(id, v.pick<Partial<Omit<Booking, 'id'>>>(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
