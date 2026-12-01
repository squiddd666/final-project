import * as v from 'class-validator';
import { Login } from './login.dto';
export class Account extends Login {
    @v.IsIn(['admin', 'student', 'teacher'])
    role!: string;
    @v.ValidateIf(o => o.studentId !== undefined || o.role === 'student')
    @v.IsInt()
    @v.Min(1)
    studentId?: number;
    @v.ValidateIf(o => o.teacherId !== undefined || o.role === 'teacher')
    @v.IsInt()
    @v.Min(1)
    teacherId?: number;
}
