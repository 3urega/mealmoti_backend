# Guía de Migraciones de Base de Datos

Este proyecto usa **TypeORM Migrations** para gestionar los cambios en el esquema de la base de datos.

## ¿Por qué migraciones?

- ✅ **Control de versiones**: Los cambios de esquema están en el código
- ✅ **Reproducibilidad**: Mismo esquema en todos los entornos
- ✅ **Rollback**: Puedes revertir cambios si algo sale mal
- ✅ **Producción segura**: No dependes de `synchronize: true` que puede ser peligroso

## Scripts Disponibles

### Crear una nueva migración

```bash
npm run migration:create src/database/migrations/NombreDescriptivo
```

Esto crea un archivo vacío donde puedes escribir tu migración.

### Generar migración automáticamente desde los schemas

```bash
npm run migration:generate src/database/migrations/NombreDescriptivo
```

TypeORM compara tus schemas con la base de datos y genera la migración necesaria.

### Ejecutar migraciones pendientes

```bash
npm run migration:run
```

Ejecuta todas las migraciones que aún no se han aplicado.

### Revertir la última migración

```bash
npm run migration:revert
```

Revierte la última migración ejecutada.

### Ver estado de las migraciones

```bash
npm run migration:show
```

Muestra qué migraciones están ejecutadas y cuáles están pendientes.

## Estructura de una Migración

```typescript
import { MigrationInterface, QueryRunner } from 'typeorm';

export class NombreMigracion1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Código para aplicar la migración
    await queryRunner.createTable(/* ... */);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Código para revertir la migración
    await queryRunner.dropTable(/* ... */);
  }
}
```

## Buenas Prácticas

1. **Nombres descriptivos**: Usa nombres que expliquen qué hace la migración
   - ✅ `CreateUsersTable`
   - ✅ `AddEmailIndexToUsers`
   - ❌ `Migration1`

2. **Siempre implementa `down()`**: Permite revertir cambios si es necesario

3. **Una migración, un cambio**: No mezcles múltiples cambios no relacionados

4. **Revisa antes de ejecutar**: Lee la migración generada antes de ejecutarla

5. **En producción**: Ejecuta migraciones manualmente, no automáticamente

## Flujo de Trabajo

1. **Desarrollo**: Modifica el schema en `*.schema.ts`
2. **Genera migración**: `npm run migration:generate src/database/migrations/NombreMigracion`
3. **Revisa**: Verifica que la migración generada sea correcta
4. **Ejecuta**: `npm run migration:run` en tu entorno local
5. **Commit**: Sube la migración al repositorio
6. **Producción**: Ejecuta `npm run migration:run` en producción

## Configuración

Las migraciones usan la configuración en `src/config/typeorm.config.ts` que lee las variables de entorno de `.env.development`.

## Troubleshooting

### Error: "No migrations found"
- Verifica que las migraciones estén en `src/database/migrations/`
- Verifica que los archivos terminen en `.ts` o `.js`

### Error: "Migration already executed"
- La migración ya está aplicada en la base de datos
- Usa `migration:show` para ver el estado

### Error: "Cannot find module"
- Ejecuta `npm install` para asegurar que todas las dependencias estén instaladas
- Verifica que `ts-node` y `tsconfig-paths` estén en `devDependencies`


