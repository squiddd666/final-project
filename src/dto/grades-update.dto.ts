import * as v from 'class-validator';
export class GradesUpdateDto {
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    enrollmentId?: number;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsNumber({ maxDecimalPlaces: 2 })
    @v.Min(0)
    @v.Max(100)
    gradeValue?: number;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    dateRecorded?: string;
}
