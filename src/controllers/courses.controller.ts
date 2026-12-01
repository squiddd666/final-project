import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { CoursesCreateDto } from '../dto/courses-create.dto';
import { CoursesUpdateDto } from '../dto/courses-update.dto';
@n.Controller('courses')
export class CoursesController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, undefined); return this.api.list('courses', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, undefined); const row = await this.api.one('courses', i); await this.api.access('courses', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: CoursesCreateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('courses', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: CoursesUpdateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('courses', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['admin']); await this.api.remove('courses', a, i); }
}
