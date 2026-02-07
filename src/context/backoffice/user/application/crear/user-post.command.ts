import { UserPostRequest } from './user-post.request';

/**
 * Comando para crear un nuevo usuario
 * Recibe solo primitivos según las reglas DDD del proyecto
 * El Handler será responsable de transformar estos primitivos a Value Objects
 */
export class UserPostCommand {
  constructor(
    public readonly request: UserPostRequest
  ) {}
}
