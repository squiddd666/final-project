import * as v from 'class-validator';
export class StudentsCreateDto {
    @v.IsString()
    @v.Length(1, 50)
    firstName!: string;
    @v.IsString()
    @v.Length(1, 50)
    lastName!: string;
    @v.IsEmail()
    @v.MaxLength(100)
    email!: string;
    @v.IsInt()
    @v.Min(1)
    @v.Max(4)
    yearLevel!: number;
}
