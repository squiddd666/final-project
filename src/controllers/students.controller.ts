import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { StudentsCreateDto } from '../dto/students-create.dto';
import { StudentsUpdateDto } from '../dto/students-update.dto';
@n.Controller('students')
export class StudentsController {
    constructor(private api: ApiService) { }
    @n.Get('')
    @n.HttpCode(200)
    async list(
    @n.Req()
    r: any, 
    @n.Query()
    q: any) { const a = await this.api.identity(r, undefined); return this.api.list('students', a, q); }
    @n.Get(':id')
    @n.HttpCode(200)
    async read(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, undefined); const row = await this.api.one('students', i); await this.api.access('students', a, row); return row; }
    @n.Post('')
    @n.HttpCode(201)
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: StudentsCreateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('students', a, d); }
    @n.Patch(':id')
    @n.HttpCode(200)
    async update(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: StudentsUpdateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('students', a, d, i); }
    @n.Delete(':id')
    @n.HttpCode(204)
    async delete(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['admin']); await this.api.remove('students', a, i); }
    @n.Put(':id')
    @n.HttpCode(200)
    async replace(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number, 
    @n.Body()
    d: StudentsCreateDto) { const a = await this.api.identity(r, ['admin']); return this.api.save('students', a, d, i, true); }
    @n.Get(':id/enrollments')
    async enrollments(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r); await this.api.access('students', a, await this.api.one('students', i)); return this.api.enrollments(i); }
    @n.Get(':id/report')
    async report(
    @n.Req()
    r: any, 
    @n.Param('id', n.ParseIntPipe)
    i: number) { const a = await this.api.identity(r, ['student', 'admin']); await this.api.access('students', a, await this.api.one('students', i)); return this.api.report(i); }
}
