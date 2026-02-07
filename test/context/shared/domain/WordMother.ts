const faker = require('faker');

export class WordMother {
  static random({minLength = 3, maxLength}: {minLength?: number, maxLength?: number} = {}): string {
    if (maxLength === undefined) {
      return faker.lorem.word();
    }
    const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;
    return faker.lorem.word(length);
  }
}