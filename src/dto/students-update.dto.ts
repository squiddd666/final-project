import * as v from 'class-validator';
export class StudentsUpdateDto {
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsString()
    @v.Length(1, 50)
    firstName?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsString()
    @v.Length(1, 50)
    lastName?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsEmail()
    @v.MaxLength(100)
    email?: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsInt()
    @v.Min(1)
    @v.Max(4)
    yearLevel?: number;
}
