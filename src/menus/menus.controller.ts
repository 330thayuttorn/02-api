import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePaging } from '../common/paging.js';
import { toNumber } from '../common/validate.js';
import { Menu } from './menus.data.js';
import { MenusService } from './menus.service.js';
import { menuValidator as v } from './menus.validation.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let max: number | undefined;
    if (maxPrice !== undefined) {
      const n = toNumber(maxPrice);
      if (n === null || !Number.isInteger(n) || n < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
      max = n;
    }
    const p = parsePaging(page, limit);
    return this.service.findAll(shop, max, p.page, p.limit);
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
    return this.service.create(v.pick<Omit<Menu, 'id'>>(body));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const errors = v.validate(body, true);
    if (errors.length) throw new BadRequestException(errors.join(' / '));
    return this.service.update(id, v.pick<Partial<Omit<Menu, 'id'>>>(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
