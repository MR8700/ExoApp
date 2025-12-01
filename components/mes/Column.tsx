
import React, { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

type ColonneProps = {
  children: ReactNode | ReactNode[];
  gap?: number;
  align?: "flex-start" | "center" | "flex-end" | "space-between";
  style?: ViewStyle; // AJOUT IMPORTANT
};

const Colonne: React.FC<ColonneProps> = ({
  children,
  gap = 10,
  align = "center",
  style
}) => {
  const cols = React.Children.toArray(children);

  return (
    <View style={[styles.container, style, { columnGap: gap, justifyContent: align }]}>
      {cols.map((col, index) => (
        <View key={index} style={styles.col}>
          {col}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center"
  },
  col: {
    flex: 1
  }
});

export default Colonne;
