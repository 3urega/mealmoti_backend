/**
 * Comando para actualizar un usuario
 * Recibe solo primitivos según las reglas DDD del proyecto
 * El Handler será responsable de transformar estos primitivos a Value Objects
 */
export class UserPutCommand {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string
  ) {}
}
