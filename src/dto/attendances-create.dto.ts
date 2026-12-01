import * as v from 'class-validator';
export class AttendancesCreateDto {
    @v.IsInt()
    @v.Min(1)
    enrollmentId!: number;
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    attendanceDate!: string;
    @v.IsIn(['Present', 'Absent', 'Late'])
    status!: string;
}
