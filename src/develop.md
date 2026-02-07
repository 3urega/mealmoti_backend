# Documentación Técnica para Desarrolladores

Este documento está diseñado para proporcionar información técnica detallada a los desarrolladores que trabajan en el proyecto. Aquí encontrarás explicaciones sobre la arquitectura, configuraciones y características técnicas importantes del sistema.

## Configuración de Bases de Datos

### Configuración Multi-Database

El sistema implementa una arquitectura flexible que permite la configuración de múltiples bases de datos en función del entorno de ejecución. Esta característica es especialmente útil para:

- Separar entornos de desarrollo, pruebas y producción
- Mantener diferentes bases de datos para diferentes propósitos
- Facilitar la migración entre entornos

### Estructura de Configuración

La configuración se maneja en el archivo `app.module.ts` mediante un sistema de configuración basado en el entorno:

```typescript
let databaseConfig: Partial<TypeOrmModuleOptions>[]; 

switch (process.env.NODE_ENV) {
  case 'dev':
  case 'test':
  case 'development':
    databaseConfig = [{
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      synchronize: true,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      logging: ['query', 'error', 'schema', 'warn', 'info', 'log', 'migration']
    }];
    break;
  default:
    databaseConfig = [{
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      synchronize: false,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      logging: ['error']
    }];
    break;
}
```

### Cómo Configurar Múltiples Bases de Datos

Para configurar múltiples bases de datos, simplemente agrega más configuraciones al array `databaseConfig`. Por ejemplo:

```typescript
databaseConfig = [
  {
    name: 'default',
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    database: process.env.DB_DATABASE,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    autoLoadEntities: true,
    logging: ['query', 'error']
  },
  {
    name: 'secondary',
    type: 'postgres',
    host: process.env.DB_SECONDARY_HOST,
    port: parseInt(process.env.DB_SECONDARY_PORT),
    database: process.env.DB_SECONDARY_DATABASE,
    username: process.env.DB_SECONDARY_USERNAME,
    password: process.env.DB_SECONDARY_PASSWORD,
    autoLoadEntities: true,
    logging: ['error']
  }
];
```

### Carga Asíncrona de Configuraciones

El sistema utiliza `TypeOrmModule.forRootAsync` para cargar las configuraciones de manera asíncrona:

```typescript
const databaseModules = databaseConfig.map((config) =>
  TypeOrmModule.forRootAsync({
    useFactory: () => {return {...config}},
  })
);
```

### Uso en Módulos

Para utilizar una base de datos específica en un módulo, especifica el nombre de la conexión:

```typescript
@Module({
  imports: [
    TypeOrmModule.forFeature([TuEntidad], 'nombre_conexion')
  ]
})
```

### Variables de Entorno

La configuración del entorno se controla mediante la variable `NODE_ENV`:

- `development`, `dev`, `test`: Configuración de desarrollo
- Otros valores: Configuración de producción

### Consideraciones de Seguridad

- Las credenciales de base de datos deben manejarse a través de variables de entorno
- La sincronización automática (`synchronize: true`) debe estar desactivada en producción
- El logging de consultas SQL debe estar desactivado en producción

### Mejores Prácticas

1. Mantener las configuraciones de desarrollo y producción separadas
2. Usar nombres descriptivos para las conexiones múltiples
3. Documentar cualquier cambio en la configuración de bases de datos
4. Revisar regularmente las configuraciones de seguridad 