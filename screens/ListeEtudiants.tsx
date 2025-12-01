import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@realm/react";
import { Student } from "../database/schemas/Student";
import { RootStackParamList } from "../types/navigation";
import Colonne from "../components/mes/Column";

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "ListeEtudiants"
>;

export default function ListeEtudiants() {
  const navigation = useNavigation<NavigationProp>();
  const students = useQuery(Student);

const handleIfoad = () => {
    Alert.alert("Notification", "Bouton IFOAD pressé !");
  };

  const handleMedecine = () => {
    Alert.alert("Notification", "Bouton MEDECINE pressé");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des étudiants</Text>
      <Colonne>
      <TouchableOpacity style={styles.button} onPress={handleIfoad}>
        <Text style={styles.text}>IFOAD</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleMedecine}>
        <Text style={styles.text}>MEDECINE</Text>
      </TouchableOpacity>
      </Colonne>
      <FlatList
        data={students}
        keyExtractor={(item) => item._id.toHexString()}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("Details", { id: item._id.toHexString() })
            }
          >
            <Image source={{ uri: item.photo }} style={styles.photo} />

            <View style={styles.textContainer}>
              <Text style={styles.name}>
                {item.nom} {item.prenom}
              </Text>
              <Text style={styles.filiere}>{item.filiere}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const BLUE = "#1F6FEB";
const LIGHT_BLUE = "#E8F0FE";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20
  },

  title: {
    fontSize: 26,
    textAlign:'center',
    fontWeight: "700",
    color: BLUE,
    marginBottom: 20,
  
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: LIGHT_BLUE,
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    justifyContent: "space-between",
  },

  photo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    backgroundColor: "#ccc"
  },

  textContainer: {
    flex: 1
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#003366"
  },

  filiere: {
    fontSize: 14,
    color: BLUE,
    marginTop: 4
  },
  button: {
    backgroundColor: "#1E40AF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems:'center',
    marginBottom:20,
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  }
});
