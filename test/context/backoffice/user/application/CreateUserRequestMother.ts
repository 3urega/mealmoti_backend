import { UserPostRequest } from '@Backoffice/user/application/crear/user-post.request';
import { UserName } from '@Backoffice/user/domain/value-objects/user-name';
import { UserEmail } from '@Backoffice/user/domain/value-objects/user-email';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UuidMother } from '../../../shared/domain/UuidMother';
import { UserNameMother } from '../domain/UserNameMother';
import { UserEmailMother } from '../domain/UserEmailMother';
import { CreateUserRequest } from '@Backoffice/user/application/crear/CreateUserRequest';

/**
 * Object Mother para crear objetos UserPostRequest de prueba
 * Sigue el patrón Object Mother para facilitar la creación de datos de test
 */
export class CreateUserRequestMother {

  /**
   * Crea un UserPostRequest con valores personalizados
   * @param overrides - Valores a sobrescribir
   * @returns UserPostRequest con los valores personalizados
   */
  static create(id: Uuid, name: UserName, email: UserEmail): CreateUserRequest {
    return {id: id, name: name, email: email};
  }

  /**
   * Crea un UserPostRequest con valores aleatorios válidos
   * @returns UserPostRequest con datos aleatorios
   */
  static random(): CreateUserRequest {
    return this.create(UuidMother.random(), UserNameMother.random(), UserEmailMother.random());
  }

  static invalid(): CreateUserRequest {
    // @ts-ignore
    return this.create(UuidMother.random(), UserNameMother.invalid(), UserEmailMother.invalid());
  }
  
}

