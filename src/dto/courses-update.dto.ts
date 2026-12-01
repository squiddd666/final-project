import * as v from 'class-validator';
export class CoursesUpdateDto {
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsString()
    @v.Length(1, 100)
    courseName?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsString()
    @v.MaxLength(255)
    description?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    teacherId?: number;
}
