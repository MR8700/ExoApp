import React from 'react';
import { Image, StyleSheet } from 'react-native';
type props={
    image:undefined;
    taille:number;
    bordure:number;
};
const ProfilMiniature = ({ image,taille, bordure }:props) => {
  return (
    <Image
      source={image}
      style={[ { width: taille, height: taille, borderRadius: bordure }]}
    />
  );
};


export default ProfilMiniature;