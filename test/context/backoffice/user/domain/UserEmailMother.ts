import { UserEmail } from "@Backoffice/user/domain/value-objects/user-email";
const faker = require('faker');

export class UserEmailMother {
  static create(value: string): UserEmail {
    return UserEmail.fromString(value);
  }

  static random(): UserEmail {
    return this.create(faker.internet.email());
  }

  static invalid(): string {
    return 'invalid-email-without-at-symbol';
  }
}