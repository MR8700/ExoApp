import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { isValidEmail, isValidPassword } from "../components/utils/validators";
import ImageCentre from "../components/mes/ImageCentre";
import EnTete from "../components/mes/EnTete";

type RootStackParamList = {
  AjouterEtudiant: undefined;
};

export default function Connexion() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const login = () => {
    let valid = true;

    if (!isValidEmail(email)) {
      setEmailError("Email invalide !");
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!isValidPassword(password)) {
      setPasswordError(
        "Mot de passe invalide : 8+ caractères, majuscule, minuscule, chiffre et spécial"
      );
      valid = false;
    } else {
      setPasswordError(null);
    }

    if (!valid) return;

    navigation.navigate("AjouterEtudiant");
  };

  return (
    <View style={styles.container}>
            <EnTete image={require("../assets/images/logo-ifoad.jpg")} text="Bienvenue!" logo={require("../assets/images/maphotodeprofil.jpg")} />
     <ScrollView>
      <View style={styles.logo}>
      <ImageCentre image={require("../assets/images/logo_connection.png")} taille={200} bordure={20}></ImageCentre>
      </View>
      <Text style={styles.title}>Connexion</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={[styles.input, emailError ? styles.inputError : null]}
        keyboardType="email-address"
      />
      {emailError && <Text style={styles.error}>{emailError}</Text>}

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={[styles.input, passwordError ? styles.inputError : null]}
      />
      {passwordError && <Text style={styles.error}>{passwordError}</Text>}

      <View style={styles.buttonContainer}>
        <Button title="Se connecter" onPress={login} color="#1E40AF" />
      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 10, 
    backgroundColor: "#F0F6FF" 
  },
  title: { 
    fontSize: 26, 
    fontWeight: "bold", 
    marginBottom: 30, 
    textAlign: "center",
    color: "#1E3A8A" 
  },
  input: { 
    borderWidth: 1, 
    padding: 12, 
    marginBottom: 10, 
    borderRadius: 8,
    borderColor: "#1E90FF", 
    backgroundColor: "#fff"
  },
  inputError: {
    borderColor: "#DC2626" 
  },
  error: {
    color: "#DC2626",
    marginBottom: 10
  },
  buttonContainer: {
    marginTop: 20,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 30,
  },
  logo:{
    marginTop:30,
    flexDirection:'row',
    justifyContent:'center',
  }
});
