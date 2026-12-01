import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { EnrollmentsCreateDto } from '../dto/enrollments-create.dto';
import { EnrollmentsUpdateDto } from '../dto/enrollments-update.dto';
@n.Controller('enrollments')
export class EnrollmentsController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, undefined); return this.api.list('enrollments', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, undefined); const row = await this.api.one('enrollments', i); await this.api.access('enrollments', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: EnrollmentsCreateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('enrollments', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: EnrollmentsUpdateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('enrollments', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['admin']); await this.api.remove('enrollments', a, i); }
}
