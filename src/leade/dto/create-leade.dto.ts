import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateLeadeDto {
  @IsString()
  fullName: string;

  @IsString()
  dec: string;

  @IsEmail()
  @IsString()
  email: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsString()
  imageId?: string;

  code?: string;
}

export class VerifyMailDto {
  email: string;
  fullName: string;
  code: string;
}
