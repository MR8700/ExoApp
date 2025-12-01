import { View, Button, StyleSheet } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import ImageCentre from "../components/mes/ImageCentre";
import EnTete from "../components/mes/EnTete";
import React, { useState } from "react";
import AnimatedLoader from "react-native-animated-loader";

type RootStackParamList = {
  Accueil: undefined;
  Connexion: undefined;
};

export default function Accueil() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const logo_ifoad = require("../assets/images/logo-ifoad.jpg");
  const maphotodeprofil = require("../assets/images/logo-ifoad.jpg");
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
      <EnTete image={logo_ifoad} text="Bienvenue!" logo={maphotodeprofil} />
      <View style={styles.logo}>
      <ImageCentre image={logo_ifoad} taille={200} bordure={10} />
       </View>
       {loading ? (
        <AnimatedLoader
          visible
          overlayColor="#fff"
          animationStyle={styles.animation}
          speed={1}
          source={require("../assets/loader.json")}
        />
      ) : (
        <Button title="Commencer" onPress={handlePress} />
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: { 
    flex:1
   },
  animation: { width: 120, height: 120 },
  logo:{
    marginLeft:0,
    flexDirection:'row',
    justifyContent:'center',
    padding:20,
  }
});
