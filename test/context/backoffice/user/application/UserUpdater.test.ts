import { UserUpdater } from "@Backoffice/user/application/actualizar/UserUpdater";
import { UserRepository } from "@Backoffice/user/domain/user.repository";
import { User } from "@Backoffice/user/domain/user";
import { Uuid } from "@Shared/domain/value-objects/uuid";
import { UserName } from "@Backoffice/user/domain/value-objects/user-name";
import { UserEmail } from "@Backoffice/user/domain/value-objects/user-email";
import { NotFoundException } from "@nestjs/common";

describe('UserUpdater', () => {
  const userId = 'ef8ac118-8d7f-49cc-abec-78e0d05af80a';
  const originalName = 'John Doe';
  const originalEmail = 'john.doe@example.com';
  const newName = 'Jane Smith';
  const newEmail = 'jane.smith@example.com';

  describe('update', () => {
    it('should update an existing user with new values', async () => {
      // Arrange
      const originalCreatedAt = new Date('2024-01-01T00:00:00Z');
      const originalUpdatedAt = new Date('2024-01-02T00:00:00Z');
      
      const existingUser = User.fromPrimitives({
        id: userId,
        name: originalName,
        email: originalEmail,
        createdAt: originalCreatedAt,
        updatedAt: originalUpdatedAt,
        deletedAt: null,
      });

      const mockRepository: UserRepository = {
        save: jest.fn(),
        findById: jest.fn().mockResolvedValue(existingUser),
      };

      const updater = new UserUpdater(mockRepository as UserRepository);

      const id = Uuid.fromString(userId);
      const name = UserName.fromString(newName);
      const email = UserEmail.fromString(newEmail);

      // Act
      await updater.update(id, name, email);

      // Assert
      expect(mockRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockRepository.findById).toHaveBeenCalledWith(id);
      
      expect(mockRepository.save).toHaveBeenCalledTimes(1);
      expect(mockRepository.save).toHaveBeenCalledWith(expect.any(User));
      
      // Verificar que el usuario actualizado tiene los nuevos valores
      const updatedUser = (mockRepository.save as jest.Mock).mock.calls[0][0] as User;
      expect(updatedUser.id).toBe(userId);
      expect(updatedUser.name.value()).toBe(newName);
      expect(updatedUser.email.value()).toBe(newEmail);
      
      // Verificar que createdAt se mantiene y updatedAt se actualiza
      expect(updatedUser.createdAt).toEqual(originalCreatedAt);
      expect(updatedUser.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
      expect(updatedUser.deletedAt).toBeNull();
    });

    it('should throw NotFoundException when user does not exist', async () => {
      // Arrange
      const mockRepository: UserRepository = {
        save: jest.fn(),
        findById: jest.fn().mockResolvedValue(null),
      };

      const updater = new UserUpdater(mockRepository as UserRepository);

      const id = Uuid.fromString(userId);
      const name = UserName.fromString(newName);
      const email = UserEmail.fromString(newEmail);

      // Act & Assert
      await expect(updater.update(id, name, email)).rejects.toThrow(NotFoundException);
      await expect(updater.update(id, name, email)).rejects.toThrow(
        `Usuario con ID ${userId} no encontrado`
      );

      expect(mockRepository.findById).toHaveBeenCalledWith(id);
      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should preserve deletedAt when updating a soft-deleted user', async () => {
      // Arrange
      const originalCreatedAt = new Date('2024-01-01T00:00:00Z');
      const originalUpdatedAt = new Date('2024-01-02T00:00:00Z');
      const deletedAt = new Date('2024-01-03T00:00:00Z');
      
      const existingUser = User.fromPrimitives({
        id: userId,
        name: originalName,
        email: originalEmail,
        createdAt: originalCreatedAt,
        updatedAt: originalUpdatedAt,
        deletedAt: deletedAt,
      });

      const mockRepository: UserRepository = {
        save: jest.fn(),
        findById: jest.fn().mockResolvedValue(existingUser),
      };

      const updater = new UserUpdater(mockRepository as UserRepository);

      const id = Uuid.fromString(userId);
      const name = UserName.fromString(newName);
      const email = UserEmail.fromString(newEmail);

      // Act
      await updater.update(id, name, email);

      // Assert
      const updatedUser = (mockRepository.save as jest.Mock).mock.calls[0][0] as User;
      expect(updatedUser.deletedAt).toEqual(deletedAt);
    });
  });
});

