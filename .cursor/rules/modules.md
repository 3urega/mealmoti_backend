# Instrucciones para generar un módulo completo en NestJS con arquitectura DDD

## Índice de Archivos a Crear

### Capa de Dominio (`domain/`)
1. `{entidad}.ts` - Entidad principal
2. `{entidad}.repository.ts` - Interfaz del repositorio
3. `{entidad}-schema.interface.ts` - Interfaz del schema
4. `value-objects/`
   - `{nombre-value-object}.ts` - Value Objects básicos
   - `{nombre-value-object}-enum.ts` - Value Objects tipo enum
   - `{nombre-value-object}-compuesto.ts` - Value Objects compuestos
5. `events/`
   - `{evento-de-dominio}.ts` - Eventos de dominio
   - `{evento-de-dominio}-enum.ts` - Eventos de dominio tipo enum
   - `{evento-de-dominio}-compuesto.ts` - Eventos de dominio compuestos
6. `exceptions/`
   - `{excepcion-dominio}.ts` - Excepciones de dominio

### Capa de Aplicación (`application/`)
1. `crear/`
   - `crear-{entidad}.ts` - Servicio de creación (caso de uso)
   - `crear-{entidad}.command.ts` - Comando de creación
   - `crear-{entidad}.request.ts` - DTO de Request para el comando (contiene primitivos)
   - `crear-{entidad}.handler.ts` - Handler del comando
2. `actualizar/`
   - `actualizar-{entidad}.ts` - Servicio de actualización (caso de uso)
   - `actualizar-{entidad}.command.ts` - Comando de actualización
   - `actualizar-{entidad}.request.ts` - DTO de Request para el comando (contiene primitivos)
   - `actualizar-{entidad}.handler.ts` - Handler del comando
3. `find/`
   - `find-{entidad}-by-id.ts` - Servicio de búsqueda por ID (caso de uso)
   - `find-{entidad}-by-id.query.ts` - Query de búsqueda
   - `find-{entidad}-by-id.response.ts` - DTO de Response para la query
   - `find-{entidad}-by-id.handler.ts` - Handler de la query

### Capa de Infraestructura (`infrastructure/`)
1. `dtos/`
   - `{entidad}.dto.ts` - DTOs base (para validación HTTP)
   - `crear-{entidad}.dto.ts` - DTO de creación (para validación HTTP)
   - `actualizar-{entidad}.dto.ts` - DTO de actualización (para validación HTTP)
   - **Nota**: Estos DTOs se usan en los controladores para validación de entrada HTTP. Contienen decoradores de validación (`@IsString()`, `@IsEmail()`, etc.)
2. `controllers/`
   - `crear/crear-{entidad}.controller.ts` - Controlador de creación
   - `actualizar/actualizar-{entidad}.controller.ts` - Controlador de actualización
   - `find/find-{entidad}.controller.ts` - Controlador de búsqueda
3. `persistence/`
   - `typeorm/`
     - `{entidad}.schema.ts` - Schema de TypeORM
   - `{entidad}.criteria.ts` - Criterios de búsqueda
   - `typeorm-{entidad}.repository.ts` - Implementación del repositorio
4. `pages/`
   - `{entidad}-page.component.ts` - Componente de página

### Archivos Raíz
1. `{modulo}.module.ts` - Módulo NestJS
2. `{modulo}.md` - Documentación del módulo

## Datos necesarios para generar el módulo

```
{
  "nombreModulo": "String (en plural y kebab-case, ej: 'vehiculos')",
  "nombreEntidad": "String (en singular y PascalCase, ej: 'Vehiculo')",
  "propiedades": [
    {
      "nombre": "String (camelCase)",
      "tipo": "String (tipo de TypeScript)",
      "esObligatorio": "Boolean",
      "descripcion": "String",
      "ejemplo": "String"
    }
  ],
  "valueObjects": [
    {
      "nombre": "String (PascalCase)",
      "tipo": "String (tipo básico o enum)",
      "valores": ["String"] // Solo para enums
    }
  ],
  "eventos": [
    {
      "nombre": "String (PascalCase, ej: 'VehiculoCreado')",
      "propiedades": ["String"] // Nombres de propiedades afectadas
    }
  ],
  "excepciones": [
    {
      "nombre": "String (PascalCase, ej: 'VehiculoNoEncontrado')",
      "mensaje": "String",
      "codigo": "Number"
    }
  ],
  "endpoints": [
    {
      "ruta": "String (ej: '/vehiculos')",
      "metodo": "String (GET, POST, PUT, DELETE)",
      "descripcion": "String",
      "permisos": ["String"] // Roles necesarios
    }
  ]
}
```

## Contenido de archivos clave

### domain/{entidad}.ts

