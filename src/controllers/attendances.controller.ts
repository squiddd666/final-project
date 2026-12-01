import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { AttendancesCreateDto } from '../dto/attendances-create.dto';
import { AttendancesUpdateDto } from '../dto/attendances-update.dto';
@n.Controller('attendances')
export class AttendancesController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, ['teacher', 'admin']); return this.api.list('attendances', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['teacher', 'admin']); const row = await this.api.one('attendances', i); await this.api.access('attendances', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: AttendancesCreateDto) { const a = await this.api.identity(r, ['teacher']); return this.api.save('attendances', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: AttendancesUpdateDto) { const a = await this.api.identity(r, ['teacher']); return this.api.save('attendances', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['teacher']); await this.api.remove('attendances', a, i); }
}
