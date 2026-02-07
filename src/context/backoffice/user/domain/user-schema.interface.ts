/**
 * Interfaz que define la estructura de datos para persistencia del agregado User
 * Esta interfaz representa cómo se almacenan los datos en la base de datos
 * Se usa en el schema de TypeORM para mapear la entidad a la tabla
 */
export interface UserSchemaInterface {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

