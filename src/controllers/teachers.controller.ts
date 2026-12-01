import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { TeachersCreateDto } from '../dto/teachers-create.dto';
import { TeachersUpdateDto } from '../dto/teachers-update.dto';
@n.Controller('teachers')
export class TeachersController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, undefined); return this.api.list('teachers', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, undefined); const row = await this.api.one('teachers', i); await this.api.access('teachers', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: TeachersCreateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('teachers', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: TeachersUpdateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('teachers', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['admin']); await this.api.remove('teachers', a, i); }
}
