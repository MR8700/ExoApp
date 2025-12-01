import Realm from "realm";
import { Student } from "./schemas/Student";

export const realm = new Realm({
  schema: [Student],
  schemaVersion: 1,
});
