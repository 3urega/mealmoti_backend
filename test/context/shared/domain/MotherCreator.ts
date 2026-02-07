const faker = require('faker');

export class MotherCreator {
  static random(): typeof faker.fakerstatic {
    return faker;
  }
}