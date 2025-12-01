import React, { ReactNode } from "react";
import { Text, View, StyleSheet, ViewStyle } from "react-native";

type ColProps = {
  children: ReactNode | ReactNode[];
  gap?: number;
  style?: ViewStyle; // Ajout du style
};

const Col: React.FC<ColProps> = ({ children, gap = 10, style }) => {
  const items = React.Children.toArray(children);

  return (
    <View style={[styles.container, { rowGap: gap }, style]}>
      {items.map((item, index) => {
        if (!React.isValidElement(item)) {
          return (
            <Text key={index} style={styles.text}>
              {String(item)}
            </Text>
          );
        }
        return <View key={index}>{item}</View>;
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column"
  },
  text: {
    fontSize: 14,
    color: "#222"
  }
});

export default Col;
