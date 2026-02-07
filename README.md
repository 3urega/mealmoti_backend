# NestJS Framework DDD para Eurega

<p align="center">
  <a href="https://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
  <span style="font-size: 2em; margin: 0 20px;">+</span>
  <img src="assets/eurega-logo.webp" width="120" alt="Eurega Logo" />
</p>

<p align="center">
  <a href="https://nestjs.com" target="_blank">
    <img src="https://img.shields.io/badge/NestJS-ED2024?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  </a>
  <a href="https://www.typescriptlang.org/" target="_blank">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
  <a href="https://www.postgresql.org/" target="_blank">
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  </a>
</p>

Este framework está diseñado específicamente para proyectos de Eurega, implementando los principios y patrones de Domain-Driven Design (DDD) sobre NestJS. Proporciona una base sólida y estructurada para desarrollar aplicaciones empresariales complejas.

## 🎯 Propósito

Este framework nace de la necesidad de estandarizar el desarrollo de aplicaciones en Eurega, proporcionando:

- Una arquitectura consistente basada en DDD
- Patrones de diseño probados y documentados
- Configuraciones preestablecidas para diferentes entornos
- Herramientas y utilidades comunes
- Mejores prácticas de desarrollo

## 🏗️ Estructura del Proyecto

El proyecto está organizado siguiendo los principios de DDD:

```
proyecto/
├── database/
│   └── migrations/          # Migraciones de base de datos
├── src/
│   ├── app/                 # Capa de aplicación (módulos NestJS)
│   │   ├── backoffice/      # Módulo backoffice
│   │   └── webapp/          # Módulo webapp
│   ├── context/             # Contextos delimitados (DDD)
│   │   ├── backoffice/      # Contexto backoffice
│   │   │   └── user/        # Agregado User
│   │   │       ├── domain/  # Capa de dominio
│   │   │       ├── application/  # Casos de uso y handlers
│   │   │       └── infrastructure/  # Implementaciones técnicas
│   │   ├── shared/          # Código compartido entre contextos
│   │   └── webapp/          # Contexto webapp
│   ├── config/              # Configuración de TypeORM para migraciones
│   └── main.ts              # Punto de entrada de la aplicación
└── test/                    # Tests (Cucumber + Jest)
```

### Organización por Capas (DDD)

Cada agregado sigue la estructura DDD:

- **`domain/`**: Agregados, Value Objects, Eventos de Dominio, Interfaces de Repositorios
- **`application/`**: Casos de Uso, Commands, Queries, Handlers (CQRS)
- **`infrastructure/`**: Implementaciones técnicas (DTOs, Repositorios TypeORM, Controladores)

## 🛠️ Características Principales

- **Arquitectura DDD**: Implementación completa de Domain-Driven Design
- **CQRS**: Command Query Responsibility Segregation con NestJS CQRS
- **Migraciones**: Sistema de migraciones con TypeORM (sin `synchronize`)
- **Value Objects**: Implementación de Value Objects para validación de dominio
- **Domain Events**: Sistema de eventos de dominio
- **Múltiples Contextos**: Separación por contextos delimitados (backoffice, webapp, shared)
- **TypeORM**: Persistencia con TypeORM y soporte para PostgreSQL/SQLite
- **Validación**: Validación automática de DTOs con `class-validator`
- **Testing**: Tests con Cucumber (BDD) y Jest (unitarios)
- **Seguridad**: Helmet, CORS, Compression integrados

## 🚀 Comenzando

### Prerrequisitos

- Node.js (v18 o superior)
- PostgreSQL (para desarrollo local)
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd Nestjs_framework_ddd
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crear `.env.development` con:
   ```env
   NODE_ENV=development
   DATABASE_TYPE=postgres
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_USERNAME=postgres
   DATABASE_PASSWORD=postgres
   DATABASE_NAME=postgres
   PORT=3000
   ```

4. **Ejecutar migraciones**
   ```bash
   npm run migration:run
   ```

5. **Iniciar el servidor de desarrollo**
   ```bash
   npm run start:dev
   ```

