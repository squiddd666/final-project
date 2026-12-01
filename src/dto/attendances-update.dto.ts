import * as v from 'class-validator';
export class AttendancesUpdateDto {
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    enrollmentId?: number;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    attendanceDate?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsIn(['Present', 'Absent', 'Late'])
    status?: string;
}
