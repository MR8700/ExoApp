import React from "react";
import { StyleSheet, View, Text, Dimensions } from "react-native";
import Logo from "./Logo";
import ProfilMiniature from "./ProfilMiniature";
import Colonne from "./Column";
import Col from "./Col";

// Récupérer la largeur de l'écrans
const { width } = Dimensions.get("window");

type Props = {
  image?: undefined;
  logo?: undefined;
  text: string | null;
};

const EnTete = ({ image, text, logo }: Props) => {
  return (
    <View style={styles.container}>
      <Colonne>

        {/* LOGO GAUCHE */}
        <Col>
          {logo && <Logo image={logo} taille={Math.min(55, width * 0.12)} bordure={4} />}
        </Col>

        {/* TEXTE CENTRAL */}
        <Col >
          <Text
            style={[styles.text, { fontSize: Math.min(20, width * 0.05) }]}
            numberOfLines={1} // empêche le texte de dépasser sur plusieurs lignes
            ellipsizeMode="tail" // coupe le texte trop long avec "..."
          >
            {text ?? ""}
          </Text>
        </Col>
    <View style={styles.droite}>
        {/* PHOTO PROFIL */}
        <Col >
          {image && <ProfilMiniature image={image} taille={Math.min(55, width * 0.12)} bordure={4} />}
        </Col>
    </View>
      </Colonne>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#1e4ff1",
    borderTopStartRadius: 15,
    borderBottomRightRadius: 3,
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.12,    
  },

  row: {
    flexDirection: "row",
    alignItems: "center"
  },

  text: {
    fontWeight: "600",
    color: "#3a38b0",
    textAlign: "center"
  },
droite:{
  flexDirection:'row',
  justifyContent: 'flex-end',
}
});

export default EnTete;
