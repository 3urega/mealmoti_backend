// TODO: Instalar @nestjs/swagger para habilitar documentación API
// import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsUUID } from 'class-validator';

export class UserPostDto {
  // @ApiProperty({
  //   description: 'ID del usuario (UUID)',
  //   example: 'ef8ac118-8d7f-49cc-abec-78e0d05af80a'
  // })
  @IsUUID('4')
  @IsNotEmpty()
  readonly id: string;

  // @ApiProperty({
  //   description: 'Nombre del usuario',
  //   example: 'The best user'
  // })
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  // @ApiProperty({
  //   description: 'Email del usuario',
  //   example: 'thebestuser@example.com'
  // })
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;
}
