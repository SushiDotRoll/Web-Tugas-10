import {
  IsString,
  IsNotEmpty,
  IsEmail,
} from 'class-validator';

// Validasi tambah mahasiswa
export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  major: string;
}