```typescript
import { AggregateRoot } from '@shared/domain/aggregate-root';
import { 
  // Importar value objects necesarios
} from './value-objects';
import { 
  // Importar eventos de dominio
} from './events';
import {
  // Importar excepciones
} from './exceptions';

export class {NombreEntidad} extends AggregateRoot {
  // Properties
  private _propiedad1: string;
  private _propiedad2: number;
  // ... otras propiedades

  // Constructor privado para aplicar Factory Pattern
  private constructor(
    id: string,
    propiedad1: string,
    propiedad2: number,
    // ... otros parámetros
  ) {
    super();
    this._id = id;
    this._propiedad1 = propiedad1;
    this._propiedad2 = propiedad2;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    // ... otras asignaciones
  }

  // Getters para propiedades específicas de esta entidad
  get propiedad1(): string {
    return this._propiedad1;
  }

  get propiedad2(): number {
    return this._propiedad2;
  }

  // ... otros getters

  // Factory method para crear nueva entidad
  public static create(
    id: string,
    propiedad1: string,
    propiedad2: number,
    // ... otros parámetros
  ): {NombreEntidad} {
    // Validaciones de dominio
    if (!propiedad1) {
      throw new Error('Propiedad1 no puede estar vacía');
    }

    const entidad = new {NombreEntidad}(
      id,
      propiedad1,
      propiedad2,
      // ... otros parámetros
    );

    // Registrar evento de dominio
    entidad.addDomainEvent(new {NombreEntidad}Creado(
      id,
      propiedad1,
      propiedad2
    ));

    return entidad;
  }

  // Métodos para actualizar la entidad
  public actualizar(
    propiedad1: string,
    propiedad2: number,
    // ... otros parámetros
  ): void {
    // Validaciones de dominio
    if (!propiedad1) {
      throw new Error('Propiedad1 no puede estar vacía');
    }

    this._propiedad1 = propiedad1;
    this._propiedad2 = propiedad2;
    this.updatedAt = new Date();
    // ... otras actualizaciones

    // Registrar evento de dominio
    this.addDomainEvent(new {NombreEntidad}Actualizado(
      this.id,
      propiedad1,
      propiedad2
    ));
  }

  // Método para convertir a primitivos (útil para persistencia)
  public toPrimitives(): any {
    return {
      id: this.id,
      propiedad1: this._propiedad1,
      propiedad2: this._propiedad2,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      deletedAt: this.deletedAt,
      // ... otras propiedades
    };
  }

  // Método para reconstruir desde primitivos (para persistencia)
  public static fromPrimitives(plainData: {
    id: string;
    propiedad1: string;
    propiedad2: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
    // ... otras propiedades
  }): {NombreEntidad} {
    const entidad = new {NombreEntidad}(
      plainData.id,
      plainData.propiedad1,
      plainData.propiedad2,
      // ... otras propiedades
    );
    
    entidad.createdAt = plainData.createdAt;
    entidad.updatedAt = plainData.updatedAt;
    entidad.deletedAt = plainData.deletedAt || null;
    
    return entidad;
  }
}
```

### domain/{entidad}.repository.ts

```typescript
import { {NombreEntidad} } from './{nombre-entidad}';

export interface {NombreEntidad}Repository {
  save({nombreEntidadCamelCase}: {NombreEntidad}): Promise<void>;
  findById(id: string): Promise<{NombreEntidad} | null>;
  findAll(): Promise<{NombreEntidad}[]>;
  // Otros métodos según necesidades específicas
}
```

### application/crear/crear-{entidad}.ts

```typescript
import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { {NombreEntidad} } from '../../domain/{nombre-entidad}';
import { {NombreEntidad}Repository } from '../../domain/{nombre-entidad}.repository';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class Crear{NombreEntidad} {
  constructor(
    @Inject('{NombreEntidad}Repository')
    private readonly repository: {NombreEntidad}Repository
  ) {}

  async execute(
    propiedad1: string,
    propiedad2: number,
    // ... otros parámetros
  ): Promise<{NombreEntidad}> {
    const id = uuidv4();

    // Validaciones de aplicación, por ejemplo verificar duplicados
    // const existing = await this.repository.findBySomeUniqueProperty(propiedad1);
    // if (existing) {
    //   throw new ConflictException(`Ya existe un/a {nombreEntidadCamelCase} con propiedad1: ${propiedad1}`);
    // }

    const {nombreEntidadCamelCase} = {NombreEntidad}.create(
      id,
      propiedad1,
      propiedad2,
      // ... otros parámetros
    );

    await this.repository.save({nombreEntidadCamelCase});

    return {nombreEntidadCamelCase};
  }
}
```

### application/crear/crear-{entidad}.request.ts

```typescript
/**
 * Request para crear un nuevo/a {nombreEntidadCamelCase}
 * Contiene solo primitivos según las reglas DDD del proyecto
 * El Handler será responsable de transformar estos primitivos a Value Objects
 */
export interface Crear{NombreEntidad}Request {
  propiedad1: string;
  propiedad2: number;
  // ... otros parámetros primitivos
}
```

### application/crear/crear-{entidad}.command.ts

```typescript
import { Crear{NombreEntidad}Request } from './crear-{nombre-entidad}.request';

/**
 * Comando para crear un nuevo/a {nombreEntidadCamelCase}
 * Recibe un objeto Request con primitivos según las reglas DDD del proyecto
 * El Handler será responsable de transformar estos primitivos a Value Objects
 */
export class Crear{NombreEntidad}Command {
  constructor(
    public readonly request: Crear{NombreEntidad}Request
  ) {}
}
```

### application/crear/crear-{entidad}.handler.ts

