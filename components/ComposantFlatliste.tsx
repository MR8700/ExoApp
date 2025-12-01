import React from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

type Props = {
  data: { id: number; nom: string; prenom: string }[];
};

export default function ComposantFlatliste({ data }: Props) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 15 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.nom} {item.prenom}</Text>
        </View>
      )}
      scrollEnabled={true}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#f2f9f2",
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
  },

});
