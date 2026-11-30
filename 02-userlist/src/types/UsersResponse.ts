import type { UsersType } from "./UserType";

export type UsersResponse = {
  users: UsersType[];
  total: number;
  skip: number;
  limit: number;
}