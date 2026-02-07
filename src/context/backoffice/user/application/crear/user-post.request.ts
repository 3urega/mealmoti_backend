/**
 * Request para crear un nuevo usuario
 * Contiene solo primitivos según las reglas DDD del proyecto
 * El Handler será responsable de transformar estos primitivos a Value Objects
 */
export interface UserPostRequest {
  id: string;
  name: string;
  email: string;
}


