// LabelEntree.tsx
import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

type Props = {
  label: string;
  valeur: string;
  onChangeText: (t: string) => void;
  largeur?: number;
  longueur?: number;
  couleurlabel?: string;
  taillelabel?: number;
};

export default function LabelEntree({
  label,
  valeur,
  onChangeText,
  largeur = 260,
  longueur = 45,
  couleurlabel = "#000",
  taillelabel = 16,
}: Props) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ color: couleurlabel, fontSize: taillelabel }}>
        {label}
      </Text>

      <TextInput
        value={valeur}
        onChangeText={onChangeText}
        style={[
          styles.input,
          { width: largeur, height: longueur },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
});