```typescript
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Crear{NombreEntidad}Command } from './crear-{nombre-entidad}.command';
import { Crear{NombreEntidad} } from './crear-{nombre-entidad}';
import { CommandBus } from '@nestjs/cqrs';
import { CreateEventCommand } from '@event-store/create-event.command';
// Importar Value Objects necesarios
// import { Propiedad1VO } from '../../domain/value-objects/propiedad1-vo';
// import { Propiedad2VO } from '../../domain/value-objects/propiedad2-vo';

/**
 * Handler del comando Crear{NombreEntidad}Command
 *
 * Responsabilidades según las reglas DDD:
 * - Recibir el comando con datos primitivos (en el objeto request)
 * - Transformar primitivos a Value Objects (aquí se hace la transformación)
 * - Pasar Value Objects al caso de uso correspondiente
 * - El caso de uso trabaja exclusivamente con Value Objects
 */
@CommandHandler(Crear{NombreEntidad}Command)
export class Crear{NombreEntidad}Handler implements ICommandHandler<Crear{NombreEntidad}Command> {
  constructor(
    private readonly service: Crear{NombreEntidad},
    private readonly commandBus: CommandBus
  ) {}

  async execute(command: Crear{NombreEntidad}Command): Promise<void> {
    const { request } = command;
    const { propiedad1, propiedad2 } = request;

    // Transformar primitivos a Value Objects (responsabilidad del Handler según reglas DDD)
    // const propiedad1VO = Propiedad1VO.fromString(propiedad1);
    // const propiedad2VO = Propiedad2VO.fromString(propiedad2);

    const {nombreEntidadCamelCase} = await this.service.execute(
      // propiedad1VO,
      // propiedad2VO,
      // ... otros Value Objects
    );

    // Publicar eventos de dominio
    // Extracción y procesamiento de eventos en el handler
    const events = {nombreEntidadCamelCase}.pullDomainEvents();
    await Promise.all(
      events.map(async (event) => {
        await this.commandBus.execute(new CreateEventCommand(event));
      })
    );
  }
}
```

### infrastructure/dtos/crear-{entidad}.dto.ts

```typescript
import { ApiProperty } from '@nestjs/swagger';
import { 
  IsString, 
  IsNotEmpty, 
  IsOptional, 
  IsEnum, 
  IsNumber,
  IsBoolean, 
  IsDate, 
  IsUUID,
  Matches,
  IsDateString
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
// Importar los value objects necesarios
// import { TipoValor } from '@webapp/{modulo}/domain/value-objects';

export class Crear{NombreEntidad}Dto {
  @ApiProperty({
    description: 'Descripción de propiedad1',
    example: 'Ejemplo'
  })
  @IsString()
  @IsNotEmpty()
  readonly propiedad1: string;

  @ApiProperty({
    description: 'Descripción de propiedad2',
    example: 123
  })
  @IsNumber()
  @IsNotEmpty()
  readonly propiedad2: number;

  // Otras propiedades con sus decoradores de validación y Swagger
  // @ApiProperty({
  //   description: 'Tipo de {entidad}',
  //   enum: ['valor1', 'valor2', 'valor3'],
  //   example: 'valor1'
  // })
  // @IsEnum(TipoValor)
  // @IsNotEmpty()
  // readonly tipo: TipoValor;
}
```

### application/find/find-{entidad}-by-id.response.ts

```typescript
import { ApiProperty } from '@nestjs/swagger';

/**
 * Response para obtener un/a {nombreEntidadCamelCase} por ID
 * Contiene los datos estructurados que se devolverán al cliente
 */
export class Find{NombreEntidad}ByIdResponse {
  @ApiProperty({
    description: 'ID del/a {nombreEntidadCamelCase}',
    example: 'ef8ac118-8d7f-49cc-abec-78e0d05af80a'
  })
  readonly id: string;

  @ApiProperty({
    description: 'Descripción de propiedad1',
    example: 'Ejemplo'
  })
  readonly propiedad1: string;

  @ApiProperty({
    description: 'Descripción de propiedad2',
    example: 123
  })
  readonly propiedad2: number;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2024-01-01T00:00:00Z'
  })
  readonly createdAt: Date;

  @ApiProperty({
    description: 'Fecha de actualización',
    example: '2024-01-02T00:00:00Z'
  })
  readonly updatedAt: Date;

  // ... otras propiedades
}
```

### application/find/find-{entidad}-by-id.query.ts

```typescript
/**
 * Query para obtener un/a {nombreEntidadCamelCase} por ID
 * Recibe solo parámetros primitivos según las reglas DDD del proyecto
 */
export class Find{NombreEntidad}ByIdQuery {
  constructor(
    public readonly id: string
  ) {}
}
```

### application/find/find-{entidad}-by-id.handler.ts

```typescript
import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Find{NombreEntidad}ByIdQuery } from './find-{nombre-entidad}-by-id.query';
import { Find{NombreEntidad}ByIdResponse } from './find-{nombre-entidad}-by-id.response';
import { Find{NombreEntidad}ById } from './find-{nombre-entidad}-by-id';
import { Uuid } from '@shared/domain/value-objects/uuid';

/**
 * Handler de la query Find{NombreEntidad}ByIdQuery
 *
 * Responsabilidades según las reglas DDD:
 * - Recibir la query con parámetros primitivos
 * - Transformar primitivos a Value Objects si es necesario
 * - Invocar el caso de uso o repositorio
 * - Transformar resultados a DTO de Response
 */
@QueryHandler(Find{NombreEntidad}ByIdQuery)
export class Find{NombreEntidad}ByIdHandler implements IQueryHandler<Find{NombreEntidad}ByIdQuery, Find{NombreEntidad}ByIdResponse> {
  constructor(
    private readonly service: Find{NombreEntidad}ById
  ) {}

  async execute(query: Find{NombreEntidad}ByIdQuery): Promise<Find{NombreEntidad}ByIdResponse> {
    const { id } = query;

    // Transformar primitivo a Value Object si es necesario
    const uuid = Uuid.fromString(id);

    // Invocar caso de uso o repositorio
    const {nombreEntidadCamelCase} = await this.service.execute(uuid);

    // Transformar a Response DTO
    return {
      id: {nombreEntidadCamelCase}.id,
      propiedad1: {nombreEntidadCamelCase}.propiedad1,
      propiedad2: {nombreEntidadCamelCase}.propiedad2,
      createdAt: {nombreEntidadCamelCase}.createdAt,
      updatedAt: {nombreEntidadCamelCase}.updatedAt,
      // ... otras propiedades
    };
  }
}
```