La aplicación estará disponible en `http://localhost:3000`

## 📚 Documentación

- **[Guía de Migraciones](MIGRATIONS.md)**: Cómo trabajar con migraciones de base de datos
- **[Reglas DDD](.cursor/rules/ddd.md)**: Principios y reglas de Domain-Driven Design
- **[Guía de Módulos](.cursor/rules/modules.md)**: Cómo crear nuevos módulos siguiendo DDD
- **[Documentación Técnica](src/develop.md)**: Detalles técnicos del framework

## 🔧 Scripts Disponibles

### Desarrollo
```bash
npm run start:dev      # Inicia el servidor en modo desarrollo (watch)
npm run start:debug    # Inicia con debugging habilitado
npm run build          # Compila el proyecto
```

### Testing
```bash
npm run test           # Ejecuta tests de features (Cucumber)
npm run test:unit      # Ejecuta tests unitarios (Jest)
npm run test:watch     # Ejecuta tests en modo watch
npm run test:cov       # Genera reporte de cobertura
```

### Migraciones
```bash
npm run migration:generate  # Genera migración desde schemas
npm run migration:create   # Crea migración vacía
npm run migration:run      # Ejecuta migraciones pendientes
npm run migration:revert   # Revierte última migración
npm run migration:show     # Muestra estado de migraciones
```

### Calidad de Código
```bash
npm run lint          # Ejecuta ESLint
npm run format        # Formatea código con Prettier
```

## 🗄️ Base de Datos

El proyecto usa **TypeORM** con **PostgreSQL** (compatible con SQLite para desarrollo).

### Migraciones

Las migraciones están en `database/migrations/` y se gestionan con TypeORM CLI.

**⚠️ IMPORTANTE**: El proyecto NO usa `synchronize: true`. Todos los cambios de esquema deben hacerse mediante migraciones.

Ver [MIGRATIONS.md](MIGRATIONS.md) para más detalles.

## 🏛️ Arquitectura

### Principios DDD Implementados

- **Contextos Delimitados**: Separación clara entre `backoffice`, `webapp`, y `shared`
- **Agregados**: Cada agregado encapsula su lógica de negocio
- **Value Objects**: Validación de dominio mediante Value Objects
- **Domain Events**: Eventos de dominio para comunicación entre agregados
- **Repositories**: Interfaces en dominio, implementaciones en infraestructura

### CQRS

- **Commands**: Para operaciones de escritura (mutación)
- **Queries**: Para operaciones de lectura
- **Handlers**: Procesan commands/queries y llaman a casos de uso

### Flujo de Datos

1. **Controller** → Recibe DTO (validado automáticamente)
2. **Controller** → Extrae primitivos y crea Command/Query
3. **Handler** → Transforma primitivos a Value Objects
4. **Caso de Uso** → Ejecuta lógica de negocio con Value Objects
5. **Repositorio** → Persiste agregados usando `toPrimitives()`

## 🛣️ Endpoints Disponibles

### Backoffice
- `GET /backoffice/healthcheck` - Healthcheck del módulo backoffice
- `PUT /backoffice/users/:id` - Actualizar usuario

### Webapp
- `GET /webapp/healthcheck` - Healthcheck del módulo webapp

## 🔐 Seguridad

- **Helmet**: Protección contra vulnerabilidades comunes
- **CORS**: Configurado para permitir solicitudes desde otros orígenes
- **Compression**: Compresión de respuestas HTTP
- **ValidationPipe**: Validación automática de DTOs

## 🤝 Contribución

Este framework es un proyecto interno de Eurega. Para contribuir:

1. Seguir las guías de estilo establecidas en `.cursor/rules/`
2. Mantener la documentación actualizada
3. Asegurar que los tests pasen (`npm run test`)
4. Crear migraciones para cambios de esquema (NO usar `synchronize`)
5. Seguir los principios DDD definidos en las reglas
6. Obtener revisión de código antes de mergear

## 📝 Licencia

Este proyecto es propiedad de Eurega y está destinado al uso interno de la empresa.
