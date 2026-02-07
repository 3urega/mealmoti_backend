import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import * as path from 'path';

// Cargar variables de entorno
config({ path: '.env.development' });

/**
 * Configuración de TypeORM para migraciones
 * Este archivo se usa por la CLI de TypeORM para ejecutar migraciones
 *
 * IMPORTANTE: Las rutas deben ser relativas desde este archivo
 */
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  database: process.env.DATABASE_NAME || 'postgres',
  // Rutas relativas desde este archivo (src/config/)
  entities: [path.join(__dirname, '../**/*.schema{.ts,.js}')],
  migrations: [path.join(__dirname, '../../database/migrations/*{.ts,.js}')],
  synchronize: false, // NUNCA usar synchronize con migraciones
  logging: ['error', 'warn', 'migration']
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
