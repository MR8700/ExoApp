import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { Student } from "../database/schemas/Student";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { useRealm } from "@realm/react";
import { RootStackParamList } from "../types/navigation";
import { Realm } from "realm";

export default function DetailsEtudiant() {
  const realm = useRealm();
  const route = useRoute<RouteProp<RootStackParamList, "Details">>();
  const navigation = useNavigation();

  const { id } = route.params; 

  const [etudiant, setEtudiant] = useState<Student | null>(null);

  useEffect(() => {
    try {
      const objectId = new Realm.BSON.ObjectId(id);
      const data = realm.objectForPrimaryKey<Student>("Student", objectId);
      setEtudiant(data ?? null);
    } catch (error) {
      console.error("Erreur conversion ObjectId :", error);
      setEtudiant(null);
    }
  }, [id, realm]);

  const deleteStudent = () => {
    if (!etudiant) return;
    Alert.alert(
      "Confirmation",
      `Voulez-vous vraiment supprimer ${etudiant.nom} ${etudiant.prenom} ?`,
      [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: () => {
            realm.write(() => {
              realm.delete(etudiant);
            });
            Alert.alert("Succès", "Étudiant supprimé !");
            navigation.goBack();
        }}
      ]
    );
  };

  if (!etudiant) return <Text style={styles.error}>Étudiant introuvable</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {etudiant.photo ? (
          <Image source={{ uri: etudiant.photo }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={{ color: "#1E90FF" }}>Pas de photo</Text>
          </View>
        )}

        <Text style={styles.name}>{etudiant.nom} {etudiant.prenom}</Text>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Âge:</Text>
          <Text style={styles.info}>{etudiant.age}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Téléphone:</Text>
          <Text style={styles.info}>{etudiant.telephone || "-"}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.info}>{etudiant.email}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Filière:</Text>
          <Text style={styles.info}>{etudiant.filiere}</Text>
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={deleteStudent}>
          <Text style={styles.deleteText}>Supprimer l'étudiant</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: "#F0F6FF",
    alignItems: "center"
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6
  },
  photo: { 
    width: 150, 
    height: 150, 
    borderRadius: 75, 
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#1E90FF"
  },
  photoPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#1E90FF"
  },
  name: { 
    fontSize: 24, 
    marginBottom: 20, 
    color: "#1E3A8A",
    fontWeight: "bold" 
  },
  infoContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    marginVertical: 5,
    paddingHorizontal: 10
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E40AF"
  },
  info: {
    fontSize: 16,
    color: "#1E3A8A"
  },
  deleteButton: {
    marginTop: 25,
    backgroundColor: "#DC2626",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
  error: {
    textAlign: "center",
    color: "red",
    marginTop: 50,
    fontSize: 20
  }
});