### infrastructure/controllers/crear/crear-{entidad}.controller.ts

```typescript
import { 
  Controller, 
  Post, 
  Body, 
  UseGuards,
  HttpStatus,
  HttpCode
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiBody 
} from '@nestjs/swagger';
import { CommandBus } from '@nestjs/cqrs';
import { Crear{NombreEntidad}Command } from '@webapp/{modulo}/application/crear/crear-{nombre-entidad}.command';
import { Crear{NombreEntidad}Request } from '@webapp/{modulo}/application/crear/crear-{nombre-entidad}.request';
import { Crear{NombreEntidad}Dto } from '@webapp/{modulo}/infrastructure/dtos/crear-{nombre-entidad}.dto';
import { JwtAuthGuard } from '@webapp/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@webapp/auth/guards/roles.guard';
import { Roles } from '@webapp/auth/decorators/roles.decorator';
import { Role } from '@webapp/auth/domain/role.enum';

@ApiTags('{Modulo}')
@Controller('{modulo}')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class Crear{NombreEntidad}Controller {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Roles(Role.ADMIN) // Ajustar según los roles necesarios
  @ApiOperation({ summary: 'Crear un/a nuevo/a {nombreEntidadCamelCase}' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: '{NombreEntidad} creado/a correctamente',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Datos inválidos',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Ya existe un/a {nombreEntidadCamelCase} con esos datos',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'No autorizado',
  })
  @ApiBody({ type: Crear{NombreEntidad}Dto })
  async create(@Body() dto: Crear{NombreEntidad}Dto): Promise<void> {
    // Crear Request con primitivos del DTO validado
    const request: Crear{NombreEntidad}Request = {
      propiedad1: dto.propiedad1,
      propiedad2: dto.propiedad2,
      // ... otras propiedades
    };

    await this.commandBus.execute(new Crear{NombreEntidad}Command(request));
  }
}
```

### infrastructure/controllers/find/find-{entidad}.controller.ts

```typescript
import { 
  Controller, 
  Get, 
  Param, 
  UseGuards,
  HttpStatus
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiParam
} from '@nestjs/swagger';
import { QueryBus } from '@nestjs/cqrs';
import { Find{NombreEntidad}ByIdQuery } from '@webapp/{modulo}/application/find/find-{nombre-entidad}-by-id.query';
import { Find{NombreEntidad}ByIdResponse } from '@webapp/{modulo}/application/find/find-{nombre-entidad}-by-id.response';
import { JwtAuthGuard } from '@webapp/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@webapp/auth/guards/roles.guard';
import { Roles } from '@webapp/auth/decorators/roles.decorator';
import { Role } from '@webapp/auth/domain/role.enum';

@ApiTags('{Modulo}')
@Controller('{modulo}')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class Find{NombreEntidad}Controller {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(':id')
  @Roles(Role.USER) // Ajustar según los roles necesarios
  @ApiOperation({ summary: 'Obtener un/a {nombreEntidadCamelCase} por ID' })
  @ApiParam({
    name: 'id',
    description: 'ID del/a {nombreEntidadCamelCase}',
    type: String,
    example: 'ef8ac118-8d7f-49cc-abec-78e0d05af80a'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: '{NombreEntidad} encontrado/a',
    type: Find{NombreEntidad}ByIdResponse
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '{NombreEntidad} no encontrado/a',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'No autorizado',
  })
  async findById(@Param('id') id: string): Promise<Find{NombreEntidad}ByIdResponse> {
    const query = new Find{NombreEntidad}ByIdQuery(id);
    return await this.queryBus.execute(query);
  }
}
```

### infrastructure/persistence/typeorm-{entidad}.repository.ts

```typescript
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { {NombreEntidad}Repository } from '@webapp/{modulo}/domain/{nombre-entidad}.repository';
import { {NombreEntidad} } from '@webapp/{modulo}/domain/{nombre-entidad}';
import { {NombreEntidad}Schema } from './typeorm/{nombre-entidad}.schema';

@Injectable()
export class TypeOrm{NombreEntidad}Repository implements {NombreEntidad}Repository {
  private repository;

  constructor(private readonly dataSource: DataSource) {
    this.repository = this.dataSource.getRepository({NombreEntidad}Schema);
  }

  async save({nombreEntidadCamelCase}: {NombreEntidad}): Promise<void> {
    const data = {nombreEntidadCamelCase}.toPrimitives();
    await this.repository.save(data);
  }

  async findById(id: string): Promise<{NombreEntidad} | null> {
    const entity = await this.repository.findOne({ where: { id } });
    
    if (!entity) {
      return null;
    }

    return {NombreEntidad}.fromPrimitives({
      id: entity.id,
      propiedad1: entity.propiedad1,
      propiedad2: entity.propiedad2,
      // ... otras propiedades
    });
  }

  async findAll(): Promise<{NombreEntidad}[]> {
    const entities = await this.repository.find();
    
    return entities.map(entity => 
      {NombreEntidad}.fromPrimitives({
        id: entity.id,
        propiedad1: entity.propiedad1,
        propiedad2: entity.propiedad2,
        // ... otras propiedades
      })
    );
  }

  // Implementar otros métodos según las necesidades del módulo
}
```

