import * as v from 'class-validator';
export class GradesCreateDto {
    @v.IsInt()
    @v.Min(1)
    enrollmentId!: number;
    @v.IsNumber({ maxDecimalPlaces: 2 })
    @v.Min(0)
    @v.Max(100)
    gradeValue!: number;
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    dateRecorded!: string;
}
