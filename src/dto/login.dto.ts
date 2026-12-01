import * as v from 'class-validator';
export class Login {
    @v.IsEmail()
    email!: string;
    @v.IsString()
    @v.Length(1, 128)
    password!: string;
}
