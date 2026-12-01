import * as v from 'class-validator';
export class CoursesCreateDto {
    @v.IsString()
    @v.Length(1, 100)
    courseName!: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsString()
    @v.MaxLength(255)
    description?: string;
    @v.IsInt()
    @v.Min(1)
    teacherId!: number;
}