### {modulo}.module.ts

```typescript
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

// Comandos y Handlers
import { Crear{NombreEntidad}Handler } from './application/crear/crear-{nombre-entidad}.handler';
import { Actualizar{NombreEntidad}Handler } from './application/actualizar/actualizar-{nombre-entidad}.handler';
import { Find{NombreEntidad}ByIdHandler } from './application/find/find-{nombre-entidad}-by-id.handler';

// Servicios de aplicación
import { Crear{NombreEntidad} } from './application/crear/crear-{nombre-entidad}';
import { Actualizar{NombreEntidad} } from './application/actualizar/actualizar-{nombre-entidad}';
import { Find{NombreEntidad}ById } from './application/find/find-{nombre-entidad}-by-id';

// Controladores
import { Crear{NombreEntidad}Controller } from './infrastructure/controllers/crear/crear-{nombre-entidad}.controller';
import { Actualizar{NombreEntidad}Controller } from './infrastructure/controllers/actualizar/actualizar-{nombre-entidad}.controller';
import { Find{NombreEntidad}Controller } from './infrastructure/controllers/find/find-{nombre-entidad}.controller';

// Repositorios
import { TypeOrm{NombreEntidad}Repository } from './infrastructure/persistence/typeorm-{nombre-entidad}.repository';

// Tipos de comando/query y sus handlers
const CommandHandlers = [
  Crear{NombreEntidad}Handler,
  Actualizar{NombreEntidad}Handler
];

const QueryHandlers = [
  Find{NombreEntidad}ByIdHandler
];

// Servicios de aplicación
const ApplicationServices = [
  Crear{NombreEntidad},
  Actualizar{NombreEntidad},
  Find{NombreEntidad}ById
];

// Controladores
const Controllers = [
  Crear{NombreEntidad}Controller,
  Actualizar{NombreEntidad}Controller,
  Find{NombreEntidad}Controller
];

@Module({
  imports: [
    CqrsModule
  ],
  controllers: [...Controllers],
  providers: [
    // Comandos y Queries
    ...CommandHandlers,
    ...QueryHandlers,
    
    // Servicios de aplicación
    ...ApplicationServices,
    
    // Repositorios
    TypeOrm{NombreEntidad}Repository,
    {
      provide: '{NombreEntidad}Repository',
      useExisting: TypeOrm{NombreEntidad}Repository
    }
  ],
  exports: []
})
export class {NombreEntidad}sModule {}
```

## Pasos para generar un módulo completo

1. Reemplazar todos los marcadores de posición con valores específicos
2. Seguir la estructura de carpetas indicada 
3. Implementar todos los archivos necesarios respetando los patrones y convenciones
4. Integrar el módulo en la aplicación principal de NestJS en app.module.ts

## Integración con el sistema de eventos

Todos los eventos de dominio emitidos por los agregados se registran con el método `addDomainEvent` y luego se extraen para procesarlos con `pullDomainEvents`:

```typescript
// Registro de eventos en el agregado
entidad.addDomainEvent(new {NombreEntidad}Creado(
  id,
  propiedad1,
  propiedad2
));

// Extracción y procesamiento de eventos en el handler
const events = {nombreEntidadCamelCase}.pullDomainEvents();
await Promise.all(
  events.map(async (event) => {
    await this.commandBus.execute(
      new CreateEventCommand(
        event.eventName,
        event.toPrimitives(),
        event.aggregateId
      )
    );
  })
);
```

### domain/value-objects/{nombre-value-object}.ts

```typescript
import { StringValueObject } from '@shared/domain/value-objects/string-value-object';
import { InvalidArgumentError } from '@shared/domain/errors/invalid-argument-error';

export class {NombreValueObject} extends StringValueObject {
  constructor(value: string) {
    super(value);
    this.ensureValidValue(value);
  }

  private ensureValidValue(value: string): void {
    // Implementar validaciones específicas del value object
    if (!value || value.trim().length === 0) {
      throw new InvalidArgumentError('El valor no puede estar vacío');
    }
  }

  public static fromString(value: string): {NombreValueObject} {
    return new {NombreValueObject}(value);
  }

  public static create(value: string): {NombreValueObject} {
    return new {NombreValueObject}(value);
  }

  public equals(other: {NombreValueObject}): boolean {
    return this.value === other.value;
  }

  public toPrimitives(): string {
    return this.value;
  }

  public static fromPrimitives(value: string): {NombreValueObject} {
    return new {NombreValueObject}(value);
  }
}
```

### domain/value-objects/{nombre-value-object}-enum.ts

