# Cómo Definir Prefijos de Ruta en NestJS

## Opción 1: Prefijo en el Decorador @Controller() (Recomendado)

**Ventaja**: Simple, directo, cada controlador define su propia ruta.

```typescript
// controllers/healthcheck.controller.ts
@Controller('webapp/healthcheck')  // Ruta completa: /webapp/healthcheck
export class HealthcheckController {
  @Get()
  check(): void {}
}
```

**Resultado**: `GET /webapp/healthcheck`

---

## Opción 2: Prefijo Global en main.ts

**Ventaja**: Aplica un prefijo a TODA la aplicación.

```typescript
// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api');  // Todas las rutas tendrán /api
  
  await app.listen(3000);
}
```

**Resultado**: 
- `@Controller('healthcheck')` → `GET /api/healthcheck`
- `@Controller('webapp/healthcheck')` → `GET /api/webapp/healthcheck`

---

## Opción 3: Prefijo por Módulo (Usando RouterModule)

**Ventaja**: Agrupa todas las rutas de un módulo bajo un prefijo común.

```typescript
// webapp.module.ts
import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { HealthcheckController } from './controllers/healthcheck.controller';

@Module({
  imports: [
    RouterModule.register([
      {
        path: 'webapp',  // Prefijo para todos los controladores de este módulo
        module: WebAppModule,
      },
    ]),
  ],
  controllers: [HealthcheckController],
})
export class WebAppModule {}
```

**Controlador**:
```typescript
@Controller('healthcheck')  // Sin el prefijo 'webapp'
export class HealthcheckController {
  @Get()
  check(): void {}
}
```

**Resultado**: `GET /webapp/healthcheck`

---

## Opción 4: Múltiples Prefijos (RouterModule Avanzado)

Para tener controladores con diferentes prefijos en el mismo módulo:

```typescript
// webapp.module.ts
import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { HealthcheckController } from './controllers/healthcheck.controller';
import { UsersController } from './controllers/users.controller';

@Module({
  imports: [
    RouterModule.register([
      {
        path: 'webapp',
        children: [
          {
            path: 'healthcheck',
            module: WebAppModule,
          },
          {
            path: 'api',
            children: [
              {
                path: 'users',
                module: WebAppModule,
              },
            ],
          },
        ],
      },
    ]),
  ],
  controllers: [HealthcheckController, UsersController],
})
export class WebAppModule {}
```

---

## Comparación de Opciones

| Opción | Cuándo Usar | Ventajas | Desventajas |
|--------|-------------|----------|-------------|
| **@Controller('prefijo')** | Prefijos simples y directos | ✅ Simple<br>✅ Fácil de entender<br>✅ No requiere configuración extra | ❌ Repetitivo si hay muchos controladores |
| **setGlobalPrefix()** | Prefijo para toda la app | ✅ Una sola línea<br>✅ Consistente en toda la app | ❌ Aplica a TODOS los módulos |
| **RouterModule** | Prefijos complejos por módulo | ✅ Organización avanzada<br>✅ Flexibilidad | ❌ Más complejo<br>❌ Más configuración |

---

## Recomendación para tu Caso

Para el módulo `webapp`, usa la **Opción 1** (prefijo en @Controller):

```typescript
@Controller('webapp/healthcheck')
```

Es la forma más simple y clara. Si en el futuro necesitas más control, puedes migrar a RouterModule.

