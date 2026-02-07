import { Uuid } from "@Shared/domain/value-objects/uuid";
import { UserName } from "@Backoffice/user/domain/value-objects/user-name";
import { UserEmail } from "@Backoffice/user/domain/value-objects/user-email";

export interface CreateUserRequest {
  id: Uuid;
  name: UserName;
  email: UserEmail;
}