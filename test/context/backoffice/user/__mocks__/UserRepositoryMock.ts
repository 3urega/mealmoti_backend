import { UserRepository } from '../../../../../src/context/backoffice/user/domain/user.repository';
import { User } from '../../../../../src/context/backoffice/user/domain/user';
import { Uuid } from '../../../../../src/context/shared/domain/value-objects/uuid';

export class UserRepositoryMock implements UserRepository {
  private readonly saveMock: jest.Mock;
  private readonly findByIdMock: jest.Mock;

  constructor() {
    this.saveMock = jest.fn();
    this.findByIdMock = jest.fn();
  }

  async findById(id: Uuid): Promise<User | null> {
    return this.findByIdMock(id);
  }

  async save(user: User): Promise<void> {
    this.saveMock(user);
  }

  assertSaveHasBeenCalledWith(expected: User): void {
    expect(this.saveMock).toHaveBeenCalledWith(expected);
  }
}