import Realm from "realm";

export class Contact extends Realm.Object<Contact> {
  _id!: Realm.BSON.ObjectId;
  nom!: string;
  prenom!: string;
  contact!: string;
  facebook?: string;
  photo?: string;

  static schema: Realm.ObjectSchema = {
    name: "Contact",
    primaryKey: "_id",
    properties: {
      _id: "objectId",
      nom: "string",
      prenom: "string",
      contact: "string",
      facebook: "string?",
      photo: "string?",
    },
  };
}
