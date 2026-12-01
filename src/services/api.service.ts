import * as n from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { ApiRepository } from '../repositories/api.repository';
import { ids } from '../common/resource-ids';
import { Identity } from '../common/identity';
import { hash } from '../common/password';
import { secret } from '../config/jwt.config';
import { Login } from '../dto/login.dto';
import { Account } from '../dto/account.dto';
const jwt = new JwtService();
@n.Injectable()
export class ApiService {
    constructor(private readonly repository: ApiRepository) { }
    async one(t: string, id: number) { const row = await this.repository.findOne(t, { [ids[t]]: id }); if (!row)
        throw new n.NotFoundException(t + ' record not found'); return row; }
    async identity(r: any, roles?: string[]): Promise<Identity> {
        const token = /^Bearer (\S+)$/i.exec(r.headers.authorization ?? '')?.[1];
        if (!token)
            throw new n.UnauthorizedException('Login required');
        let payload: any;
        try {
            payload = await jwt.verifyAsync(token, { secret: secret(), algorithms: ['HS256'] });
        }
        catch {
            throw new n.UnauthorizedException('Invalid or expired token');
        }
        const a = await this.repository.findOne('accounts', { id: payload.sub });
        if (!a)
            throw new n.UnauthorizedException();
        if (roles && !roles.includes(a.role))
            throw new n.ForbiddenException();
        return { id: a.id, role: a.role, studentId: a.studentId, teacherId: a.teacherId };
    }
    async account(d: Account) {
        if (d.password.length < 12 || new Set(d.password).size < 6)
            throw new n.BadRequestException('Use at least 12 characters with variety');
        if ((d.role === 'student') !== Boolean(d.studentId) || (d.role === 'teacher') !== Boolean(d.teacherId))
            throw new n.BadRequestException('Profile must match account role');
        if (d.studentId)
            await this.one('students', d.studentId);
        if (d.teacherId)
            await this.one('teachers', d.teacherId);
        const salt = randomBytes(16);
        const { password, ...fields } = d;
        const a = await this.repository.save('accounts', { ...fields, passwordHash: salt.toString('hex') + ':' + (await hash(password, salt)).toString('hex') });
        return { id: a.id, email: a.email, role: a.role };
    }
    async login(d: Login) {
        const a = await this.repository.findOne('accounts', { email: d.email });
        const [salt, key] = a?.passwordHash.split(':') ?? ['00000000000000000000000000000000', '00'.repeat(32)];
        const k = await hash(d.password, Buffer.from(salt, 'hex'));
        if (!timingSafeEqual(k, Buffer.from(key, 'hex')) || !a)
            throw new n.UnauthorizedException('Invalid credentials');
        return { accessToken: await jwt.signAsync({ sub: a.id }, { secret: secret(), expiresIn: '15m', algorithm: 'HS256' }), tokenType: 'Bearer' };
    }
    async access(t: string, a: Identity, row: any) {
        if (t === 'students' && a.role === 'student' && row.studentId !== a.studentId)
            throw new n.ForbiddenException();
        if (t === 'enrollments' && a.role === 'student' && row.studentId !== a.studentId)
            throw new n.ForbiddenException();
        if (['attendances', 'grades'].includes(t)) {
            const enrollment = await this.one('enrollments', row.enrollmentId);
            const course = await this.one('courses', enrollment.courseId);
            if (a.role === 'teacher' && course.teacherId !== a.teacherId)
                throw new n.ForbiddenException();
            if (a.role === 'student' && enrollment.studentId !== a.studentId)
                throw new n.ForbiddenException();
            return enrollment;
        }
    }
    async list(t: string, a: Identity, q: any) {
        const positive = (x: any, d: number) => { if (x === undefined)
            return d; if (typeof x !== 'string' || !/^\d+$/.test(x) || !Number.isSafeInteger(+x) || +x < 1)
            throw new n.BadRequestException('Invalid query integer'); return +x; };
        const page = positive(q.page, 1), limit = Math.min(positive(q.limit, 20), 100);
        if (page > 1000000)
            throw new n.BadRequestException('Page too large');
        return { data: await this.repository.list(t, { role: a.role, studentId: a.studentId, teacherId: a.teacherId, enrollmentId: !['attendances', 'grades'].includes(t) || q.enrollmentId === undefined ? undefined : positive(q.enrollmentId, 1) }, page, limit), page };
    }
    async save(t: string, a: Identity, d: any, id?: number, replace = false) {
        const old = id === undefined ? {} : await this.one(t, id);
        if (id !== undefined)
            await this.access(t, a, old);
        const row = { ...old, ...d };
        if (replace && t === 'courses' && d.description === undefined)
            row.description = null;
        if (t === 'courses')
            await this.one('teachers', row.teacherId);
        if (t === 'enrollments') {
            await this.one('students', row.studentId);
            await this.one('courses', row.courseId);
        }
        const e = await this.access(t, a, row);
        if (e && e.status !== 'Active')
            throw new n.BadRequestException('Enrollment must be active');
        if (t === 'grades' && id === undefined)
            row.teacherId = a.teacherId;
        return this.repository.save(t, row);
    }
    async remove(t: string, a: Identity, id: number) { const row = await this.one(t, id); await this.access(t, a, row); await this.repository.remove(t, row); }
    async enrollments(studentId: number) {
        return { data: await this.repository.findBy('enrollments', { studentId }) };
    }
    async report(studentId: number) {
        const enrollments = await this.repository.findBy('enrollments', { studentId });
        return { data: await Promise.all(enrollments.map(async (enrollment) => ({
                enrollment,
                attendance: await this.repository.findBy('attendances', { enrollmentId: enrollment.enrollmentId }),
                grades: await this.repository.findBy('grades', { enrollmentId: enrollment.enrollmentId })
            }))) };
    }
}
