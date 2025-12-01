import { Realm } from "@realm/react";

export class Student extends Realm.Object {
  _id!: Realm.BSON.ObjectId;
  nom!: string;
  prenom!: string;
  age!: number;
  telephone!: string;
  email!: string;
  filiere!: string;
  photo!: string; // URI locale

  static schema = {
    name: "Student",
    primaryKey: "_id",
    properties: {
      _id: "objectId",
      nom: "string",
      prenom: "string",
      age: "int",
      telephone: "string",
      email: "string",
      filiere: "string",
      photo: "string",
    },
  };
}
