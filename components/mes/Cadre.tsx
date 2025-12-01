import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
type typech={
  children:ReactNode;
}
const Cadre:React.FC<typech> = ({ children }) => {
  return (
    <View style={styles.cadre}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  cadre: {
    flex: 1,
    padding: 10,
  },
});

export default Cadre;