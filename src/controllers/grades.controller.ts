import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { GradesCreateDto } from '../dto/grades-create.dto';
import { GradesUpdateDto } from '../dto/grades-update.dto';
@n.Controller('grades')
export class GradesController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, ['teacher', 'admin']); return this.api.list('grades', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['teacher', 'admin']); const row = await this.api.one('grades', i); await this.api.access('grades', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: GradesCreateDto) { const a = await this.api.identity(r, ['teacher']); return this.api.save('grades', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: GradesUpdateDto) { const a = await this.api.identity(r, ['teacher']); return this.api.save('grades', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['teacher']); await this.api.remove('grades', a, i); }
}
