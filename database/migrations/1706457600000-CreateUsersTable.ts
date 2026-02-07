import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

/**
 * Migración inicial para crear la tabla users
 * 
 * Esta migración crea la tabla users con todas sus columnas e índices
 * según el schema definido en UserSchema
 */
export class CreateUsersTable1706457600000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Detectar el tipo de base de datos para usar tipos compatibles
    const dbType = queryRunner.connection.options.type;
    const isSQLite = dbType === 'sqlite';
    
    // Tipos compatibles con PostgreSQL y SQLite
    const idType = isSQLite ? 'text' : 'uuid';
    const timestampType = isSQLite ? 'datetime' : 'timestamp with time zone';
    const varcharType = 'varchar';
    
    // Crear la tabla users
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: idType,
            isPrimary: true,
            // No usar generated porque el ID viene del dominio (Uuid Value Object)
            // En SQLite se almacena como TEXT, en PostgreSQL como UUID
          },
          {
            name: 'name',
            type: varcharType,
            length: '255',
            isNullable: false,
            // SQLite ignora el length pero no falla
          },
          {
            name: 'email',
            type: varcharType,
            length: '255',
            isNullable: false,
            isUnique: true,
          },
          {
            name: 'createdAt',
            type: timestampType,
            isNullable: false,
            default: isSQLite ? "datetime('now')" : 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: timestampType,
            isNullable: false,
            default: isSQLite ? "datetime('now')" : 'CURRENT_TIMESTAMP',
          },
          {
            name: 'deletedAt',
            type: timestampType,
            isNullable: true,
          },
        ],
      }),
      true // Si la tabla ya existe, no fallar
    );

    // Crear índice para deletedAt (útil para consultas de soft delete)
    await queryRunner.createIndex(
      'users',
      new TableIndex({
        name: 'IDX_USERS_DELETED_AT',
        columnNames: ['deletedAt'],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Eliminar índice
    await queryRunner.dropIndex('users', 'IDX_USERS_DELETED_AT');
    
    // Eliminar tabla
    await queryRunner.dropTable('users');
  }
}