```typescript
import { EnumValueObject } from '@shared/domain/value-objects/enum-value-object';
import { InvalidArgumentError } from '@shared/domain/errors/invalid-argument-error';

export enum {NombreValueObject}Value {
  VALOR1 = 'VALOR1',
  VALOR2 = 'VALOR2',
  VALOR3 = 'VALOR3'
}

export class {NombreValueObject} extends EnumValueObject<{NombreValueObject}Value> {
  constructor(value: {NombreValueObject}Value) {
    super(value, Object.values({NombreValueObject}Value));
  }

  static fromValue(value: string): {NombreValueObject} {
    switch (value) {
      case {NombreValueObject}Value.VALOR1:
      case {NombreValueObject}Value.VALOR2:
      case {NombreValueObject}Value.VALOR3:
        return new {NombreValueObject}(value as {NombreValueObject}Value);
      default:
        throw new InvalidArgumentError(`El valor '${value}' no es válido`);
    }
  }

  public static fromString(value: string): {NombreValueObject} {
    return this.fromValue(value);
  }

  public static create(value: {NombreValueObject}Value): {NombreValueObject} {
    return new {NombreValueObject}(value);
  }

  public equals(other: {NombreValueObject}): boolean {
    return this.value === other.value;
  }

  public toPrimitives(): string {
    return this.value;
  }

  public static fromPrimitives(value: string): {NombreValueObject} {
    return this.fromValue(value);
  }
}
```

### domain/value-objects/{nombre-value-object}-compuesto.ts

```typescript
import { InvalidArgumentError } from '@shared/domain/errors/invalid-argument-error';

export class {NombreValueObject} {
  readonly propiedad1: string;
  readonly propiedad2: string;
  readonly propiedad3: string;

  constructor(propiedad1: string, propiedad2: string, propiedad3: string) {
    this.ensureValidValue(propiedad1, propiedad2, propiedad3);
    
    this.propiedad1 = propiedad1;
    this.propiedad2 = propiedad2;
    this.propiedad3 = propiedad3;
  }

  private ensureValidValue(propiedad1: string, propiedad2: string, propiedad3: string): void {
    if (!propiedad1 || propiedad1.trim().length === 0) {
      throw new InvalidArgumentError('La propiedad1 no puede estar vacía');
    }
    
    if (!propiedad2 || propiedad2.trim().length === 0) {
      throw new InvalidArgumentError('La propiedad2 no puede estar vacía');
    }
    
    if (!propiedad3 || propiedad3.trim().length === 0) {
      throw new InvalidArgumentError('La propiedad3 no puede estar vacía');
    }
  }

  public static fromString(value: string): {NombreValueObject} {
    const [propiedad1, propiedad2, propiedad3] = value.split(', ');
    return new {NombreValueObject}(propiedad1, propiedad2, propiedad3);
  }

  public static create(propiedad1: string, propiedad2: string, propiedad3: string): {NombreValueObject} {
    return new {NombreValueObject}(propiedad1, propiedad2, propiedad3);
  }

  public equals(other: {NombreValueObject}): boolean {
    return this.propiedad1 === other.propiedad1 &&
           this.propiedad2 === other.propiedad2 &&
           this.propiedad3 === other.propiedad3;
  }

  public toString(): string {
    return `${this.propiedad1}, ${this.propiedad2}, ${this.propiedad3}`;
  }

  public toPrimitives(): any {
    return {
      propiedad1: this.propiedad1,
      propiedad2: this.propiedad2,
      propiedad3: this.propiedad3
    };
  }

  public static fromPrimitives(plainData: { 
    propiedad1: string; 
    propiedad2: string; 
    propiedad3: string; 
  }): {NombreValueObject} {
    return new {NombreValueObject}(
      plainData.propiedad1,
      plainData.propiedad2,
      plainData.propiedad3
    );
  }
}
```

### domain/events/{evento-de-dominio}.ts

```typescript
import { DomainEvent } from "@shared/domain/events/domain-event";

export class {NombreEvento} extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.{modulo}.{evento}';

  constructor(
    public readonly id: string,
    public readonly propiedad1: string,
    public readonly propiedad2: number,
    public readonly propiedad3: {
      subpropiedad1: string;
      subpropiedad2: string;
    }
  ) {
    super({NombreEvento}.EVENT_NAME, id, {
      propiedad1,
      propiedad2,
      propiedad3
    });
  }
}
```

### domain/events/{evento-de-dominio}-enum.ts

```typescript
import { DomainEvent } from "@shared/domain/events/domain-event";

export enum {NombreEvento}Value {
  VALOR1 = 'VALOR1',
  VALOR2 = 'VALOR2',
  VALOR3 = 'VALOR3'
}

export class {NombreEvento} extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.{modulo}.{evento}';

  constructor(
    public readonly id: string,
    public readonly valor: {NombreEvento}Value,
    public readonly propiedad1: string
  ) {
    super({NombreEvento}.EVENT_NAME, id, {
      valor,
      propiedad1
    });
  }
}
```

### domain/events/{evento-de-dominio}-compuesto.ts

```typescript
import { DomainEvent } from "@shared/domain/events/domain-event";

export class {NombreEvento} extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.{modulo}.{evento}';

  constructor(
    public readonly id: string,
    public readonly propiedad1: string,
    public readonly propiedad2: {
      subpropiedad1: string;
      subpropiedad2: string;
    },
    public readonly propiedad3: {
      subpropiedad1: string;
      subpropiedad2: string;
    }
  ) {
    super({NombreEvento}.EVENT_NAME, id, {
      propiedad1,
      propiedad2,
      propiedad3
    });
  }
}
```

