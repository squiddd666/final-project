import * as v from 'class-validator';
export class TeachersCreateDto {
    @v.IsString()
    @v.Length(1, 50)
    firstName!: string;
    @v.IsString()
    @v.Length(1, 50)
    lastName!: string;
    @v.IsEmail()
    @v.MaxLength(100)
    email!: string;
}
