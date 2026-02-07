import { UserName } from "@Backoffice/user/domain/value-objects/user-name";
import { WordMother } from "../../../shared/domain/WordMother";
const faker = require('faker');

export class UserNameMother {
    static create(value: string): UserName {
        return UserName.fromString(value);
    }

  static random(): UserName {
    return this.create(WordMother.random({maxLength: 30}));
  }

  static invalid(): string {
    return 'a'.repeat(40);
  }
}