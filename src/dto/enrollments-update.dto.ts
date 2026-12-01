import * as v from 'class-validator';
export class EnrollmentsUpdateDto {
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    studentId?: number;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    courseId?: number;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    dateEnrolled?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsIn(['Active', 'Dropped'])
    status?: string;
}
