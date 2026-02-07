// TODO: Instalar @nestjs/swagger para habilitar documentación API
// import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class UserPutDto {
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
