import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ids } from '../common/resource-ids';
interface ListScope {
    role: string;
    studentId?: number;
    teacherId?: number;
    enrollmentId?: number;
}
/** Persistence boundary: HTTP controllers and services do not construct SQL queries. */
@Injectable()
export class ApiRepository {
    constructor(private readonly db: DataSource) { }
    private forTable(table: string) { return this.db.getRepository(table); }
    findOne(table: string, where: Record<string, unknown>) { return this.forTable(table).findOneBy(where); }
    findBy(table: string, where: Record<string, unknown>) { return this.forTable(table).findBy(where); }
    save(table: string, row: any) { return this.forTable(table).save(row); }
    remove(table: string, row: any) { return this.forTable(table).remove(row); }
    list(t: string, scope: ListScope, page: number, limit: number) {
        const b = this.forTable(t).createQueryBuilder('r');
        if (t === 'students' && scope.role === 'student')
            b.andWhere('r.studentId = :sid', { sid: scope.studentId });
        if (['attendances', 'grades'].includes(t)) {
            b.innerJoin('enrollments', 'e', 'e.enrollmentId = r.enrollmentId').innerJoin('courses', 'c', 'c.courseId = e.courseId');
            if (scope.role === 'teacher')
                b.andWhere('c.teacherId = :tid', { tid: scope.teacherId });
            if (scope.role === 'student')
                b.andWhere('e.studentId = :sid', { sid: scope.studentId });
            if (scope.enrollmentId !== undefined)
                b.andWhere('r.enrollmentId = :eid', { eid: scope.enrollmentId });
        }
        return b.orderBy('r.' + ids[t], 'ASC').skip((page - 1) * limit).take(limit).getMany();
    }
}
