import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import AnimatedLoader from "react-native-animated-loader";
type RootStackParamList = {
  Connexion: undefined;
};


export default function BoutonCommencer() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);

  const handlePress = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate("Connexion");
    }, 3000);
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <AnimatedLoader
          visible
          overlayColor="#fff"
          animationStyle={styles.animation}
          speed={1}
          source={require("../../assets/loader.json")}
        />
      ) : (
        <Button title="Continuer" onPress={handlePress} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20, alignItems: "center" },
  animation: { width: 120, height: 120 }
});
