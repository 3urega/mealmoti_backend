import { UserCreator } from "@Backoffice/user/application/crear/UserCreator";
import { UserRepository } from "@Backoffice/user/domain/user.repository";
import { UserRepositoryMock } from "../__mocks__/UserRepositoryMock";
import { CreateUserRequestMother } from "./CreateUserRequestMother";
import { UserMother } from "./UserMother";

let repository: UserRepositoryMock;
let creator: UserCreator;

describe('UserCreator', () => {

  beforeEach(() => {
    repository = new UserRepositoryMock();
    creator = new UserCreator(repository as UserRepository);
  });

  it('should create a valid user', async () => {
    // Arrange
    const request = CreateUserRequestMother.random();
    
    const expectedUser = UserMother.fromRequest(request);

    await creator.create(request);

    repository.assertSaveHasBeenCalledWith(expectedUser);
  });
});