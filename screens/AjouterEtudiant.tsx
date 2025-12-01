import React, { useState } from "react";
import { View, Text, TextInput, Button, Image, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRealm } from "@realm/react";
import { Student } from "../database/schemas/Student";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { BSON } from "realm";

type RootStackParamList = {
  ListeEtudiants: undefined;
};

export default function AddStudent() {
  const realm = useRealm();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [filiere, setFiliere] = useState("");
  const [photo, setPhoto] = useState("");

  // ---- CHOISIR PHOTO ----
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission refusée", "Autorisez l'accès à la galerie pour choisir une photo.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  // ---- NAVIGUER VERS LISTE ----
  const listeEtudiants = () => {
    navigation.navigate("ListeEtudiants");
  };

  // ---- VALIDATION EMAIL ----
  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // ---- ENREGISTRER ÉTUDIANT ----
  const saveStudent = () => {
    if (!nom || !prenom || !age || !email || !filiere) {
      Alert.alert("Erreur", "Merci de remplir tous les champs obligatoires !");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Erreur", "L'email n'est pas valide !");
      return;
    }

    // Vérifier si l'étudiant existe déjà par email
    const existing = realm.objects(Student).filtered(`email = "${email}"`);
    if (existing.length > 0) {
      Alert.alert("Erreur", "Un étudiant avec cet email existe déjà !");
      return;
    }

    // Enregistrer dans Realm
    realm.write(() => {
      realm.create(Student, {
        _id: new BSON.ObjectId(),
        nom,
        prenom,
        age: parseInt(age),
        telephone,
        email,
        filiere,
        photo,
      });
    });

    Alert.alert("Succès", "Étudiant ajouté !");
    navigation.navigate("ListeEtudiants");
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.title}>Ajouter un étudiant</Text>

        <TouchableOpacity onPress={pickImage}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text>Choisir photo</Text>
            </View>
          )}
        </TouchableOpacity>

        <TextInput placeholder="Nom" value={nom} onChangeText={setNom} style={styles.input} />
        <TextInput placeholder="Prénom" value={prenom} onChangeText={setPrenom} style={styles.input} />
        <TextInput placeholder="Âge" keyboardType="numeric" value={age} onChangeText={setAge} style={styles.input} />
        <TextInput placeholder="Téléphone" value={telephone} onChangeText={setTelephone} style={styles.input} />
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
        <TextInput placeholder="Filière" value={filiere} onChangeText={setFiliere} style={styles.input} />

        <Button title="Enregistrer" onPress={saveStudent} />
        <View style={{ marginTop: 10 }}>
          <Button title="Liste des Étudiants" onPress={listeEtudiants} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 15, borderRadius: 8 },
  photo: { width: 120, height: 120, borderRadius: 60, alignSelf: "center", marginBottom: 20 },
  photoPlaceholder: { 
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: "#ddd",
    justifyContent: "center", alignItems: "center",
    alignSelf: "center", marginBottom: 20
  }
});