### domain/{entidad}-interface.ts

```typescript
export interface {NombreEntidad}SchemaInterface {
  id: string;
  // Definir todas las propiedades de la entidad
  propiedad1: string;
  propiedad2: number;
  // ... otras propiedades
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
```

### infrastructure/persistence/typeorm/{entidad}.schema.ts

**⚠️ IMPORTANTE**: Si un campo es `primary: true`, NO agregues `unique: true`. Una PRIMARY KEY ya es única por definición y agregar ambas causará errores de TypeORM al intentar crear restricciones duplicadas.

```typescript
import { {NombreEntidad}SchemaInterface } from '@webapp/{modulo}/domain/{nombre-entidad}-interface';
import { EntitySchema } from 'typeorm';

export const {NombreEntidad}Schema = new EntitySchema<{NombreEntidad}SchemaInterface>({
  name: '{NombreEntidad}',
  tableName: '{modulo}',
  columns: {
    id: {
      type: 'uuid',
      primary: true,
      generated: 'uuid'
      // ❌ NO agregar unique: true aquí - PRIMARY KEY ya es único
    },
    propiedad1: {
      type: 'varchar',
      length: 100,
      nullable: false
    },
    propiedad2: {
      type: 'int',
      nullable: false
    },
    // ... otras columnas
    createdAt: {
      type: 'timestamp with time zone',
      createDate: true
    },
    updatedAt: {
      type: 'timestamp with time zone',
      updateDate: true
    },
    deletedAt: {
      type: 'timestamp with time zone',
      nullable: true
    }
  }
    // ... otros índices
  ]
});
```

## Eventos de Dominio

Los eventos de dominio son una parte crucial de la arquitectura DDD. Siguen estas reglas:

1. **Estructura Base**:
```typescript
import { DomainEvent } from '@shared/domain/events/domain-event';

export class {NombreEvento} extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.{modulo}.{evento}';

  constructor(
    public readonly id: string,
    // ... otros campos relevantes
  ) {
    super({NombreEvento}.EVENT_NAME, id, {
      // ... datos del evento
    });
  }
}
```

2. **Reglas de Nombrado**:
   - El nombre del evento debe ser descriptivo del cambio ocurrido
   - El `EVENT_NAME` debe seguir el patrón: `webapp.{modulo}.{evento}`
   - Los eventos deben estar en pasado (ej: `EmpresaCreada`, `EmpresaActualizada`)

3. **Datos del Evento**:
   - Siempre incluir el `id` del agregado
   - Incluir solo los datos relevantes para el evento
   - Usar tipos primitivos, no entidades de dominio
   - Incluir campos de auditoría cuando sea relevante (`createdBy`, `updatedBy`)

4. **Uso en el Agregado**:
```typescript
export class {NombreEntidad} extends AggregateRoot {
  // ... propiedades y constructor

  public static create(
    id: string,
    // ... otros parámetros
  ): {NombreEntidad} {
    const entidad = new {NombreEntidad}(/* ... */);

    // Registrar evento de dominio
    entidad.addDomainEvent(new {NombreEvento}(
      id,
      // ... datos relevantes
    ));

    return entidad;
  }

  public actualizar(/* ... */): void {
    // ... lógica de actualización

    // Registrar evento de dominio
    this.addDomainEvent(new {NombreEvento}(
      this.id,
      // ... datos relevantes
    ));
  }
}
```

5. **Tipos de Eventos Comunes**:
   - `{Entidad}Creada`: Cuando se crea una nueva entidad
   - `{Entidad}Actualizada`: Cuando se actualiza una entidad existente
   - `{Entidad}Eliminada`: Cuando se elimina una entidad (soft delete)
   - `{Entidad}EstadoCambiado`: Cuando cambia el estado de una entidad

6. **Ejemplo Completo**:
```typescript
// domain/events/empresa-creada.event.ts
export class EmpresaCreada extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.empresas.empresa.creada';

  constructor(
    public readonly id: string,
    public readonly nombre: string,
    public readonly cif: string,
    public readonly createdBy: string
  ) {
    super(EmpresaCreada.EVENT_NAME, id, {
      nombre,
      cif,
      createdBy
    });
  }
}

// domain/empresa.ts
export class Empresa extends AggregateRoot {
  public static create(
    id: string,
    nombre: string,
    cif: string,
    createdBy: string
  ): Empresa {
    const empresa = new Empresa(/* ... */);

    empresa.addDomainEvent(new EmpresaCreada(
      id,
      nombre,
      cif,
      createdBy
    ));

    return empresa;
  }
}
```

7. **Procesamiento de Eventos**:
   - Los eventos se registran con `addDomainEvent`
   - Se extraen con `pullDomainEvents` en los handlers
   - Se procesan usando `CreateEventCommand`
   - Pueden incluir contexto adicional con `addContext`

8. **Buenas Prácticas**:
   - Mantener los eventos inmutables
   - Incluir solo datos necesarios
   - Usar nombres descriptivos
   - Seguir el patrón de nomenclatura
   - Documentar el propósito del evento
   - Mantener la consistencia en el formato de los datos

## Manejo de IDs en Agregados

Los IDs en los agregados deben seguir estas reglas:

