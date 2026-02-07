import { UserSchemaInterface } from '@Backoffice/user/domain/user-schema.interface';
import { EntitySchema } from 'typeorm';

/**
 * Schema de TypeORM para la entidad User
 * Define la estructura de la tabla en la base de datos PostgreSQL
 *
 * ⚠️ IMPORTANTE: Si un campo es `primary: true`, NO agregues `unique: true`.
 * Una PRIMARY KEY ya es única por definición y agregar ambas causará errores
 * de TypeORM al intentar crear restricciones duplicadas.
 */
export const UserSchema = new EntitySchema<UserSchemaInterface>({
  name: 'User',
  tableName: 'users',
  columns: {
    id: {
      type: 'uuid',
      primary: true
      // No usar generated: 'uuid' porque el ID viene del dominio (Uuid Value Object)
      // El dominio es responsable de generar el UUID
    },
    name: {
      type: 'varchar',
      length: 255,
      nullable: false
    },
    email: {
      type: 'varchar',
      length: 255,
      nullable: false,
      unique: true // El email debe ser único
    },
    createdAt: {
      type: 'timestamp with time zone',
      createDate: true,
      nullable: false
    },
    updatedAt: {
      type: 'timestamp with time zone',
      updateDate: true,
      nullable: false
    },
    deletedAt: {
      type: 'timestamp with time zone',
      nullable: true
    }
  },
  indices: [
    {
      name: 'IDX_USERS_DELETED_AT',
      columns: ['deletedAt']
      // Índice para mejorar consultas de soft delete
    }
  ]
});
