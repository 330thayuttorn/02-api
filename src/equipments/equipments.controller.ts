import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePaging } from '../common/paging.js';
import { Equipment } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';
import { equipmentValidator as v, STATUSES, TYPES } from './equipments.validation.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined && !TYPES.includes(type)) {
      throw new BadRequestException(`type ต้องเป็น ${TYPES.join(', ')}`);
    }
    if (status !== undefined && !STATUSES.includes(status)) {
      throw new BadRequestException(`status ต้องเป็น ${STATUSES.join(', ')}`);
    }
    const p = parsePaging(page, limit);
    return this.service.findAll(type, status, p.page, p.limit);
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

  @Post() // Nest คืน 201 ให้เอง
  create(@Body() body: unknown) {
    const errors = v.validate(body, false);
    if (errors.length) throw new BadRequestException(errors.join(' / '));
    return this.service.create(v.pick<Omit<Equipment, 'id'>>(body));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const errors = v.validate(body, true);
    if (errors.length) throw new BadRequestException(errors.join(' / '));
    return this.service.update(id, v.pick<Partial<Omit<Equipment, 'id'>>>(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