1. **Value Object para ID**:
```typescript
// domain/value-objects/{entidad}-id.ts
import { UuidValueObject } from '@shared/domain/value-objects/uuid.value-object';

export class {NombreEntidad}Id extends UuidValueObject {
  constructor(value: string) {
    super(value);
  }

  static create(): {NombreEntidad}Id {
    return new {NombreEntidad}Id(crypto.randomUUID());
  }

  static fromString(id: string): {NombreEntidad}Id {
    return new {NombreEntidad}Id(id);
  }
}
```

2. **Declaración en el Agregado**:
```typescript
export class {NombreEntidad} extends AggregateRoot {
  protected readonly _id: {NombreEntidad}Id;
  
  private constructor(
    id: {NombreEntidad}Id,
    // ... otros parámetros
  ) {
    super();
    this._id = id;
    // ... otras asignaciones
  }

  // Getter para el ID
  get id(): string {
    return this._id.toString();
  }
}
```

3. **Uso en Factory Methods**:
```typescript
public static create(
  id: {NombreEntidad}Id,
  // ... otros parámetros
): {NombreEntidad} {
  const entidad = new {NombreEntidad}(
    id,
    // ... otros parámetros
  );

  entidad.addDomainEvent(new {NombreEntidad}Creada(
    id.toString(),
    // ... otros datos
  ));

  return entidad;
}
```

4. **Reconstrucción desde Primitivos**:
```typescript
public static fromPrimitives(plainData: {NombreEntidad}SchemaInterface): {NombreEntidad} {
  return new {NombreEntidad}(
    {NombreEntidad}Id.fromString(plainData.id),
    // ... otros parámetros
  );
}
```

5. **Buenas Prácticas**:
   - Usar Value Objects para IDs
   - Hacer el ID readonly y protected
   - Proporcionar un getter que devuelva el ID como string
   - Usar factory methods para crear IDs
   - Validar el formato del ID en el Value Object
   - Mantener la consistencia en el tipo de ID usado

## Manejo de Eventos de Dominio

### 1. En el Handler
```typescript
import { CommandHandler, ICommandHandler, CommandBus } from '@nestjs/cqrs';
import { CreateEventCommand } from '@events/event-store/application/commands/create-event.command';

@CommandHandler(CrearEntidadCommand)
export class CrearEntidadHandler implements ICommandHandler<CrearEntidadCommand> {
  constructor(
    private readonly repository: EntidadRepository,
    private readonly commandBus: CommandBus  // SIEMPRE usar CommandBus, NO EventBus
  ) {}

  async execute(command: CrearEntidadCommand): Promise<void> {
    // 1. Crear/actualizar la entidad
    const entidad = Entidad.create(/* ... */);
    
    // 2. Guardar en el repositorio
    await this.repository.save(entidad);

    // 3. SIEMPRE usar este patrón para publicar eventos
    const events = entidad.pullDomainEvents();
    await Promise.all(
      events.map(async (event) => {
        await this.commandBus.execute(new CreateEventCommand(event));
      })
    );
  }
}
```

### 2. En el Agregado
```typescript
export class Entidad extends AggregateRoot {
  // ... propiedades y constructor

  public static create(
    id: string,
    // ... otros parámetros
  ): Entidad {
    const entidad = new Entidad(/* ... */);

    // Registrar evento usando addDomainEvent
    entidad.addDomainEvent(new EntidadCreada(
      id,
      // ... datos relevantes
    ));

    return entidad;
  }

  public actualizar(/* ... */): void {
    // ... lógica de actualización

    // Registrar evento usando addDomainEvent
    this.addDomainEvent(new EntidadActualizada(
      this.id,
      // ... datos relevantes
    ));
  }
}
```

### 3. Reglas Importantes
1. NUNCA usar `EventBus.publish()` directamente
2. SIEMPRE usar `CommandBus` y `CreateEventCommand`
3. SIEMPRE usar `pullDomainEvents()` para obtener los eventos
4. SIEMPRE registrar eventos con `addDomainEvent()` en el agregado
5. Los eventos se registran en el agregado y se publican en el handler

### 4. Ejemplo Completo
```typescript
// 1. Evento de Dominio
export class EntidadCreada extends DomainEvent {
  static readonly EVENT_NAME = 'webapp.modulo.entidad.creada';

  constructor(
    public readonly id: string,
    public readonly nombre: string,
    public readonly createdBy: string
  ) {
    super(EntidadCreada.EVENT_NAME, id, {
      nombre,
      createdBy
    });
  }
}

// 2. Agregado
export class Entidad extends AggregateRoot {
  public static create(
    id: string,
    nombre: string,
    createdBy: string
  ): Entidad {
    const entidad = new Entidad(id, nombre, createdBy);
    
    entidad.addDomainEvent(new EntidadCreada(
      id,
      nombre,
      createdBy
    ));

    return entidad;
  }
}

// 3. Handler
@CommandHandler(CrearEntidadCommand)
export class CrearEntidadHandler implements ICommandHandler<CrearEntidadCommand> {
  constructor(
    private readonly repository: EntidadRepository,
    private readonly commandBus: CommandBus
  ) {}

  async execute(command: CrearEntidadCommand): Promise<void> {
    const entidad = Entidad.create(
      command.id,
      command.nombre,
      command.createdBy
    );

    await this.repository.save(entidad);

    const events = entidad.pullDomainEvents();
    await Promise.all(
      events.map(async (event) => {
        await this.commandBus.execute(new CreateEventCommand(event));
      })
    );
  }
}
```
