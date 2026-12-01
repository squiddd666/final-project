import * as v from 'class-validator';
export class TeachersUpdateDto {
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
}
